import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";

export const metadata = {
  title: {
    default: "The True Gospel Ministries",
    template: "%s – The True Gospel Ministries",
  },
  description:
    "A global body of churches committed to the Word, the Spirit, and the mission of Christ. Join us to walk faithfully in God’s truth.",
  keywords: [
    "True Gospel Ministries",
    "Church of Jesus Christ",
    "prophets and apostles",
    "gospel of truth",
    "Kenya ministry",
    "sabbath keepers",
    "Christian fellowship",
  ],
  openGraph: {
    title: "The True Gospel Ministries",
    description:
      "A global body of churches committed to the Word, the Spirit, and the mission of Christ.",
    url: "https://thetruegospelministries.org",
    siteName: "The True Gospel Ministries",
    images: [
      {
        url: "/og-image.jpg", // place your OG image in /public
        width: 1200,
        height: 630,
        alt: "The True Gospel Ministries",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      ><div>
        <Header />
        <main className="bg-black">
          {children}
        </main>
        <Footer />
      </div>
      </body>
    </html>
  );
}
