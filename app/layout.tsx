import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ermacproperties.vercel.app'),
  title: 'ERMAC Properties Limited | Property Services in Nairobi',
  description: 'Property consultancy, management, valuation and land services in Nairobi, Kenya.',
  keywords: ['property management company in Nairobi', 'property valuation services in Kenya', 'land services Nairobi', 'property consultancy Kenya'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { title: 'ERMAC Properties Limited', description: 'Property expertise for confident decisions in Kenya.', type: 'website', locale: 'en_KE', siteName: 'ERMAC Properties Limited', url: '/', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'ERMAC Properties Limited — Property expertise for confident decisions in Kenya' }] },
  twitter: { card: 'summary_large_image', title: 'ERMAC Properties Limited', description: 'Property expertise for confident decisions in Kenya.', images: ['/opengraph-image'] },
};

const schema = { '@context':'https://schema.org', '@type':['Organization','RealEstateAgent'], name:'ERMAC Properties Limited', email:'ermacproperties@gmail.com', telephone:'+254790249951', address:{'@type':'PostalAddress',addressLocality:'Nairobi',addressCountry:'KE',postOfficeBoxNumber:'96-90200'}, areaServed:['Nairobi','Kitui'], description:'Property consultancy, property management, property valuation and land services company.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />{children}</body></html>;
}
