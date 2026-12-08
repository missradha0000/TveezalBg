import React from 'react';

export type LogoSize = 'header' | 'footer' | 'modal' | 'sm';

interface LogoProps {
  brandName: string;
  badgeBg: string;
  size?: LogoSize;
  eager?: boolean;
}

const SIZE_CLASSES: Record<LogoSize, { wrapper: string; icon: string; text: string }> = {
  header: {
    wrapper: 'gap-2 lg:gap-3',
    icon: 'w-9 h-9 lg:w-11 lg:h-11',
    text: 'text-lg lg:text-xl',
  },
  footer: {
    wrapper: 'gap-3',
    icon: 'w-11 h-11',
    text: 'text-lg',
  },
  modal: {
    wrapper: 'gap-2.5',
    icon: 'w-9 h-9',
    text: 'text-lg',
  },
  sm: {
    wrapper: 'gap-2.5',
    icon: 'w-8 h-8',
    text: 'text-base',
  },
};

export function Logo({ brandName, badgeBg, size = 'header', eager = false }: LogoProps) {
  const styles = SIZE_CLASSES[size];
  const firstWord = brandName.split(' ')[0] || 'Tveezal';

  return (
    <span className={`inline-flex items-center min-w-0 ${styles.wrapper}`}>
      <span
        className={`${styles.icon} shrink-0 flex items-center justify-center overflow-hidden ${
          size === 'header' ? 'group-hover:scale-105 transition' : ''
        }`}
      >
        <img
          src="/assets/media/tveezal-bg-brand-logo.webp"
          alt=""
          aria-hidden="true"
          width={1600}
          height={1600}
          loading={eager ? 'eager' : 'lazy'}
          className="w-full h-full object-contain"
        />
      </span>
      <span className={`${styles.text} font-extrabold tracking-tight text-[#18181B] truncate`}>
        {firstWord}{' '}
        <span className="text-[#FBBF24]">{badgeBg}</span>
      </span>
    </span>
  );
}
