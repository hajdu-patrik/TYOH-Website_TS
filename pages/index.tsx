import Head from "next/head";
import { Faqs } from "../components/Hero/computer/FAQText";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";

// Built from the page's own existing copy (FAQText.ts), not new claims.
const SITE_URL = "https://tyoh-zeta.vercel.app/";
const SITE_NAME = "The Yard of Horror";
const SITE_TITLE = "The Yard of Horror (TYOH) | NFT Project on Cardano";
const SITE_DESCRIPTION =
  "The Yard of Horror (TYOH) is an NFT project on the Cardano blockchain. There are 5000 unique NFTs ready to fall in the hands of investors.";
// The top of the page artwork, cropped to the 1200x630 share format.
const SITE_IMAGE = SITE_URL + "og-image.jpg";
const SITE_IMAGE_ALT =
  "The Yard of Horror artwork: a graveyard at night with a stone chapel and the Tyoh title in the sky";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": SITE_URL + "#organization",
      name: SITE_NAME,
      alternateName: "TYOH",
      url: SITE_URL,
      logo: SITE_URL + "tyohfav.png",
      email: "theyardofhorror@gmail.com",
      sameAs: ["https://twitter.com/tyoh"],
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "#website",
      name: SITE_NAME,
      alternateName: "TYOH",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": SITE_URL + "#organization" },
    },
    {
      // Copied verbatim from components/Hero/computer/FAQText.ts - not reworded.
      "@type": "FAQPage",
      "@id": SITE_URL + "#faq",
      isPartOf: { "@id": SITE_URL + "#website" },
      mainEntity: Faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const Home: React.FC = () => {
  return (
    <>
      <Head>
        {/* These override the shorter defaults in pages/_app.tsx. */}
        <title>{SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={SITE_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={SITE_IMAGE} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={SITE_IMAGE_ALT} />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_TITLE} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={SITE_IMAGE} />
        <meta name="twitter:image:alt" content={SITE_IMAGE_ALT} />
        {/* The page artwork is a CSS background: start loading it early. Same URLs as in styles/index.css. */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/artworkmobile.avif?v=2"
          media="(max-width: 639.98px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/artwork.avif?v=2"
          media="(min-width: 640px)"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <Navbar />
      <Hero />
      <Footer />
    </>
  );
};

export default Home;
