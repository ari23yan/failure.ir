import type { Failure } from '@/lib/api';

/**
 * Canvas-based note renderer.
 * Draws a paper-like note with pin, title, and code.
 */
export const WallNote = {
  draw(
    ctx: CanvasRenderingContext2D,
    failure: Failure,
    x: number,
    y: number,
    zoom: number,
    isHovered: boolean
  ) {
    const width = 180 * zoom;
    const height = 120 * zoom;
    const rotation = (failure.position.rotation * Math.PI) / 180;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    // Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
    ctx.shadowBlur = 8 * zoom;
    ctx.shadowOffsetX = 2 * zoom;
    ctx.shadowOffsetY = 2 * zoom;

    // Paper background
    ctx.fillStyle = isHovered ? '#f5f3ee' : '#faf9f6';
    ctx.fillRect(-width / 2, -height / 2, width, height);

    // Border
    ctx.strokeStyle = '#ebe8e0';
    ctx.lineWidth = 1;
    ctx.strokeRect(-width / 2, -height / 2, width, height);

    // Reset shadow for content
    ctx.shadowColor = 'transparent';

    // Pin
    const pinX = 0;
    const pinY = -height / 2 + 8 * zoom;
    const pinRadius = 4 * zoom;

    // Pin shadow
    ctx.beginPath();
    ctx.arc(pinX + 1, pinY + 1, pinRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fill();

    // Pin head
    const gradient = ctx.createRadialGradient(
      pinX - 1,
      pinY - 1,
      0,
      pinX,
      pinY,
      pinRadius
    );
    gradient.addColorStop(0, '#d4a574');
    gradient.addColorStop(1, '#8b6914');
    ctx.beginPath();
    ctx.arc(pinX, pinY, pinRadius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Title (truncated)
    ctx.fillStyle = '#3d3d37';
    ctx.font = `${11 * zoom}px Vazirmatn, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    const maxWidth = width - 20 * zoom;
    const title = failure.title.length > 30 ? failure.title.slice(0, 30) + '...' : failure.title;
    ctx.fillText(title, 0, -height / 2 + 18 * zoom, maxWidth);

    // Code
    ctx.fillStyle = '#78786c';
    ctx.font = `${9 * zoom}px "Vazirmatn Mono", monospace`;
    ctx.fillText(failure.code, 0, height / 2 - 18 * zoom);

    // Category tag
    if (failure.category) {
      ctx.fillStyle = '#a8a89c';
      ctx.font = `${8 * zoom}px Vazirmatn, sans-serif`;
      const categoryLabel = getCategoryLabel(failure.category);
      ctx.fillText(categoryLabel, 0, height / 2 - 30 * zoom);
    }

    ctx.restore();
  },
};

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    work: 'کار',
    business: 'کسب‌وکار',
    education: 'تحصیل',
    relationships: 'رابطه',
    friendship: 'دوستی',
    family: 'خانواده',
    money: 'پول',
    creativity: 'خلاقیت',
    art: 'هنر',
    technology: 'فناوری',
    health: 'سلامت',
    migration: 'مهاجرت',
    identity: 'هویت',
    ambition: 'جاه‌طلبی',
    decisions: 'تصمیم',
    rejection: 'رد شدن',
    other: 'دیگر',
  };
  return labels[category] || category;
}
