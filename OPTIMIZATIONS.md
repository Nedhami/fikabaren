# Optimizations

## Images (PR #1)

-   **Problem:** Stora PNG/JPG, ingen lazy loading, saknade dimensioner → långsam LCP och CLS-risk.
-   **Action:** Mindre hero/produkt/interior-bilder, `loading="lazy"` under fold, `width`/`height` (+ aspect-ratio), logo aspect fix.
-   **Why:** Mindre bytes + reserverad layoutplats.
-   **PR:** https://github.com/Nedhami/fikabaren/pull/1
-   **Before/after:** (fyller i när Anna har Lighthouse-siffror)
-   **Conclusion:** Bildvikten och CLS-risken minskar klart.

## JavaScript (PR #3)

-   **Problem:** Stor JS-bundle (moment, hela lucide, allt i en enda fil).
-   **Action:** React.lazy/Suspense per route, native Date istället för moment, och bara använda lucide-ikoner.
-   **Why:** Mindre JS, Chart.js laddas bara på Om oss.
-   **PR:** https://github.com/Nedhami/fikabaren/pull/3
-   **Before/after:** index.js ~3.4 MB → ~1.1 MB (Lighthouse fylls i när Anna mätt)
-   **Conclusion:** Tydligt mindre main-bundle + code splitting vilket gör det betydligt bättre.
