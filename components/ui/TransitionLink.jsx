"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { scrollToId } from "@/lib/scroll";

export const TRANSITION_EVENT = "kyarise:transition-out";

// Internal link that plays the page curtain before navigating. Same-page hash
// links scroll smoothly instead. External, mail and phone links behave normally.
export default function TransitionLink({ href, onClick, children, ...rest }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (!href.startsWith("/") && !href.startsWith("#")) return;

    const [path, hash] = href.split("#");
    const targetPath = path || pathname;

    if (targetPath === pathname) {
      if (hash && scrollToId(hash)) {
        event.preventDefault();
        window.history.replaceState(null, "", `${pathname}#${hash}`);
      }
      return;
    }

    event.preventDefault();
    window.dispatchEvent(
      new CustomEvent(TRANSITION_EVENT, {
        detail: { navigate: () => router.push(href) },
      })
    );
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
