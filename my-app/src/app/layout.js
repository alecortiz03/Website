import { VT323, Press_Start_2P } from "next/font/google";
import "./globals.css";

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vt323",
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-press",
});

export const metadata = {
  title: "My Portfolio",
  description: "My personal portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${vt323.variable} ${pressStart.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}