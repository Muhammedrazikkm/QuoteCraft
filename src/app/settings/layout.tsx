import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application Settings",
  description: "Configure default currency, tax preferences, and company profiles.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
