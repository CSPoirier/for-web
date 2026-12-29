type VideoGridLayout = {
  columns: number;
  rows: number;
  tileWidth: number;
  tileHeight: number;
};

/**
 * Calculate the largest uniform video tile dimensions that fit
 * within the available container while preserving aspect ratio.
 */
export function calculateVideoGridLayout(
  width: number,
  height: number,
  count: number,
  gap: number,
  aspectRatio = 16 / 9,
): VideoGridLayout {
  let best: VideoGridLayout = {
    columns: 0,
    rows: 0,
    tileWidth: 0,
    tileHeight: 0,
  };

  if (width <= 0 || height <= 0 || count <= 0) {
    return best;
  }

  for (let columns = 1; columns <= count; columns++) {
    const rows = Math.ceil(count / columns);

    const availableWidth =
      width - gap * (columns - 1);

    const availableHeight =
      height - gap * (rows - 1);

    if (availableWidth <= 0 || availableHeight <= 0) {
      continue;
    }

    const tileWidth = Math.floor(
      Math.min(
        availableWidth / columns,
        (availableHeight / rows) * aspectRatio,
      ),
    );

    const tileHeight = tileWidth / aspectRatio;

    if (tileWidth > best.tileWidth) {
      best = {
        columns,
        rows,
        tileWidth,
        tileHeight,
      };
    }
  }

  return best;
}
