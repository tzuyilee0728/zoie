import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-hat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Design Your Hat · Zoie",
  description: "Place embroidery badges on your custom bucket hat. Drag, spin, and design — then order.",
};

export default function HatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={playfair.variable} style={{ margin: 0, padding: 0 }}>
      {children}
    </div>
  );
}
