import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Eraser, Highlighter, PenTool, Trash2, Undo2 } from 'lucide-react';

interface WhiteboardCanvasProps {
  className?: string;
}

type DrawTool = 'pen' | 'highlighter' | 'eraser';

const INK_COLORS = [
  { label: 'Obsidian', value: '#111726' },
  { label: 'Cobalt', value: '#1D4ED8' },
  { label: 'Amber', value: '#D97706' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Crimson', value: '#DC2626' },
];

export function WhiteboardCanvas({ className = '' }: WhiteboardCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<string[]>([]);

  const [tool, setTool] = useState<DrawTool>('pen');
  const [color, setColor] = useState('#1D4ED8');
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [historyCount, setHistoryCount] = useState(0);

  const seedInitialSketch = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();
    ctx.strokeStyle = 'rgba(17, 23, 38, 0.08)';
    ctx.lineWidth = 1;
    // Subtle coordinate axes sketch
    const cx = w * 0.5;
    const cy = h * 0.54;
    ctx.beginPath();
    ctx.moveTo(w * 0.12, cy);
    ctx.lineTo(w * 0.88, cy);
    ctx.moveTo(cx, h * 0.16);
    ctx.lineTo(cx, h * 0.88);
    ctx.stroke();

    // Sample geometric parabola note
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let dx = -160; dx <= 160; dx += 4) {
      const px = cx + dx;
      const py = cy - (dx * dx) / 220 + 48;
      if (dx === -160) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Minimalist annotation
    ctx.fillStyle = '#525B6B';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.fillText('f(x) = ax² − c', cx + 82, cy - 68);
    ctx.fillText('Drafting Canvas — draw anywhere to annotate', 24, 30);
    ctx.restore();
  }, []);

  const resizeCanvas = useCallback(
    (preserve = true) => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      let prevDataUrl: string | null = null;
      if (preserve && canvas.width > 0 && canvas.height > 0) {
        prevDataUrl = canvas.toDataURL('image/png');
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (prevDataUrl && historyRef.current.length > 0) {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0, rect.width, rect.height);
        };
        img.src = prevDataUrl;
      } else {
        seedInitialSketch(ctx, rect.width, rect.height);
      }
    },
    [seedInitialSketch]
  );

  useEffect(() => {
    resizeCanvas(false);
    const onResize = () => resizeCanvas(true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [resizeCanvas]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    historyRef.current.push(canvas.toDataURL('image/png'));
    if (historyRef.current.length > 25) historyRef.current.shift();
    setHistoryCount(historyRef.current.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    pushSnapshot();
    isDrawingRef.current = true;
    lastPointRef.current = getPointerPos(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !lastPointRef.current) return;

    const current = getPointerPos(e);
    ctx.save();
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = strokeWidth * 5;
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = strokeWidth * 4;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.globalAlpha = 1;
      ctx.lineWidth = strokeWidth;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = current;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const container = containerRef.current;
    if (!canvas || !ctx || !container || historyRef.current.length === 0) return;

    const previous = historyRef.current.pop();
    setHistoryCount(historyRef.current.length);
    if (!previous) return;
    const rect = container.getBoundingClientRect();
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };
    img.src = previous;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const container = containerRef.current;
    if (!canvas || !ctx || !container) return;
    pushSnapshot();
    const rect = container.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext('2d');
    if (!ectx) return;
    ectx.fillStyle = '#FFFFFF';
    ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ectx.drawImage(canvas, 0, 0);

    const link = document.createElement('a');
    link.download = 'cadence-whiteboard-snapshot.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className={`flex flex-col bg-white rounded-xl border border-[#E0E5EC] overflow-hidden ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E0E5EC]">
        <div className="flex items-center gap-1.5">
          {[
            { id: 'pen' as DrawTool, label: 'Pen', icon: PenTool },
            { id: 'highlighter' as DrawTool, label: 'Highlight', icon: Highlighter },
            { id: 'eraser' as DrawTool, label: 'Erase', icon: Eraser },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTool(id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                tool === id
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#525B6B] hover:bg-[#ECEFF3] hover:text-[#111726]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Ink Colors */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Ink colors">
            {INK_COLORS.map((swatch) => (
              <button
                key={swatch.value}
                type="button"
                aria-label={swatch.label}
                onClick={() => {
                  setColor(swatch.value);
                  if (tool === 'eraser') setTool('pen');
                }}
                className={`w-5 h-5 rounded-full transition-transform cursor-pointer ${
                  color === swatch.value && tool !== 'eraser'
                    ? 'scale-115 ring-2 ring-offset-2 ring-[#1D4ED8]'
                    : 'hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.value }}
              />
            ))}
          </div>

          {/* Stroke Width */}
          <label className="hidden sm:flex items-center gap-2 text-xs text-[#525B6B]">
            <span>Size</span>
            <span className="font-mono tabular-nums w-5 text-[#111726]">{strokeWidth}</span>
            <input
              type="range"
              min={1}
              max={8}
              step={1}
              value={strokeWidth}
              onChange={(e) => setStrokeWidth(parseInt(e.target.value, 10))}
              className="w-16 cadence-slider"
            />
          </label>
        </div>

        {/* History & Export */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={historyCount === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#525B6B] hover:text-[#111726] hover:bg-[#ECEFF3] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#525B6B] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#111726] bg-[#ECEFF3] hover:bg-[#DFE5ED] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save PNG</span>
          </button>
        </div>
      </div>

      {/* Drawing Surface */}
      <div
        ref={containerRef}
        className="relative flex-1 min-h-[340px] studio-grid-bg touch-none cursor-crosshair"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="absolute inset-0 w-full h-full block"
        />
      </div>
    </div>
  );
}
