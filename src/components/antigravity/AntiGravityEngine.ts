import * as Matter from 'matter-js';

const {
  Engine, World, Bodies, Body, Mouse, MouseConstraint,
  Events,
} = Matter;

export interface PhysicsBodyMeta {
  id: number;
  el: HTMLElement;
  body: Matter.Body;
  originX: number;
  originY: number;
}

interface EngineConfig {
  container: HTMLElement;
  pushRadius?: number;
  pushForce?: number;
  driftForce?: number;
  restitution?: number;
  friction?: number;
  airFriction?: number;
  angularDamping?: number;
  maxVelocity?: number;
  liftDelay?: number;
}

const DEFAULT_CONFIG: Required<Omit<EngineConfig, 'container'>> = {
  pushRadius: 200,
  pushForce: 0.003,
  driftForce: 0.00035,
  restitution: 0.7,
  friction: 0.05,
  airFriction: 0.02,
  angularDamping: 0.05,
  maxVelocity: 8,
  liftDelay: 1500,
};

export class AntiGravityEngine {
  private engine: Matter.Engine;
  private mouse: Matter.Mouse;
  private mouseConstraint: Matter.MouseConstraint;
  private bodies: PhysicsBodyMeta[] = [];
  private walls: Matter.Body[] = [];
  private config: Required<Omit<EngineConfig, 'container'>>;
  private container: HTMLElement;
  private animId = 0;
  private active = false;
  private destroyed = false;
  private lastTime = 0;
  private mousePos = { x: -9999, y: -9999 };
  private dragging = false;
  private containerRect: DOMRect;
  private resizeObserver: ResizeObserver;

  constructor(cfg: EngineConfig) {
    this.config = { ...DEFAULT_CONFIG, ...cfg };
    this.container = cfg.container;
    this.containerRect = this.container.getBoundingClientRect();

    this.engine = Engine.create({
      gravity: { x: 0, y: 0 },
    });

    this.mouse = Mouse.create(this.container);

    // Unbind scroll & touch blocking listeners attached by Matter.js so window scrolling works naturally
    const m = this.mouse as any;
    if (m.mousewheel) {
      this.container.removeEventListener('mousewheel', m.mousewheel);
      this.container.removeEventListener('DOMMouseScroll', m.mousewheel);
      this.container.removeEventListener('wheel', m.mousewheel);
      window.removeEventListener('mousewheel', m.mousewheel);
      window.removeEventListener('wheel', m.mousewheel);
    }
    if (m.touchmove) {
      this.container.removeEventListener('touchmove', m.touchmove);
      this.container.removeEventListener('touchstart', m.touchstart);
      this.container.removeEventListener('touchend', m.touchend);
      window.removeEventListener('touchmove', m.touchmove);
      window.removeEventListener('touchstart', m.touchstart);
      window.removeEventListener('touchend', m.touchend);
    }

    this.mouseConstraint = MouseConstraint.create(this.engine, {
      mouse: this.mouse,
      constraint: {
        stiffness: 0.6,
        damping: 0.1,
        render: { visible: false },
      },
    });

    World.add(this.engine.world, this.mouseConstraint);

    Events.on(this.mouseConstraint, 'startdrag', () => {
      this.dragging = true;
    });
    Events.on(this.mouseConstraint, 'enddrag', () => {
      this.dragging = false;
    });

    this.createWalls();

    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(this.container);

    this.bindEvents();
  }

  private createWalls() {
    this.walls.forEach((w) => World.remove(this.engine.world, w));
    this.walls = [];

    const r = this.containerRect;
    const t = 60;
    const walls = [
      Bodies.rectangle(r.width / 2, -t / 2, r.width + t * 2, t, { isStatic: true }),
      Bodies.rectangle(r.width / 2, r.height + t / 2, r.width + t * 2, t, { isStatic: true }),
      Bodies.rectangle(-t / 2, r.height / 2, t, r.height + t * 2, { isStatic: true }),
      Bodies.rectangle(r.width + t / 2, r.height / 2, t, r.height + t * 2, { isStatic: true }),
    ];

    walls.forEach((w) => {
      w.restitution = 0.5;
      w.friction = 0.1;
    });

    this.walls = walls;
    World.add(this.engine.world, walls);
  }

  private onResize() {
    this.containerRect = this.container.getBoundingClientRect();
    this.createWalls();
  }

