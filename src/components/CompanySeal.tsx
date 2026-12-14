import React, { useEffect, useState } from 'react';

interface CompanySealProps {
  className?: string;
  sealUrl?: string;
  alt?: string;
}

const DEFAULT_SEAL_URL = '/assets/aistudio/image_0300526f.png';

/**
 * Renders the exact official seal image provided by the user,
 * keying out pure white pixels via an offscreen canvas so underlying contract text
 * stays cleanly visible even in exported PDFs (works for both red & purple/blue seals).
 */
export const CompanySeal: React.FC<CompanySealProps> = ({
  className = '',
  sealUrl = DEFAULT_SEAL_URL,
  alt = '公司公章',
}) => {
  const [transparentSrc, setTransparentSrc] = useState<string>(sealUrl);

  useEffect(() => {
    let cancelled = false;
    setTransparentSrc(sealUrl);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = sealUrl;

    img.onload = () => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const minChannel = Math.min(r, g, b);
          // Remove near-white background while preserving colored (red or purple) seal strokes
          if (minChannel > 235) {
            data[i + 3] = 0;
          } else if (minChannel > 195) {
            const alpha = Math.max(0, Math.min(255, Math.round((245 - minChannel) * 5)));
            data[i + 3] = Math.min(data[i + 3], alpha);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const pngDataUrl = canvas.toDataURL('image/png');
        if (!cancelled) {
          setTransparentSrc(pngDataUrl);
        }
      } catch {
        // Fallback cleanly to direct image path
      }
    };

    return () => {
      cancelled = true;
    };
  }, [sealUrl]);

  return (
    <img
      src={transparentSrc}
      alt={alt}
      className={className}
      draggable={false}
      style={{
        objectFit: 'contain',
        mixBlendMode: 'multiply',
      }}
    />
  );
};
