import { Heart } from "lucide-react";

import { DONATION_URL } from "@/lib/site";

export function SiteFooter({ donationUrl = DONATION_URL }: { donationUrl?: string }) {
  return (
    <footer className="relative z-10 flex flex-none flex-wrap items-center justify-center gap-x-3 gap-y-1 py-3 text-center text-sm text-secondary">
      <span>
        Created by{" "}
        <a
          href="https://breon.xyz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent3 hover:text-accent transition-colors"
        >
          Breon
        </a>
      </span>
      {donationUrl && (
        <>
          <span aria-hidden="true">·</span>
          <a
            href={donationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-accent3 hover:text-accent transition-colors"
          >
            <Heart size={14} aria-hidden="true" />
            Support this project
          </a>
        </>
      )}
    </footer>
  );
}
