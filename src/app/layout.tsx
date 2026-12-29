import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-ko",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TerraPulse 3D — 글로벌 실시간 지진 · 재해 · 기상 · 해양 · 대기질 3D 지구본",
  description:
    "USGS 실시간 지진, NASA EONET 산불·화산·태풍, Open-Meteo(NOAA GFS/ECMWF) 글로벌 기상·해양 모델, 한국 에어코리아(data.go.kr) 및 Sensor.Community 17,000+ 환경 센서를 3D 지구본에 실시간 시각화합니다.",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "TerraPulse 3D",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#050a14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {children}
        <a
          id="minary-hub-back"
          href="https://minary.studio/web/?utm_source=terra-pulse-3d"
          rel="noopener"
          aria-label="Back to Minary Studio"
          style={{
            position: "fixed",
            left: "12px",
            bottom: "calc(12px + env(safe-area-inset-bottom, 0px))",
            zIndex: 2147483000,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 11px",
            borderRadius: "999px",
            background: "rgba(15,20,32,.76)",
            color: "#eef2fa",
            border: "1px solid rgba(255,255,255,.18)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            font: '600 12px/1 system-ui, -apple-system, "Noto Sans KR", sans-serif',
            textDecoration: "none",
            boxShadow: "0 4px 14px rgba(0,0,0,.28)",
            opacity: 0.82,
            touchAction: "manipulation",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ width: "13px", height: "13px", flex: "none" }}
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          <span>Minary Studio</span>
        </a>
      </body>
    </html>
  );
}
