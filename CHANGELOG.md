# Changelog

## v1.0.0

Slutversionen som körs på produktion.

-   Tillgänglighet: rubriker, riktiga knappar och länkar, etiketter, alt-texter, synlig fokus och bättre kontrast
-   Startsidan: laddar inte längre hela recensionsfilen, och hero-bilden är en vanlig bild

## v0.2.0

Det här är versionen efter våra optimeringar, innan slutversionen så att säga.

-   Bilder: gjorde filerna mindre, la till lazy loading och width/height
-   JavaScript: delade upp sidorna, tog bort moment och importerade bara ikonerna som används
-   Cache: hashade filnamn och satte Cache-Control (HTML no-cache, assets lång cache)
-   Rendering: slog på minify, minskade fonts och tog bort jQuery
-   CI: GitHub Actions bygger projektet och kör Lighthouse mot prod

## v0.1.0-baseline

Originalversionen, innan vi ändrade något.
