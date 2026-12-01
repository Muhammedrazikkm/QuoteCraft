import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Items & Service Catalog",
  description: "Manage reusable line items, rates, and SKUs.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ItemsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
