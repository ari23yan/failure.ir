/**
 * Wall math utilities for the infinite wall.
 */

export interface Viewport {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export interface NoteDimensions {
  width: number;
  height: number;
}

/**
 * Convert screen coordinates to world coordinates.
 */
export function screenToWorld(
  screenX: number,
  screenY: number,
  camera: Camera
): { x: number; y: number } {
  return {
    x: (screenX - camera.x) / camera.zoom,
    y: (screenY - camera.y) / camera.zoom,
  };
}

/**
 * Convert world coordinates to screen coordinates.
 */
export function worldToScreen(
  worldX: number,
  worldY: number,
  camera: Camera
): { x: number; y: number } {
  return {
    x: worldX * camera.zoom + camera.x,
    y: worldY * camera.zoom + camera.y,
  };
}

/**
 * Get the current viewport in world coordinates.
 */
export function getViewport(camera: Camera, canvasWidth: number, canvasHeight: number): Viewport {
  const worldX = -camera.x / camera.zoom;
  const worldY = -camera.y / camera.zoom;
  const worldWidth = canvasWidth / camera.zoom;
  const worldHeight = canvasHeight / camera.zoom;

  return {
    x: worldX,
    y: worldY,
    width: worldWidth,
    height: worldHeight,
  };
}

/**
 * Check if a note is visible in the viewport.
 */
export function isNoteVisible(
  noteX: number,
  noteY: number,
  noteWidth: number,
  noteHeight: number,
  viewport: Viewport,
  padding = 100
): boolean {
  return (
    noteX + noteWidth / 2 + padding > viewport.x &&
    noteX - noteWidth / 2 - padding < viewport.x + viewport.width &&
    noteY + noteHeight / 2 + padding > viewport.y &&
    noteY - noteHeight / 2 - padding < viewport.y + viewport.height
  );
}

/**
 * Calculate note dimensions based on content length.
 */
export function getNoteDimensions(title: string, story: string): NoteDimensions {
  const baseWidth = 180;
  const baseHeight = 120;
  const titleLines = Math.ceil(title.length / 25);
  const storyLines = Math.ceil(story.length / 80);
  const extraLines = Math.min(titleLines + storyLines, 8);

  return {
    width: baseWidth + Math.random() * 40,
    height: baseHeight + extraLines * 18,
  };
}

/**
 * Clamp a value between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linear interpolation.
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Ease out cubic.
 */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
