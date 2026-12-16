import type { Metadata } from "next";
import { Noto_Serif_SC, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-serif-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-sans-sc",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "三国人物时空地图 · 汉末风云",
  description:
    "互动式三国人物时空地图：拖动时间轴（184—280 年），看哪一年哪位人物在哪里起兵、参与哪场战役、留下什么典故与名言。",
  keywords: [
    "三国",
    "三国人物",
    "刘备",
    "曹操",
    "孙权",
    "诸葛亮",
    "赤壁之战",
    "官渡之战",
    "时空地图",
    "三国志",
  ],
  authors: [{ name: "WorkBuddy" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${notoSerifSC.variable} ${notoSansSC.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: 'var(--font-sans-sc), system-ui, sans-serif' }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
