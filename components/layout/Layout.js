import Head from 'next/head';
import Header from '../ui/Header';
import Footer from '../ui/Footer';

export default function Layout({ children, settings }) {
  return (
    <>
      <Head>
        <title>{settings.general.seoTitle}</title>
        <meta name="description" content={settings.general.seoDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={settings.general.favicon} />
        
        {/* Open Graph */}
        <meta property="og:title" content={settings.general.seoTitle} />
        <meta property="og:description" content={settings.general.seoDescription} />
        <meta property="og:image" content={settings.general.openGraphImage} />
        <meta property="og:url" content={settings.general.siteUrl} />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={settings.general.seoTitle} />
        <meta name="twitter:description" content={settings.general.seoDescription} />
        <meta name="twitter:image" content={settings.general.openGraphImage} />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Header 
          business={settings.business} 
          theme={settings.theme} 
          sections={settings.sections}
        />
        <main className="flex-1">
          {children}
        </main>
        <Footer 
          business={settings.business} 
          theme={settings.theme}
        />
      </div>
    </>
  );
}

