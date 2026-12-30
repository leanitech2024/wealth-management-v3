'use client';

import { BackgroundPattern } from '@/components/extends/background-pattern';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { AuroraText } from './extends/aurora-text';
// import { LazyBrochureDownload } from './lazy-components';
import { ShadCNShinyButton } from './extends/shadcn-shiny-btn';
import { buttonVariants } from './ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Briefcase,
  Globe,
  Landmark,
  LineChart,
  PieChart,
  ScrollText,
  ShieldCheck,
  Star,
} from 'lucide-react';
import ResponsiveButton from './shared/responsive-button';

const heroServiceTabs = [
  {
    label: 'Mutual & SIF',
    href: '/mutual-funds-sif',
    icon: PieChart,
  },
  {
    label: 'AIF',
    href: '/aif',
    icon: Briefcase,
  },
  {
    label: 'PMS',
    href: '/portfolio-management-services',
    icon: LineChart,
  },
  {
    label: 'GIFT City',
    href: '/gift-city',
    icon: Globe,
  },
  {
    label: 'Fixed Income',
    href: '/?service=fixed-income',
    icon: Landmark,
  },
  {
    label: 'Insurance',
    href: '/insurance',
    icon: ShieldCheck,
  },
  {
    label: 'Estate Planning',
    href: '/?service=estate-planning',
    icon: ScrollText,
  },
];

export default function Hero() {
  const isMobile = useIsMobile();
  const tabsRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = 0;
    let resumeTimeout: ReturnType<typeof setTimeout> | undefined;

    const SPEED_PX_PER_SEC = 40;

    const step = (time: number) => {
      if (!lastTime) lastTime = time;
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 2 && !isPausedRef.current) {
        el.scrollLeft += SPEED_PX_PER_SEC * dt;
        const firstOriginal = el.children[0] as HTMLElement | undefined;
        const firstClone = el.children[heroServiceTabs.length] as HTMLElement | undefined;
        const loopWidth =
          firstOriginal && firstClone && firstClone.offsetLeft > firstOriginal.offsetLeft
            ? firstClone.offsetLeft - firstOriginal.offsetLeft
            : el.scrollWidth / 2;

        if (el.scrollLeft >= loopWidth) {
          el.scrollLeft -= loopWidth;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    const handleUserPause = () => {
      isPausedRef.current = true;
      if (resumeTimeout) clearTimeout(resumeTimeout);
    };

    const handleUserResume = () => {
      if (resumeTimeout) clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        isPausedRef.current = false;
      }, 1500);
    };

    el.addEventListener('mouseenter', handleUserPause);
    el.addEventListener('mouseleave', handleUserResume);
    el.addEventListener('touchstart', handleUserPause, { passive: true });
    el.addEventListener('touchend', handleUserResume, { passive: true });
    el.addEventListener('focusin', handleUserPause);
    el.addEventListener('focusout', handleUserResume);

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      el.removeEventListener('mouseenter', handleUserPause);
      el.removeEventListener('mouseleave', handleUserResume);
      el.removeEventListener('touchstart', handleUserPause);
      el.removeEventListener('touchend', handleUserResume);
      el.removeEventListener('focusin', handleUserPause);
      el.removeEventListener('focusout', handleUserResume);
    };
  }, []);

  return (
    <section
      id='home'
      className='min-h-screen flex items-center justify-center px-4 sm:px-6 pt-28 pb-12'>
      <BackgroundPattern />

      <div className='relative z-10 text-center max-w-5xl w-full space-y-6 md:space-y-8'>
        <div className='max-w-3xl mx-auto space-y-4 md:space-y-6'>
          <h1 className='font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter'>
            <span data-aos='flip-up' className='animate-hero-breathe'>
              <AuroraText
                colors={['#7c6707', '#c5b984', '#968021', '#dcd5b5']}
                speed={2}>
                Ascent Wealth
              </AuroraText>
            </span>
            <br />{' '}
            <span className='font-sans'>Welcomes You!</span>
          </h1>
          <p className='font-sans text-sm md:text-base lg:text-lg text-foreground/80'>
            Build your wealth with expert guidance. We offer mutual funds, bonds,
            insurance, and personalized investment solutions tailored to help you
            achieve your financial goals.
          </p>
        </div>

        {/* Service Card Navigation (sp-tabs style) */}
        <div
          ref={tabsRef}
          role='navigation'
          aria-label='Services quick navigation'
          className='no-scrollbar flex flex-nowrap lg:grid lg:grid-cols-7 justify-start lg:justify-center gap-2.5 sm:gap-3 pt-2 pb-2 overflow-x-auto lg:overflow-visible'>
          {heroServiceTabs.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                scroll={!item.href.startsWith('/?')}
                className='group shrink-0 flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-border/80 bg-card/95 backdrop-blur-sm px-3 py-3 sm:py-4 min-w-[110px] sm:min-w-[126px] lg:min-w-0 lg:w-full shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-md'>
                <Icon className='size-5 sm:size-6 text-primary dark:text-accent transition-transform duration-200 group-hover:scale-110' />
                <span className='text-xs sm:text-sm font-semibold text-card-foreground leading-tight text-center whitespace-nowrap'>
                  {item.label}
                </span>
                <span className='h-0.5 w-6 sm:w-8 rounded-full bg-transparent group-hover:bg-accent transition-colors duration-200' />
              </Link>
            );
          })}
          {heroServiceTabs.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={`${item.label}-clone`}
                href={item.href}
                scroll={!item.href.startsWith('/?')}
                aria-hidden='true'
                tabIndex={-1}
                className='group shrink-0 flex lg:hidden flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-border/80 bg-card/95 backdrop-blur-sm px-3 py-3 sm:py-4 min-w-[110px] sm:min-w-[126px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-md'>
                <Icon className='size-5 sm:size-6 text-primary dark:text-accent transition-transform duration-200 group-hover:scale-110' />
                <span className='text-xs sm:text-sm font-semibold text-card-foreground leading-tight text-center whitespace-nowrap'>
                  {item.label}
                </span>
                <span className='h-0.5 w-6 sm:w-8 rounded-full bg-transparent group-hover:bg-accent transition-colors duration-200' />
              </Link>
            );
          })}
        </div>

        <div className='pt-2 flex flex-wrap items-center justify-center gap-4'>
          <ResponsiveButton
            asChild
            className='rounded-full! h-11! md:h-12! cursor-pointer flex! items-center! justify-center! py-0!'>
            <Link scroll={true} href='#free-consultation'>
              Take a free consultation
            </Link>
          </ResponsiveButton>
          {/* <LazyBrochureDownload /> */}
          <ResponsiveButton
            asChild
            className='rounded-full! h-11! md:h-12! cursor-pointer flex! items-center! justify-center! py-0! gap-2!'>
            <Link scroll={true} href='#testimonials'>
              <Star className='h-5! w-5! fill-yellow-400 stroke-yellow-400' /> Google Review
            </Link>
          </ResponsiveButton>
        </div>
      </div>
    </section>
  );
}
