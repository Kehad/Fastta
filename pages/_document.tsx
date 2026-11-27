import { Html, Head, Main, NextScript } from "next/document";
import React from "react";

export default function Document(): React.ReactElement {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#FFFFFF" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
