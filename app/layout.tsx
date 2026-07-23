import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TANU BAGS | Premium Luxury Handbags & Ladies Bags",
  description: "Explore TANU BAGS, Bengaluru's premier destination for premium handcrafted handbags, luxury totes, elegant sling bags, and stylish clutches. Buy 1 Get 1 Free offer on all products @ ₹999.",
  keywords: "Tanu Bags, ladies handbags Bengaluru, premium bags, luxury bags, wholesale bags Bengaluru, ladies purses, UB City Mall bags, designer bags wholesale, buy 1 get 1 free bags",
  authors: [{ name: "TANU BAGS" }],
  metadataBase: new URL("https://tanubags.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "TANU BAGS | Premium Luxury Handbags & Ladies Bags",
    description: "Explore TANU BAGS, Bengaluru's premier destination for premium handcrafted handbags, luxury totes, elegant sling bags, and stylish clutches. Buy 1 Get 1 Free offer on all products @ ₹999.",
    url: "https://tanubags.com",
    siteName: "TANU BAGS",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/tanu-bag-1.jpeg",
        width: 800,
        height: 600,
        alt: "Tanu Bags - Premium Handbag Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TANU BAGS | Premium Luxury Handbags",
    description: "Explore TANU BAGS, Bengaluru's premier destination for premium handcrafted handbags, luxury totes, elegant sling bags, and stylish clutches.",
    images: ["/assets/tanu-bag-1.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream-bg text-charcoal">
        {children}
      </body>
    </html>
  );
}
