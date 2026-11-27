"use client";

/**
 * The round buttons fixed to the bottom-right corner:
 * back to top (appears after scrolling), WhatsApp and Call.
 */

import { useEffect, useState } from "react";
import BackToTopButton from "./back-to-top-button";
import WhatsAppButton from "./whatsapp-button";
import CallButton from "./call-button";

export default function FloatingContact() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-8 sm:right-8 sm:gap-3">
      <BackToTopButton visible={showTop} />
      <WhatsAppButton />
      <CallButton />
    </div>
  );
}
