import { Accordion02 } from '@/components/extends/accordion-02';
import { Blockquote } from '@/components/extends/blockquote';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ServicePageData } from '@/constants/service-pages';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ServicePageViewProps {
  data: ServicePageData;
}

export default function ServicePageView({ data }: ServicePageViewProps) {
  return (
    <main className='min-h-screen bg-background pt-24 pb-16'>
      {/* Hero Section */}
      <section className='relative overflow-hidden border-b border-border/60 bg-linear-to-b from-primary/5 via-background to-background py-14 md:py-20'>
        <div className='max-w-(--breakpoint-xl) mx-auto px-6'>
          <Link
            href='/#services'
            className='inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-6'>
            <ArrowLeft className='size-4' />
            Back to Services
          </Link>

          <div
            className={
              data.hero.image
                ? 'grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-center'
                : 'max-w-3xl'
            }>
            <div className='space-y-6'>
              <Badge variant='secondary' className='text-xs uppercase tracking-wider font-semibold'>
                {data.hero.eyebrow}
              </Badge>

              <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.15]'>
                {data.hero.title}
              </h1>

              <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
                {data.hero.description}
              </p>

              {data.hero.highlights && data.hero.highlights.length > 0 && (
                <div className='flex flex-wrap gap-2 pt-1'>
                  {data.hero.highlights.map((item) => (
                    <span
                      key={item}
                      className='inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs sm:text-sm text-foreground'>
                      <CheckCircle2 className='size-3.5 text-primary shrink-0' />
                      {item}
                    </span>
                  ))}
                </div>
              )}

              <div className='flex flex-col sm:flex-row gap-3 pt-2'>
                <Button size='lg' asChild className='rounded-full gap-2'>
                  <Link href={data.hero.primaryCta.href}>
                    {data.hero.primaryCta.label}
                    <ArrowRight className='size-4' />
                  </Link>
                </Button>
                {data.hero.secondaryCta && (
                  <Button size='lg' variant='outline' asChild className='rounded-full gap-2'>
                    <Link href={data.hero.secondaryCta.href}>
                      <MessageSquare className='size-4' />
                      {data.hero.secondaryCta.label}
                    </Link>
                  </Button>
                )}
              </div>
            </div>

            {data.hero.image && (
              <div className='relative mx-auto w-full max-w-md lg:max-w-none aspect-square overflow-hidden rounded-2xl border border-border/80 bg-card shadow-lg'>
                <Image
                  src={data.hero.image.src}
                  alt={data.hero.image.alt}
                  fill
                  priority
                  sizes='(max-width: 1024px) 100vw, 40vw'
                  className='object-cover'
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div id='overview' className='max-w-(--breakpoint-xl) mx-auto px-6 divide-y divide-border/60'>
        {data.sections.map((section) => (
          <section key={section.eyebrow} className='py-12 md:py-16 space-y-8'>
            <div
              className={
                section.image
                  ? 'grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center'
                  : 'max-w-3xl space-y-6'
              }>
              <div className='space-y-6'>
                <div className='space-y-3'>
                  <p className='text-xs font-semibold uppercase tracking-widest text-primary'>
                    {section.eyebrow}
                  </p>
                  <h2 className='text-2xl sm:text-3xl font-bold tracking-tight text-foreground'>
                    {section.heading}
                  </h2>
                  {section.subheading && (
                    <p className='text-base text-muted-foreground leading-relaxed'>
                      {section.subheading}
                    </p>
                  )}
                </div>

                {section.paragraphs && section.paragraphs.length > 0 && (
                  <div className='space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed'>
                    {section.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}
              </div>

              {section.image && (
                <div className='relative mx-auto w-full max-w-sm lg:max-w-md aspect-square overflow-hidden rounded-2xl border border-border/80 bg-card shadow-md'>
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    fill
                    sizes='(max-width: 1024px) 100vw, 35vw'
                    className='object-cover'
                  />
                </div>
              )}
            </div>

            {section.calloutQuote && (
              <div className='flex justify-center pt-2'>
                <Blockquote size='md' className='max-w-3xl mx-auto'>
                  {section.calloutQuote}
                </Blockquote>
              </div>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <div className='grid sm:grid-cols-2 gap-4'>
                {section.bullets.map((bullet) => (
                  <div
                    key={bullet.title}
                    className='flex items-start gap-3 rounded-xl border border-border bg-card p-5'>
                    <CheckCircle2 className='size-5 text-primary shrink-0 mt-0.5' />
                    <div className='space-y-1'>
                      <h3 className='font-semibold text-foreground text-base'>
                        {bullet.title}
                      </h3>
                      <p className='text-sm text-muted-foreground leading-relaxed'>
                        {bullet.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section.cards && section.cards.length > 0 && (
              <div
                className={`grid gap-5 ${
                  section.cards.length === 2
                    ? 'md:grid-cols-2'
                    : section.cards.length === 3
                      ? 'md:grid-cols-3'
                      : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}>
                {section.cards.map((card) => (
                  <Card key={card.title} className='shadow-none border-border bg-card'>
                    <CardHeader className='pb-2'>
                      <CardTitle className='text-lg font-semibold'>
                        {card.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className='text-sm text-muted-foreground leading-relaxed'>
                        {card.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {section.steps && section.steps.length > 0 && (
              <div
                className={`grid gap-5 ${
                  section.steps.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
                }`}>
                {section.steps.map((step) => (
                  <div
                    key={step.step}
                    className='rounded-xl border border-border bg-card p-6 space-y-2'>
                    <span className='inline-block text-xs font-bold tracking-widest text-primary'>
                      {step.step}
                    </span>
                    <h3 className='text-lg font-semibold text-foreground'>
                      {step.title}
                    </h3>
                    <p className='text-sm text-muted-foreground leading-relaxed'>
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {section.comparison && (
              <div className='space-y-4'>
                <div className='overflow-x-auto rounded-xl border border-border bg-card'>
                  <table className='w-full text-left border-collapse text-sm'>
                    <thead>
                      <tr className='border-b border-border bg-muted/60'>
                        {section.comparison.headers.map((header) => (
                          <th
                            key={header}
                            className='px-5 py-3.5 font-semibold text-foreground uppercase tracking-wider text-xs'>
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className='divide-y divide-border'>
                      {section.comparison.rows.map((row) => (
                        <tr key={row.feature} className='hover:bg-muted/30 transition-colors'>
                          <td className='px-5 py-4 font-medium text-foreground'>
                            {row.feature}
                          </td>
                          <td className='px-5 py-4 text-muted-foreground'>
                            {row.col1}
                          </td>
                          <td className='px-5 py-4 text-muted-foreground'>
                            {row.col2}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {section.comparison.footnote && (
                  <p className='text-xs sm:text-sm text-muted-foreground max-w-3xl'>
                    {section.comparison.footnote}
                  </p>
                )}
              </div>
            )}

            {section.ctaLabel && section.ctaHref && (
              <div>
                <Button variant='outline' asChild className='rounded-full gap-2'>
                  <Link href={section.ctaHref}>
                    {section.ctaLabel}
                    <ArrowRight className='size-4' />
                  </Link>
                </Button>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* FAQs */}
      <div className='border-t border-border/60'>
        <div className='max-w-(--breakpoint-xl) mx-auto px-6 pt-12'>
          <p className='text-xs font-semibold uppercase tracking-widest text-primary text-center'>
            {data.faqs.eyebrow}
          </p>
        </div>
        <Accordion02
          items={data.faqs.items}
          title={data.faqs.heading}
          id='service-faqs'
        />
      </div>

      {/* Final CTA */}
      <section className='max-w-(--breakpoint-xl) mx-auto px-6 pt-8'>
        <Card className='relative overflow-hidden border-border bg-card'>
          <div className='absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]' />
          <div className='absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5' />
          <div className='relative z-10 p-8 text-center md:p-12 lg:p-16 space-y-6'>
            <h2 className='text-2xl sm:text-3xl font-bold text-foreground max-w-2xl mx-auto'>
              {data.finalCta.heading}
            </h2>
            <p className='text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto'>
              {data.finalCta.description}
            </p>
            <div>
              <Button size='lg' asChild className='rounded-full gap-2'>
                <Link href={data.finalCta.ctaHref}>
                  <MessageSquare className='size-4' />
                  {data.finalCta.ctaLabel}
                </Link>
              </Button>
            </div>
          </div>
        </Card>

        {data.footerNote && (
          <p className='mt-8 text-xs text-muted-foreground leading-relaxed max-w-4xl mx-auto text-center'>
            {data.footerNote}
          </p>
        )}
      </section>
    </main>
  );
}
