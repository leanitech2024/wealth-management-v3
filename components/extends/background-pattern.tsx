'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import DotPattern from './dot-pattern';
import Particles from './particles';

export const BackgroundPattern = () => {
  const { resolvedTheme } = useTheme();
  const isMobile = useIsMobile();
  const isLightTheme = resolvedTheme === 'light';

  return (
    <>
      <DotPattern
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
        className={cn(
          'mask-[radial-gradient(ellipse,rgba(0,0,0,0.3)_30%,black_50%)]',
          'dark:fill-slate-700'
        )}
      />
      <Particles
        className='absolute inset-0'
        quantity={isMobile ? 35 : 80}
        ease={80}
        color={isLightTheme ? '#000' : '#fff'}
        refresh
      />
    </>
  );
};
