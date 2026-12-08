import type { Metadata, Viewport } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "MAHAKAL — Mahakaleshwar Jyotirlinga, Ujjain | Independent Cultural Showcase",
  description:
    "An immersive cinematic scrollytelling journey through Shri Mahakaleshwar Jyotirlinga, Bhasma Aarti, Mahakal Lok, and the sacred heritage of Ujjain, Madhya Pradesh.",
  keywords: [
    "Mahakaleshwar Jyotirlinga",
    "Ujjain",
    "Mahakal Lok",
    "Bhasma Aarti",
    "Ram Ghat",
    "Madhya Pradesh",
    "Spiritual Heritage",
  ],
  openGraph: {
    title: "MAHAKAL — Beyond Time | Ujjain Cultural Showcase",
    description:
      "Discover the timeless spiritual experience of Mahakaleshwar Jyotirlinga, Mahakal Lok, and the sacred city of Ujjain.",
    images: ["/frames/ezgif-frame-001.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#090909] text-[#F5F0E7] font-sans antialiased selection:bg-[#C6A66B]/30 selection:text-[#F5F0E7]">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
