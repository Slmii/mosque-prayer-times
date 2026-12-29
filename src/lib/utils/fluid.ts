// Scales a pixel size from the 1920x1080 desktop design to the current window, so the page always fits its height.
// Windows taller than 16:9 may scale up to 20% further, the most the header and QR labels have width for.
export const fluid = (px: number) => `min(${((px * 1.2) / 1920) * 100}vw, ${(px / 1080) * 100}vh)`;
