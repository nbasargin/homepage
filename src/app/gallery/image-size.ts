export interface ImageSize {
  width: number;
  height: number;
}

/**
 * Reads the image size from the file name, e.g., `roboy-v2-body.750x500.jpg` is 750 px wide and 500 px high.
 * Throws an error if the file name does not contain the size.
 */
export function imageSizeFromFileName(src: string): ImageSize {
  const match = src.match(/\.(\d+)x(\d+)\.\w+$/);
  if (!match) {
    throw new Error(`Image file name must contain the size, e.g., "name.750x500.jpg", but got "${src}"`);
  }
  return { width: Number(match[1]), height: Number(match[2]) };
}
