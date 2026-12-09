# Optimizations

## Images (PR #1)

- **Problem:** Bilderna var stora, ingen lazy loading, och saknade width/height så layouten kunde hoppa.
- **Action:** Förminskade hero, produkter och interior. La till loading="lazy" på bilder längre ner, width/height (och aspect-ratio), och fixade loggan så den inte blev ihoptryckt.
- **Why:** Mindre filer laddas snabbare, och sidan reserverar plats så den inte hoppar.
- **PR:** https://github.com/Nedhami/fikabaren/pull/1
- **Before/after:** (fyller i när Anna har Lighthouse-siffror)
- **Conclusion:** Bilder väger mycket mindre och CLS,borde bli bättre.

## JavaScript (PR #3)

- **Problem:** JS-filen var jättestor. Vi drog in moment, hela lucide och allt laddades i en enda bundle.
- **Action:** Delade upp sidorna med React.lazy/Suspense, bytte moment mot vanlig Date, och importerade bara de lucide-ikoner vi använder.
- **Why:** Startsida behöver inte ladda allt direkt. Chart.js behövs bara på Om oss.
- **PR:** https://github.com/Nedhami/fikabaren/pull/3
- **Before/after:** index.js ca 3.4 MB → ca 1.1 MB (Lighthouse fyller vi i när Anna mätt)
- **Conclusion:** Bundlen blev mycket mindre och sidorna laddas när man går dit.

## HTTP caching (PR #5)

- **Problem:** Sidan cacheade nästan inget ordentligt. Allt hade no-store/default, och filerna hette samma sak varje build.
- **Action:** La till hash i filnamnen (Vite) och satte Cache-Control: lång cache på assets/images/js, no-cache på HTML. Fixade också headers i Render Dashboard när yaml inte räckte.
- **Why:** Då kan HTML uppdateras, medan JS/CSS/bilder kan sparas länge i cachen utan att bli fel.
- **PR:** https://github.com/Nedhami/fikabaren/pull/5
- **Before/after:** Före: max-age=0 / s-maxage=300 på både HTML och JS. Efter: HTML no-cache, assets max-age=31536000 immutable. Såg också content-encoding br (brotli).
- **Conclusion:** Caching funkar som den ska för en SPA på Render.

## Rendering (PR #7)

- **Problem:** Bygget minifyade inte JS/CSS, det laddades massa Google Fonts (till och med två gånger), jQuery låg kvar fast vi knappt använde det, och FikaTracker hade en tung loop.
- **Action:** Slog på minify i Vite, minskade fonts till det vi faktiskt använder, tog bort jQuery och skrev om den lilla ready-grejen i vanlig JS, och sänkte fingerprint-loopen från 60000 till 1.
- **Why:** Mindre filer och mindre jobb i webbläsaren vid start.
- **PR:** https://github.com/Nedhami/fikabaren/pull/7
- **Before/after:** index.js ca 1.1 MB → ca 347 KB efter minify (Lighthouse fyller vi i när Anna mätt)
- **Conclusion:** Sidan ska nu ladda snabbare och kännas mindre tung från början.

## CI (PR #9)

- **Problem:** Vi byggde och körde Lighthouse för hand. Inget kollade automatiskt om sajten fortfarande byggde.
- **Action:** La till en GitHub Action som kör npm ci och npm run build, och Lighthouse mot prod (start, kontakt, om oss). Den körs när vi pushar till main varje natt och när vi startar den manuellt. Rapporterna sparas sen som artifacts.
- **Why:** För då märker vi om bygget går sönder och vi får mätningar utan att sitta i Chrome varje gång.
- **PR:** https://github.com/Nedhami/fikabaren/pull/9
- **Before/after:** Första körningen failade på npm ci för att lockfilen saknade två paket. Det fixade vi i PR #10, och sen blev workflowen grön.
- **Conclusion:** Bygget och Lighthouse körs nu av sig själv på GitHub.

## Accessibility (PR #13)

- **Problem:** Sidan var väldigt svår att använda med tangentbord och skärmläsare. Rubrikerna var röriga, flera knappar var divar, formulär saknade etiketter, svårt att se vart fokus var och kontrasterna var inte tillräckligt bra.
- **Action:** En h1 per sida, sedan h2 och h3. Riktiga knappar och länkar i stället för divar. Etiketter och alt-texter på bilder. Synlig fokusring så man kan navigera med tab. Bättre kontrast.
- **Why:** Då går sidan att tabba igenom, och det går att höra vad knappar, länkar och bilder är.
- **PR:** https://github.com/Nedhami/fikabaren/pull/13
- **Before/after:** Baseline, Accessibility median: startsida 42, om oss 50, kontakt 37 (reports/baseline.md). After skriver jag till när jag kan testa så att kriterierna uppfylls.
- **Conclusion:** Strukturen är på plats. Siffrorna saknas tills nästa Lighthouse-körning. Detta gör jag när koden är publicerad och jag kan köra testerna igen.
