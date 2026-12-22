"use client";

import { useEffect } from "react";

/**
 * Loan page sections stream in after a client-side navigation, so when a link
 * like /loans/home-loan#documents is followed, the target isn't in the page yet
 * when Next.js tries to scroll to it. Rendered next to those sections, this
 * scrolls to the URL's #id once they exist. Instant jump (no smooth scroll).
 */
export function ScrollToHash() {
  useEffect(() => {
    const raw = window.location.hash.slice(1);
    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch {
      // Malformed percent sequence: use the hash as written.
    }
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);
  return null;
}
