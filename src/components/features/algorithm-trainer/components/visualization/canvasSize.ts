export const syncCanvasSize = (
  canvas: { width: number; height: number },
  width: number,
  height: number
) => {
  const nextWidth = Math.round(width);
  const nextHeight = Math.round(height);
  if (canvas.width === nextWidth && canvas.height === nextHeight) return false;
  canvas.width = nextWidth;
  canvas.height = nextHeight;
  return true;
};