  private bindEvents() {
    const onMove = (e: MouseEvent) => {
      const r = this.containerRect;
      this.mousePos.x = e.clientX - r.left;
      this.mousePos.y = e.clientY - r.top;
    };
    const onLeave = () => {
      this.mousePos.x = -9999;
      this.mousePos.y = -9999;
    };
    const onScroll = () => {
      this.containerRect = this.container.getBoundingClientRect();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    this.container.addEventListener('mouseleave', onLeave);

    const onVisibility = () => {
      if (document.hidden) this.pause();
      else this.resume();
    };
    document.addEventListener('visibilitychange', onVisibility);

    (this as any)._cleanup = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      this.container.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }

  addBody(el: HTMLElement): PhysicsBodyMeta | null {
    const elRect = el.getBoundingClientRect();
    const cRect = this.containerRect;

    const x = elRect.left - cRect.left + elRect.width / 2;
    const y = elRect.top - cRect.top + elRect.height / 2;
    const w = elRect.width;
    const h = elRect.height;

    if (w < 2 || h < 2) return null;

    const body = Bodies.rectangle(x, y, w, h, {
      restitution: this.config.restitution,
      friction: this.config.friction,
      frictionAir: this.config.airFriction,
      chamfer: { radius: Math.min(w, h) * 0.15 },
      density: 0.001,
    });

    World.add(this.engine.world, body);

    const meta: PhysicsBodyMeta = {
      id: body.id,
      el,
      body,
      originX: x,
      originY: y,
    };

    this.bodies.push(meta);
    return meta;
  }

  removeBody(meta: PhysicsBodyMeta) {
    World.remove(this.engine.world, meta.body);
    this.bodies = this.bodies.filter((b) => b.id !== meta.id);
  }

  start() {
    if (this.active || this.destroyed) return;
    this.active = true;
    this.lastTime = performance.now();
    this.tick(this.lastTime);
  }

  pause() {
    this.active = false;
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = 0;
    }
  }

  resume() {
    if (!this.destroyed && !this.active) {
      this.start();
    }
  }

  liftOff() {
    for (const meta of this.bodies) {
      const angle = Math.random() * Math.PI * 2;
      const force = 0.002 + Math.random() * 0.003;
      Body.applyForce(meta.body, meta.body.position, {
        x: Math.cos(angle) * force,
        y: Math.sin(angle) * force,
      });
      Body.setAngularVelocity(meta.body, (Math.random() - 0.5) * 0.05);
    }
  }

  private tick = (now: number) => {
    if (!this.active || this.destroyed) return;

    const dt = now - this.lastTime;
    this.lastTime = now;

    const cappedDt = Math.min(dt, 32);
    Engine.update(this.engine, cappedDt);

    this.applyDrift();
    if (!this.dragging) {
      this.applyCursorForce();
    }
    this.clampVelocities();
    this.syncDOM();

    this.animId = requestAnimationFrame(this.tick);
  };

  private applyDrift() {
    const { driftForce } = this.config;
    for (const meta of this.bodies) {
      const speed = Math.sqrt(
        meta.body.velocity.x ** 2 + meta.body.velocity.y ** 2
      );
      if (speed < 0.5) {
        const angle = Math.random() * Math.PI * 2;
        Body.applyForce(meta.body, meta.body.position, {
          x: Math.cos(angle) * driftForce,
          y: Math.sin(angle) * driftForce,
        });
      }
    }
  }

  private applyCursorForce() {
    const { pushRadius, pushForce } = this.config;
    const mx = this.mousePos.x;
    const my = this.mousePos.y;
    if (mx < -1000) return;

    for (const meta of this.bodies) {
      const bx = meta.body.position.x;
      const by = meta.body.position.y;
      const dx = bx - mx;
      const dy = by - my;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;

      if (dist < pushRadius) {
        const strength = ((pushRadius - dist) / pushRadius) * pushForce;
        Body.applyForce(meta.body, meta.body.position, {
          x: (dx / dist) * strength,
          y: (dy / dist) * strength,
        });
      }
    }
  }

  private clampVelocities() {
    const max = this.config.maxVelocity;
    for (const meta of this.bodies) {
      const vx = meta.body.velocity.x;
      const vy = meta.body.velocity.y;
      const speed = Math.sqrt(vx * vx + vy * vy);
      if (speed > max) {
        Body.setVelocity(meta.body, {
          x: (vx / speed) * max,
          y: (vy / speed) * max,
        });
      }
    }
  }

  private syncDOM() {
    for (const meta of this.bodies) {
      const { body, originX, originY, el } = meta;
      const dx = body.position.x - originX;
      const dy = body.position.y - originY;
      const angle = body.angle;

      const vx = body.velocity.x;
      const vy = body.velocity.y;
      const tiltX = -vy * 2;
      const tiltY = vx * 2;
      const maxTilt = 15;

      const rx = Math.max(-maxTilt, Math.min(maxTilt, tiltX));
      const ry = Math.max(-maxTilt, Math.min(maxTilt, tiltY));
      const rz = angle * (180 / Math.PI);

      const speed = Math.sqrt(vx * vx + vy * vy);
      const scale = 1 + Math.min(speed * 0.005, 0.03);

      el.style.transform =
        `translate3d(${dx}px, ${dy}px, 0) ` +
        `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) ` +
        `scale(${scale})`;
    }
  }

  destroy() {
    this.destroyed = true;
    this.pause();
    (this as any)._cleanup?.();
    this.resizeObserver.disconnect();
    World.clear(this.engine.world, false);
    Engine.clear(this.engine);
  }

  getBodies() {
    return this.bodies;
  }
}
