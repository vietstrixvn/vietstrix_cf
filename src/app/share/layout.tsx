import '@/assets/styles/public.css';
import { JsonLd } from '@/components/JsonLd';
import {
  metadata as siteMetadata,
  viewport as siteViewport,
} from '@/constants/appInfos';
import { LoadingProvider } from '@/contexts/loading.context';
import { MobileProvider } from '@/contexts/mobile.context';
import Script from 'next/script';
import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Inter } from 'next/font/google';
import ReactQueryProvider from '@/contexts/react-query.context';
import { ShareLayout } from '@/components/layout';
import { ANALYTICS_HOST, GA4_ID } from '@/utils/analytics';

export const metadata = siteMetadata;
export const viewport = siteViewport;

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
});

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html className="mdl-js" suppressHydrationWarning>
      <head>
        <meta property="fb:app_id" content="939394498693137" />
        <link rel="preconnect" href="https://hcm03.vstorage.vngcloud.vn" />
        <link rel="dns-prefetch" href="https://hcm03.vstorage.vngcloud.vn" />
        <JsonLd />
      </head>
      <body
        className={`antialiased ${inter.variable}`}
        suppressHydrationWarning
      >
        <Script id="google-analytics">{`
          if (window.location.hostname === '${ANALYTICS_HOST}') {
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', 'G-169R801JZ0');
            window.gtag('config', '${GA4_ID}', {send_page_view: false});
            const tag = document.createElement('script');
            tag.async = true;
            tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-169R801JZ0';
            document.head.appendChild(tag);
          }
        `}</Script>
        <LoadingProvider>
          <MobileProvider>
            <ReactQueryProvider>
              <ShareLayout>{children}</ShareLayout>
              <Toaster position="top-right" richColors />
            </ReactQueryProvider>
          </MobileProvider>
        </LoadingProvider>
        <Script
          id="add-mdl-class"
          strategy="afterInteractive"
        >{`document.documentElement.classList.add('mdl-js');`}</Script>
      </body>
    </html>
  );
}
