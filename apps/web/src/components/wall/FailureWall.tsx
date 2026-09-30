import { useEffect, useRef, useState, useCallback } from 'react';
import type { Failure } from '@/lib/api';
import { api } from '@/lib/api';
import { getViewport, screenToWorld, clamp, type Camera } from '@/lib/wall';
import { WallNote } from './WallNote';
import { WallControls } from './WallControls';

interface FailureWallProps {
  onNoteClick: (code: string) => void;
  onRandomClick: () => void;
}

export function FailureWall({ onNoteClick, onRandomClick }: FailureWallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [failures, setFailures] = useState<Failure[]>([]);
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, zoom: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const animationRef = useRef<number>(0);
  const lastFetchRef = useRef<string>('');

  // Fetch failures for current viewport
  const fetchFailures = useCallback(async (cam: Camera) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const viewport = getViewport(cam, canvas.width, canvas.height);
    const fetchKey = `${Math.round(viewport.x)}:${Math.round(viewport.y)}:${Math.round(viewport.width)}:${Math.round(viewport.height)}`;

    if (fetchKey === lastFetchRef.current) return;
    lastFetchRef.current = fetchKey;

    try {
      const res = await api.getFailuresInViewport(
        viewport.x - 200,
        viewport.y - 200,
        viewport.width + 400,
        viewport.height + 400
      );
      setFailures(res.data);
    } catch (err) {
      console.error('Failed to fetch failures:', err);
    }
  }, []);

  // Draw the wall
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.fillStyle = '#faf9f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw paper texture pattern
    ctx.fillStyle = 'rgba(0, 0, 0, 0.01)';
    for (let i = 0; i < 100; i++) {
      const x = (i * 137) % canvas.width;
      const y = (i * 251) % canvas.height;
      ctx.fillRect(x, y, 2, 2);
    }

    // Sort by layer for depth
    const sorted = [...failures].sort((a, b) => a.position.layer - b.position.layer);

    // Draw each note
    for (const failure of sorted) {
      const screenX = failure.position.x * camera.zoom + camera.x;
      const screenY = failure.position.y * camera.zoom + camera.y;

      // Skip if off-screen
      if (
        screenX < -200 ||
        screenX > canvas.width + 200 ||
        screenY < -200 ||
        screenY > canvas.height + 200
      ) {
        continue;
      }

      WallNote.draw(ctx, failure, screenX, screenY, camera.zoom, failure.code === hoveredCode);
    }
  }, [failures, camera, hoveredCode]);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [draw]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      fetchFailures(camera);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [camera, fetchFailures]);

  // Fetch on camera change
  useEffect(() => {
    fetchFailures(camera);
  }, [camera, fetchFailures]);

  // Mouse/touch handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - camera.x, y: e.clientY - camera.y });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      setCamera((prev) => ({
        ...prev,
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      }));
    } else {
      // Hover detection
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      let found: string | null = null;
      for (const failure of failures) {
        const screenX = failure.position.x * camera.zoom + camera.x;
        const screenY = failure.position.y * camera.zoom + camera.y;
        const w = 180 * camera.zoom;
        const h = 120 * camera.zoom;

        if (
          mouseX >= screenX - w / 2 &&
          mouseX <= screenX + w / 2 &&
          mouseY >= screenY - h / 2 &&
          mouseY <= screenY + h / 2
        ) {
          found = failure.code;
          break;
        }
      }
      setHoveredCode(found);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isDragging) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    for (const failure of failures) {
      const screenX = failure.position.x * camera.zoom + camera.x;
      const screenY = failure.position.y * camera.zoom + camera.y;
      const w = 180 * camera.zoom;
      const h = 120 * camera.zoom;

      if (
        mouseX >= screenX - w / 2 &&
        mouseX <= screenX + w / 2 &&
        mouseY >= screenY - h / 2 &&
        mouseY <= screenY + h / 2
      ) {
        onNoteClick(failure.code);
        return;
      }
    }
  };

  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = clamp(camera.zoom * zoomFactor, 0.3, 3);

    // Zoom toward mouse position
    const worldX = (mouseX - camera.x) / camera.zoom;
    const worldY = (mouseY - camera.y) / camera.zoom;

    setCamera({
      zoom: newZoom,
      x: mouseX - worldX * newZoom,
      y: mouseY - worldY * newZoom,
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [camera]);

  const handleZoomIn = () => {
    setCamera((prev) => ({ ...prev, zoom: clamp(prev.zoom * 1.2, 0.3, 3) }));
  };

  const handleZoomOut = () => {
    setCamera((prev) => ({ ...prev, zoom: clamp(prev.zoom / 1.2, 0.3, 3) }));
  };

  const handleReset = () => {
    setCamera({ x: 0, y: 0, zoom: 1 });
  };

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onClick={handleClick}
      />
      <WallControls
        zoom={camera.zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
        onRandom={onRandomClick}
      />
    </div>
  );
}
