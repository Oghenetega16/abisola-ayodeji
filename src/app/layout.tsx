import type { Metadata } from "next";
// 1. Import the font
import { Kumbh_Sans } from "next/font/google"; 
import "./globals.css";

// 2. Configure the font
const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  variable: "--font-kumbh", // This defines the CSS variable name
  display: "swap",
});

export const metadata: Metadata = {
  title: "Data Analyst Portfolio",
  description: "Portfolio of Alex Data",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning={true}
        // 3. Add the variable to the class list
        className={`${kumbhSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}