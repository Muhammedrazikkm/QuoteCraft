import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Directory",
  description: "Manage your client profiles and billing details.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function CustomersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
