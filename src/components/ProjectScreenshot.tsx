import React, { useState } from 'react';

interface ProjectScreenshotProps {
  src: string;
  alt: string;
}

export const ProjectScreenshot: React.FC<ProjectScreenshotProps> = ({ src, alt }) => {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-white/[0.08] bg-[#070a10]">
      {imageAvailable ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-top"
          loading="lazy"
          onError={() => setImageAvailable(false)}
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} unavailable`}
          className="flex h-full items-center justify-center px-4 text-center text-xs font-mono text-[#87929a]"
        >
          Screenshot unavailable
        </div>
      )}
    </div>
  );
};
