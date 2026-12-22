import type { Metadata, Viewport } from "next";
import {
  Crimson_Pro,
  Gentium_Plus,
  Noto_Sans_KR,
  Noto_Serif_KR,
} from "next/font/google";
import PwaRegister from "@/components/PwaRegister";
import "./globals.css";

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-ko-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-ko-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const crimsonPro = Crimson_Pro({
  variable: "--font-en-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const gentiumPlus = Gentium_Plus({
  variable: "--font-greek-serif",
  subsets: ["greek", "greek-ext", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "삼중 대조 성경 | 개역개정 · KJV · 칠십인경(LXX)",
  description:
    "개역개정, King James Version(KJV), 그리고 헬라어 칠십인경(Septuagint, LXX)을 한 화면에서 구절 단위로 동시에 비교하고 묵상할 수 있는 Next.js 성경 연구 웹 애플리케이션입니다.",
  applicationName: "삼중 대조 성경",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "대조성경",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSerifKr.variable} ${notoSansKr.variable} ${crimsonPro.variable} ${gentiumPlus.variable}`}
    >
      <body>
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
