import "./globals.css";

export const metadata = {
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
  },
  twitter: {
    card: "summary",
    title: "Butlr | Run your home with less chaos.",
    description:
      "An AI-powered family operating system for memory, tasks, reminders, and smarter household coordination.",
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
