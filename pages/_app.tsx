import "../styles/index.css";
import Head from "next/head";
import type { AppProps } from "next/app";
import { Bitter } from "next/font/google";

// Downloaded at build time and served from this site; 500 is the only weight the design uses.
const bitter = Bitter({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
  variable: "--font-bitter",
});

function TYOH({ Component, pageProps }: AppProps) {
  return (
    <div className={`${bitter.variable} font-Roboto`}>
      <Head>
        {/* Webpage Title */}
        <title>The Yard of Horror</title>
        {/* Meta tags */}
        <meta name="description" content="This project will send chills down your spine" />
        <meta
          name="keywords"
          content="cardano, tyoh, halloween, ada, cnft, horror, The Yard of Horror, mint, 31st October, zombies"
        />
        <meta name="robots" content="all" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000a24" />
        <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
        <link rel="icon" type="image/png" href="/icon-192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <Component {...pageProps} />
    </div>
  );
}

export default TYOH;
