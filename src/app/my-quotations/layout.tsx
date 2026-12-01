import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Quotations Workspace",
  description: "Manage your locally saved quotations and commercial proposals.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function MyQuotationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
