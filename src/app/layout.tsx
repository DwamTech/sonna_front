import type { Metadata } from "next";
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/500.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/800.css";
import "./globals.css";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";

export const metadata: Metadata = {
  title: "الهيئة العالمية للسنة النبوية",
  description: "موقع الهيئة العالمية للسنة النبوية: أخبار الهيئة، الملفات والتقارير، الكتب والإصدارات، والمرئيات.",
  icons: {
    icon: { url: "/images/logo.png", type: "image/png" },
    apple: { url: "/images/logo.png", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}<ScrollToTop /></body>
    </html>
  );
}
