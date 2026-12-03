# Optimizations

## Images (PR #1)

-   **Problem:** Stora PNG/JPG, ingen lazy loading, saknade dimensioner → långsam LCP och CLS-risk.
-   **Action:** Mindre hero/produkt/interior-bilder, `loading="lazy"` under fold, `width`/`height` (+ aspect-ratio), logo aspect fix.
-   **Why:** Mindre bytes + reserverad layoutplats.
-   **PR:** https://github.com/Nedhami/fikabaren/pull/1
-   **Before/after:** (fyller i när Anna har Lighthouse-siffror)
-   **Conclusion:** Bildvikten och CLS-risken minskar klart.
