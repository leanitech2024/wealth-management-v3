'use client';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { getServiceSlug } from '@/components/service-drawer';
import { navlinks, services } from '@/constants';
// import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';
import { ChevronDownIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dispatch, SetStateAction, type ComponentProps, useState, useEffect } from 'react';

const serviceDropdownItems = services
  .filter(
    (service) =>
      service.title !== 'Goal Based Financial Planning' &&
      service.title !== "It's Time To Begin Your Ascent!"
  )
  .map((service) => ({
    id: service.id,
    label: service.title.startsWith('GIFT City') ? 'GIFT City' : service.title,
    subtitle: service.subtitle,
    href: service.href || `/?service=${getServiceSlug(service.title)}`,
  }));

const servicePagePaths = serviceDropdownItems
  .map((item) => item.href)
  .filter((href) => !href.startsWith('/?'));

type NavMenuProps = ComponentProps<typeof NavigationMenu> & {
  onOpenChange?: Dispatch<SetStateAction<boolean>>;
};

export default function NavMenu(props: NavMenuProps) {
  const { onOpenChange, ...navigationMenuProps } = props;
  const isVertical = navigationMenuProps.orientation === 'vertical';
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState('');
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setActiveHash(window.location.hash);
      const onHashChange = () => setActiveHash(window.location.hash);
      
      const handleScroll = () => {
        if (window.scrollY < 80) {
          setActiveHash('');
          return;
        }

        const sections = navlinks
          .map((link) => link.href.split('#')[1])
          .filter(Boolean);

        const HEADER_OFFSET = 140;

        // Check if scrolled near bottom of page
        if (
          window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 50
        ) {
          const lastSection = sections[sections.length - 1];
          if (lastSection) {
            setActiveHash(`#${lastSection}`);
            return;
          }
        }

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= HEADER_OFFSET && rect.bottom > HEADER_OFFSET) {
              setActiveHash(`#${section}`);
              return;
            }
          }
        }
      };

      window.addEventListener('hashchange', onHashChange);
      window.addEventListener('scroll', handleScroll, { passive: true });
      setTimeout(handleScroll, 100);

      return () => {
        window.removeEventListener('hashchange', onHashChange);
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);

  return (
    <NavigationMenu
      viewport={false}
      {...navigationMenuProps}
      className={cn(
        isVertical && 'w-full max-w-full items-stretch justify-start [&>div]:w-full',
        navigationMenuProps.className
      )}>
      <NavigationMenuList className='space-x-0 data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-col lg:gap-4 data-[orientation=vertical]:items-start data-[orientation=vertical]:justify-start'>
        {navlinks.map((link) => {
          const isHome = link.href === '/';
          const isServices = link.label === 'Services';
          const isHashLink = link.href.includes('#');
          const hashValue = isHashLink ? `#${link.href.split('#')[1]}` : '';

          let isActive = false;
          if (isHome) {
            isActive = pathname === '/' && !activeHash;
          } else if (isServices) {
            isActive =
              (pathname === '/' && activeHash === hashValue) ||
              servicePagePaths.some((p) => pathname.startsWith(p));
          } else if (isHashLink) {
            isActive = pathname === '/' && activeHash === hashValue;
          } else {
            isActive = pathname.startsWith(link.href);
          }

          const navLinkClass = cn(
            'flex flex-col gap-1 px-0 py-1 text-sm font-semibold rounded-none outline-none focus:outline-none focus:bg-transparent focus-visible:ring-0 focus-visible:outline-none focus:hover:bg-transparent shadow-none border-b-2 transition-colors duration-200',
            isActive
              ? 'border-primary text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground hover:border-primary/50',
          );

          if (isServices && isVertical) {
            return (
              <NavigationMenuItem key={link.id} className='w-full'>
                <button
                  type='button'
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={cn(
                    navLinkClass,
                    'flex-row items-center justify-between w-full cursor-pointer'
                  )}>
                  <span>{link.label}</span>
                  <ChevronDownIcon
                    className={cn(
                      'size-4 transition-transform duration-200',
                      mobileServicesOpen && 'rotate-180'
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className='overflow-hidden mt-2 ml-3 pl-3 border-l border-border space-y-2'>
                      <li>
                        <Link
                          href={link.href}
                          onClick={() => {
                            setActiveHash(hashValue);
                            onOpenChange?.(false);
                          }}
                          className='block py-1 text-xs font-semibold text-primary hover:underline'>
                          All Services
                        </Link>
                      </li>
                      {serviceDropdownItems.map((item) => (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            scroll={!item.href.startsWith('/?')}
                            onClick={() => onOpenChange?.(false)}
                            className={cn(
                              'block py-1 text-sm transition-colors',
                              pathname === item.href
                                ? 'font-semibold text-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                            )}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </NavigationMenuItem>
            );
          }

          if (isServices) {
            return (
              <NavigationMenuItem key={link.id}>
                <NavigationMenuTrigger
                  onClick={(e) => e.preventDefault()}
                  className={cn(
                    'h-auto bg-transparent! hover:bg-transparent! focus:bg-transparent! data-[state=open]:bg-transparent! data-[state=open]:hover:bg-transparent! data-[state=open]:focus:bg-transparent! px-0 py-1 text-sm font-semibold rounded-none border-b-2 transition-colors duration-200 cursor-pointer',
                    isActive
                      ? 'border-primary text-foreground'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:border-primary/50',
                  )}>
                  {link.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className='p-2 md:w-[320px]'>
                  <ul className='grid gap-1'>
                    {serviceDropdownItems.map((item) => (
                      <li key={item.id}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            scroll={!item.href.startsWith('/?')}
                            onClick={() => onOpenChange?.(false)}
                            className={cn(
                              'block rounded-md px-3 py-2 transition-colors hover:bg-accent! focus:bg-accent!',
                              pathname === item.href && 'bg-accent/60'
                            )}>
                            <div className='text-sm font-semibold text-foreground leading-snug'>
                              {item.label}
                            </div>
                            <p className='text-xs text-muted-foreground line-clamp-1 mt-0.5'>
                              {item.subtitle}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                    <li className='border-t border-border/60 mt-1 pt-1'>
                      <NavigationMenuLink asChild>
                        <Link
                          href={link.href}
                          onClick={() => {
                            setActiveHash(hashValue);
                            onOpenChange?.(false);
                          }}
                          className='block rounded-md px-3 py-2 text-xs font-semibold text-primary hover:bg-accent! transition-colors'>
                          View all services →
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            );
          }

          return (
            <NavigationMenuItem key={link.id}>
              <NavigationMenuLink
                asChild
                className={navLinkClass}>
                <Link
                  scroll={true}
                  href={link.href}
                  onClick={() => {
                    if (isHashLink) {
                      setActiveHash(hashValue);
                    }
                    if (onOpenChange) {
                      onOpenChange(false);
                    }
                  }}>
                  {link.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
