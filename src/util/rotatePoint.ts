export function rotatePoint(
  x: number,
  y: number,
  angle: number,
  ox: number,
  oy: number
) {
  const rad = angle * Math.PI / 180;

  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const nx =
    ox + (x - ox) * cos - (y - oy) * sin;

  const ny =
    oy + (x - ox) * sin + (y - oy) * cos;

  return { x: nx, y: ny };
}