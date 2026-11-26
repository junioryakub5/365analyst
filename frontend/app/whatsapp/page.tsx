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

// Primary pixel from Meta Ads Manager (Abdul Aziz) & fallback
const PIXEL_IDS = ["1475592244720965", "29068164106187519"];

export default function WhatsAppLandingPage() {
  const pixelInitCode = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    ${PIXEL_IDS.map((id) => `fbq('init', '${id}');`).join("\n    ")}
    fbq('track', 'PageView');
  `;

  return (
    <>
      {/* Raw script in initial HTML for immediate execution */}
      <script
        id="meta-pixel-script"
        dangerouslySetInnerHTML={{ __html: pixelInitCode }}
      />
      <noscript>
        {PIXEL_IDS.map((id) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={id}
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`}
            alt=""
          />
        ))}
      </noscript>

      <WhatsAppContent />
    </>
  );
}
