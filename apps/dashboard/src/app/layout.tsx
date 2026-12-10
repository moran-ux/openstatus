// GENERATED WRAPPER — Spring canvas auth exemption for the ROOT layout.
// The original layout is preserved verbatim below and runs UNCHANGED unless the
// process-local env marker SPRING_CANVAS_EXEMPT is set (throwaway canvas dev server
// ONLY, never committed). Under that marker we return the styled <html> shell WITHOUT
// the app's auth check so the reserved /__spring_canvas__ route renders.
/* eslint-disable */
import { OpenPanelComponent } from "@openpanel/nextjs";
import { Toaster } from "@openstatus/ui/components/ui/sonner";

import "./globals.css";
import { cn } from "@openstatus/ui/lib/utils";
import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import LocalFont from "next/font/local";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { TailwindIndicator } from "@/components/common/tailwind-indicator";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollToHash } from "@/hooks/use-scroll-to-hash";
import { auth } from "@/lib/auth";
import { SentryUser } from "@/lib/sentry/sentry-user";
import { TRPCReactProvider } from "@/lib/trpc/client";

import { ogMetadata, twitterMetadata } from "./metadata";
import { defaultMetadata } from "./metadata";

const cal = LocalFont({
  src: "../../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-cal-sans",
});

const commitMono = LocalFont({
  src: [
    {
      path: "../../public/fonts/CommitMono-400-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/CommitMono-400-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/CommitMono-700-Regular.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/CommitMono-700-Italic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-commit-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...defaultMetadata,
  twitter: {
    ...twitterMetadata,
  },
  openGraph: {
    ...ogMetadata,
  },
};

// export const dynamic = "error";

async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          cal.variable,
          commitMono.variable,
          inter.variable,
          "font-sans antialiased",
        )}
      >
        <SessionProvider session={session}>
          <TRPCReactProvider>
            <NuqsAdapter>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                <SentryUser userId={session?.user?.id} />
                {children}
                <ScrollToHash />
                <TailwindIndicator />
                <Toaster richColors expand />
                {process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID && (
                  <OpenPanelComponent
                    clientId={process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID}
                    profileId={
                      session?.user?.id ? `usr_${session.user.id}` : undefined
                    }
                    trackScreenViews
                    trackOutgoingLinks
                    trackAttributes
                  />
                )}
              </ThemeProvider>
            </NuqsAdapter>
          </TRPCReactProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

const __SpringCanvasOriginalRootLayout = RootLayout;

// --- Spring canvas exemption wrapper (appended) ---
const __springCanvasThemeScript =
  "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();";

// Declared async so an original async layout (the common App-Router shape, which awaits
// headers()) is awaited correctly on the non-exempt path. Next supports an async layout.
export default async function __SpringCanvasRootLayout(props) {
  if (process.env.SPRING_CANVAS_EXEMPT) {
    // Env-marker short-circuit: styled shell, NO auth check. Re-emit font vars + theme.
    return (
      <html lang="en" suppressHydrationWarning className="__variable_geist __variable_geist_mono h-full antialiased">
        <head>
          <script dangerouslySetInnerHTML={{ __html: __springCanvasThemeScript }} />
        </head>
        <body className="h-full bg-background text-foreground">{props && props.children}</body>
      </html>
    );
  }
  // Non-exempt path: the app's original layout, unchanged (awaited in case it is async).
  return await __SpringCanvasOriginalRootLayout(props);
}
