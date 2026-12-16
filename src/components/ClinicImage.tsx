import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';
import type {ClinicImageAsset} from '../data/clinicData';

interface ClinicImageProps {
  asset: ClinicImageAsset;
  className?: string;
  priority?: boolean;
}

export function ClinicImage({asset, className = '', priority = false}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF1FA] via-[#DCE7F7] to-[#CBDDF5] text-[#0B1F3A] p-6 text-center ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        <ShieldCheck className="w-8 h-8 text-[#0F52BA] mb-2" strokeWidth={1.75} />
        <span className="text-sm font-semibold tracking-tight">{asset.fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
