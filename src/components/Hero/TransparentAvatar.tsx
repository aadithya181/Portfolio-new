import React, { useEffect, useState } from 'react';

interface TransparentAvatarProps {
  src: string;
  alt: string;
  className?: string;
  cropPercent?: number;
}

export const TransparentAvatar: React.FC<TransparentAvatarProps> = ({
  src,
  alt,
  className = '',
  cropPercent = 0.48,
}) => {
  const [transparentSrc, setTransparentSrc] = useState<string>('');

  useEffect(() => {
    if (src.endsWith('.svg') || src.includes('.svg')) {
      setTransparentSrc(src);
      return;
    }

    const img = new Image();
    img.src = src;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = img.width;
      const H = Math.floor(img.height * cropPercent);
      canvas.width = W;
      canvas.height = H;

      // Draw top portion of avatar
      ctx.drawImage(img, 0, 0, W, H, 0, 0, W, H);

      const imgData = ctx.getImageData(0, 0, W, H);
      const data = imgData.data;

      // BFS Floodfill background removal starting from outer edges
      const visited = new Uint8Array(W * H);
      const queue: number[] = [];

      // Seed all border pixels
      for (let x = 0; x < W; x++) {
        queue.push(x);               // top row
        queue.push((H - 1) * W + x); // bottom row
      }
      for (let y = 0; y < H; y++) {
        queue.push(y * W);           // left col
        queue.push(y * W + (W - 1)); // right col
      }

      for (let i = 0; i < queue.length; i++) {
        visited[queue[i]] = 1;
      }

      let qHead = 0;
      while (qHead < queue.length) {
        const curr = queue[qHead++];
        const pxIdx = curr * 4;

        const r = data[pxIdx];
        const g = data[pxIdx + 1];
        const b = data[pxIdx + 2];

        // Strict dark background threshold (R,G,B < 35)
        if (r < 35 && g < 35 && b < 35) {
          data[pxIdx + 3] = 0; // Turn background transparent

          const x = curr % W;
          const y = Math.floor(curr / W);

          // Check 4-connected neighbors
          const neighbors = [];
          if (x > 0) neighbors.push(curr - 1);
          if (x < W - 1) neighbors.push(curr + 1);
          if (y > 0) neighbors.push(curr - W);
          if (y < H - 1) neighbors.push(curr + W);

          for (let j = 0; j < neighbors.length; j++) {
            const n = neighbors[j];
            if (!visited[n]) {
              visited[n] = 1;
              queue.push(n);
            }
          }
        }
      }

      // Remove raised right hand on the left (x < 27% W)
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < Math.floor(W * 0.27); x++) {
          const idx = (y * W + x) * 4;
          data[idx + 3] = 0;
        }
      }

      // Mirror right shoulder onto left side for symmetrical hoodie shoulders
      for (let y = Math.floor(H * 0.30); y < H; y++) {
        for (let x = 0; x < Math.floor(W * 0.27); x++) {
          const mirrorX = W - 1 - x;
          const srcIdx = (y * W + mirrorX) * 4;
          const dstIdx = (y * W + x) * 4;

          if (data[srcIdx + 3] > 0) {
            data[dstIdx] = data[srcIdx];
            data[dstIdx + 1] = data[srcIdx + 1];
            data[dstIdx + 2] = data[srcIdx + 2];
            data[dstIdx + 3] = data[srcIdx + 3];
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      setTransparentSrc(canvas.toDataURL('image/png'));
    };
  }, [src, cropPercent]);

  if (!transparentSrc) {
    return <div className="avatar-loading-box" style={{ width: 580, height: 650 }} />;
  }

  return (
    <img
      src={transparentSrc}
      alt={alt}
      className={className}
    />
  );
};
