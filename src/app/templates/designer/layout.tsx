import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Template Designer",
  description: "Interactive visual designer for custom quotation layouts.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function TemplateDesignerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
