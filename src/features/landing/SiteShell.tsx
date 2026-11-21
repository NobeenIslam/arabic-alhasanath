import type { ReactNode } from 'react';
import Image from 'next/image';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { FloatingContact } from '@/components/layout/FloatingContact';
import { Wordmark } from '@/components/blocks/Wordmark';
import {
  floatingContactData,
  footerData,
  navigationData,
  sectionIds,
  wordmarkData,
} from '@/features/landing/content';
import { homeSection } from '@/lib/constants/routes.constants';

type SiteShellProps = {
  children: ReactNode;
  isNavSolidAtTop?: boolean;
};

export const SiteShell = ({ children, isNavSolidAtTop }: SiteShellProps) => (
  <>
    <Navigation
      logo={
        <a
          href={homeSection(sectionIds.top)}
          aria-label={wordmarkData.homeLabel}
          className="tap-target"
        >
          <Wordmark
            arabic={wordmarkData.arabic}
            latin={wordmarkData.latin}
            size="header"
          />
        </a>
      }
      links={navigationData.links}
      cta={navigationData.cta}
      menuLabel={navigationData.menuLabel}
      isSolidAtTop={isNavSolidAtTop}
    />
    <main id="main-content">{children}</main>
    <Footer
      brand={
        <Wordmark
          arabic={wordmarkData.arabic}
          latin={wordmarkData.latin}
          size="footer"
        />
      }
      tagline={footerData.tagline}
      contact={
        <a
          href={footerData.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="tap-target text-[20px] font-bold text-gold"
        >
          {footerData.whatsapp.name}
        </a>
      }
      copyright={footerData.copyright}
      credit={
        <a
          href={footerData.credit.link.href}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-2"
        >
          {footerData.credit.prefix}
          <Image
            src={footerData.credit.logo}
            alt={footerData.credit.link.name}
            className="h-5 w-auto opacity-80 transition-opacity group-hover:opacity-100"
          />
        </a>
      }
    />
    <FloatingContact
      href={floatingContactData.href}
      label={floatingContactData.label}
      message={floatingContactData.message}
      eventName="floating_whatsapp_clicked"
    />
  </>
);
