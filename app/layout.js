import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://hicloud.app"),
  title: "Butlr | Run your home with less chaos.",
  description:
    "Butlr is an AI-powered family operating system that helps households remember, organize, coordinate, and stay on top of everyday life.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Butlr | Run your home with less chaos.",
    description:
      "An AI-powered family operating system for memory, tasks, reminders, and smarter household coordination.",
    siteName: "Butlr",
    type: "website",
    url: "https://hicloud.app",
    images: [
      {
        url: "/og-card.svg",
        width: 1200,
        height: 630,
        alt: "Butlr, an AI-powered family operating system.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Butlr | Run your home with less chaos.",
    description:
      "An AI-powered family operating system for memory, tasks, reminders, and smarter household coordination.",
    images: ["/og-card.svg"],
  },
};

export const viewport = {
  themeColor: "#f6f0e8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
