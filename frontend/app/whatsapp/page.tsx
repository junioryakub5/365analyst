import type { Metadata } from "next";
import WhatsAppContent from "./WhatsAppContent";

export const metadata: Metadata = {
  title: "Join Our WhatsApp Community | 365Analyst",
  description: "You're invited to join our exclusive WhatsApp community. Click to stay connected.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

const DEFAULT_META_PIXEL_ID = "29068164106187519";

export default function WhatsAppLandingPage() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_META_PIXEL_ID;

  return <WhatsAppContent pixelId={pixelId} />;
}
