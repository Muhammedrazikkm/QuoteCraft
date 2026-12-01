import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation Editor",
  description: "Interactive quotation workspace and live PDF preview editor.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function EditorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
