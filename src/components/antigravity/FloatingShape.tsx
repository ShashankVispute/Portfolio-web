import './AntiGravity.css';

export interface FloatingShapeProps {
  shape: 'triangle' | 'hexagon' | 'circle' | 'ring' | 'diamond' | 'cross' | 'star' | 'tech-chip';
  label?: string;
  size?: number;
  color?: string;
  opacity?: number;
  style?: React.CSSProperties;
}

export default function FloatingShape({
  shape,
  label,
  size = 36,
  color = 'var(--accent-indigo)',
  opacity = 0.35,
  style,
}: FloatingShapeProps) {
  return (
    <div
      data-physics="float"
      className={`ag-shape ag-shape--${shape}`}
      style={{
        width: shape === 'tech-chip' ? 'auto' : size,
        height: shape === 'tech-chip' ? 'auto' : size,
        '--shape-color': color,
        '--shape-opacity': opacity,
        ...style,
      } as React.CSSProperties}
    >
      {shape === 'star' && <span className="ag-star-glyph">✦</span>}
      {shape === 'tech-chip' && <span className="ag-chip-text">{label}</span>}
    </div>
  );
}

export type ShapeItem = FloatingShapeProps & { top?: string; left?: string; right?: string; bottom?: string };

interface FloatingShapesProps {
  shapes?: ShapeItem[];
}

const DEFAULT_SHAPES: ShapeItem[] = [
  /* Tech Stars & Glyphs */
  { shape: 'star', size: 28, color: '#22d3ee', opacity: 0.6, top: '12%', left: '78%' },
  { shape: 'star', size: 36, color: '#8b5cf6', opacity: 0.5, top: '22%', right: '12%' },
  { shape: 'star', size: 24, color: '#ec4899', opacity: 0.65, top: '45%', right: '22%' },
  { shape: 'star', size: 32, color: '#6366f1', opacity: 0.55, top: '68%', left: '8%' },
  { shape: 'star', size: 20, color: '#f59e0b', opacity: 0.7, top: '82%', left: '72%' },
  { shape: 'star', size: 30, color: '#10b981', opacity: 0.5, top: '35%', left: '88%' },

  /* Floating Tech Chips */
  { shape: 'tech-chip', label: '⚡ AI / GenAI', color: '#8b5cf6', opacity: 0.45, top: '18%', right: '28%' },
  { shape: 'tech-chip', label: '🧠 LLM & RAG', color: '#22d3ee', opacity: 0.4, top: '58%', left: '82%' },
  { shape: 'tech-chip', label: '⚛️ React.js', color: '#6366f1', opacity: 0.42, top: '75%', left: '16%' },
  { shape: 'tech-chip', label: '🐍 Python', color: '#f59e0b', opacity: 0.4, top: '38%', left: '6%' },
  { shape: 'tech-chip', label: '🚀 FastAPI', color: '#10b981', opacity: 0.45, top: '85%', right: '18%' },

  /* Glowing Geometric Shapes */
  { shape: 'hexagon', size: 44, color: '#8b5cf6', opacity: 0.2, top: '28%', right: '6%' },
  { shape: 'triangle', size: 34, color: '#6366f1', opacity: 0.25, top: '10%', left: '60%' },
  { shape: 'ring', size: 40, color: '#22d3ee', opacity: 0.3, top: '62%', left: '4%' },
  { shape: 'diamond', size: 30, color: '#ec4899', opacity: 0.25, top: '42%', right: '10%' },
  { shape: 'circle', size: 22, color: '#22d3ee', opacity: 0.35, top: '52%', left: '92%' },
  { shape: 'cross', size: 28, color: '#8b5cf6', opacity: 0.3, top: '88%', left: '62%' },
  { shape: 'triangle', size: 26, color: '#f59e0b', opacity: 0.2, top: '15%', right: '40%' },
];

export function FloatingShapes({ shapes = DEFAULT_SHAPES }: FloatingShapesProps = {}) {
  const shapeList = shapes;
  return (
    <div className="ag-shapes-layer" aria-hidden="true">
      {shapeList.map((s, i) => {
        const { top, left, right, bottom, ...props } = s;
        return (
          <FloatingShape
            key={i}
            {...props}
            style={{
              position: 'absolute',
              top,
              left,
              right,
              bottom,
              ...props.style,
            }}
          />
        );
      })}
    </div>
  );
}
