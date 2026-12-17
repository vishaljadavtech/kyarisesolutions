// Shared scroll helpers. SmoothScroll registers the Lenis instance here so
// links and buttons anywhere in the app can scroll smoothly to a section.

let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

const HEADER_OFFSET = -76;

// Scroll to an element id on the current page. Returns true if it handled the scroll.
export function scrollToId(id, { immediate = false } = {}) {
  if (typeof document === "undefined") return false;
  const target = document.getElementById(id);
  if (!target) return false;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: HEADER_OFFSET, immediate });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
  return true;
}

// Handles "/#section" style hrefs. Returns true when the click was handled
// on the current page, so the caller can prevent default navigation.
export function handleHashLink(href, pathname) {
  if (!href || !href.includes("#")) return false;
  const [path, hash] = href.split("#");
  const targetPath = path || "/";
  if (targetPath !== pathname) return false;
  return scrollToId(hash);
}
