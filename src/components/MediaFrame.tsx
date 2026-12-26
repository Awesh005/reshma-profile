import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
}

export function MediaFrame({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#ECECE7] ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3F4F1] to-[#E5E8EC] p-6 text-center text-[#163A5F]">
          <ImageIcon className="h-7 w-7 opacity-60" strokeWidth={1.5} />
          {title && (
            <span className="font-serif text-xl font-medium tracking-tight text-[#111827]">
              {title}
            </span>
          )}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      )}
    </div>
  );
}
