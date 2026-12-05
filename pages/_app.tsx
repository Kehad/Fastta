import type { AppProps } from "next/app";
import Head from "next/head";
import React from "react";
import { useRouter, NextRouter } from "next/router";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { OrderProvider } from "@/user";
import { ManagerProvider } from "@/manager";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps): React.ReactElement {
  const router: NextRouter = useRouter();
  const isManagerRoute: boolean = router.asPath.startsWith("/manager");

  return (
    <div className={`${plusJakartaSans.variable} font-sans`}>
      <Head>
        <title>
          {isManagerRoute
            ? "Fastta Manager - The Feast Restaurant"
            : "The Feast Restaurant - Fastta Ordering"}
        </title>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
      </Head>

      {isManagerRoute ? (
        <ManagerProvider>
          <Component {...pageProps} />
        </ManagerProvider>
      ) : (
        <OrderProvider>
          {/*
            User Ordering Flow Responsive Wrapper:
            - Mobile (<640px): 100% full-screen native mobile web.
            - Laptop/Desktop (>=640px): Automatically centered, sleek app card container.
          */}
          <div className="min-h-screen bg-surface-page sm:py-6 flex flex-col justify-start items-center">
            <main className="w-full max-w-md bg-surface min-h-screen sm:min-h-[850px] sm:rounded-3xl sm:shadow-xl sm:border sm:border-brand-border/80 overflow-hidden flex flex-col relative">
              <Component {...pageProps} />
            </main>
          </div>
        </OrderProvider>
      )}
    </div>
  );
}
