import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_SC } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();
  const host =
    headerStore.get("x-forwarded-host") ??
    headerStore.get("host") ??
    "localhost:3000";
  const protocol =
    headerStore.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "如意金股｜RuyiDailyStockAnalysis",
    description: "王宇晨创作的 AI 多因子股票投资分析与量化组合网站。",
    applicationName: "RuyiDailyStockAnalysis",
    authors: [{ name: "王宇晨" }],
    keywords: [
      "量化投资",
      "股票分析",
      "AI金融",
      "如意金股",
      "RuyiDailyStockAnalysis",
    ],
    openGraph: {
      title: "如意金股｜RuyiDailyStockAnalysis",
      description: "AI 多因子投资分析 · 5 家中国核心资产 · 作者：王宇晨",
      type: "website",
      locale: "zh_CN",
      siteName: "如意金股",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1792,
          height: 933,
          alt: "如意金股 RuyiDailyStockAnalysis",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "如意金股｜RuyiDailyStockAnalysis",
      description: "王宇晨创作的 AI 多因子股票投资分析网站。",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansSC.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
