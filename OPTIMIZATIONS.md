# Optimizations

## Images (PR #1)

-   **Problem:** Bilderna var stora, ingen lazy loading, och saknade width/height så layouten kunde hoppa.
-   **Action:** Förminskade hero, produkter och interior. La till loading="lazy" på bilder längre ner, width/height (och aspect-ratio), och fixade loggan så den inte blev ihoptryckt.
-   **Why:** Mindre filer laddas snabbare, och sidan reserverar plats så den inte hoppar.
-   **PR:** https://github.com/Nedhami/fikabaren/pull/1
-   **Before/after:** (fyller i när Anna har Lighthouse-siffror)
-   **Conclusion:** Bilder väger mycket mindre och CLS,borde bli bättre.

## JavaScript (PR #3)

-   **Problem:** JS-filen var jättestor. Vi drog in moment, hela lucide och allt laddades i en enda bundle.
-   **Action:** Delade upp sidorna med React.lazy/Suspense, bytte moment mot vanlig Date, och importerade bara de lucide-ikoner vi använder.
-   **Why:** Startsida behöver inte ladda allt direkt. Chart.js behövs bara på Om oss.
-   **PR:** https://github.com/Nedhami/fikabaren/pull/3
-   **Before/after:** index.js ca 3.4 MB → ca 1.1 MB (Lighthouse fyller vi i när Anna mätt)
-   **Conclusion:** Bundlen blev mycket mindre och sidorna laddas när man går dit.

## HTTP caching (PR #5)

-   **Problem:** Sidan cacheade nästan inget ordentligt. Allt hade no-store/default, och filerna hette samma sak varje build.
-   **Action:** La till hash i filnamnen (Vite) och satte Cache-Control: lång cache på assets/images/js, no-cache på HTML. Fixade också headers i Render Dashboard när yaml inte räckte.
-   **Why:** Då kan HTML uppdateras, medan JS/CSS/bilder kan sparas länge i cachen utan att bli fel.
-   **PR:** https://github.com/Nedhami/fikabaren/pull/5
-   **Before/after:** Före: max-age=0 / s-maxage=300 på både HTML och JS. Efter: HTML no-cache, assets max-age=31536000 immutable. Såg också content-encoding br (brotli).
-   **Conclusion:** Caching funkar som den ska för en SPA på Render.
