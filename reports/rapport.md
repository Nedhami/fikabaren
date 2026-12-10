Reflektionsfrågor:

## Vad är skillnaden mellan bundling, minifiering och komprimering? När sker respektive process?

Bundling slår ihop många källfiler till filer som webbläsaren kan ladda. I det här projektet gör Vite det när man kör npm run build. Från början var det en enda stor fil ca 3,4 MB och det är för att alla sidor följer med. När sidorna istället delas upp så sjönk index.js filen till ca 1,1 MB.

Minifiering sker i samma bygge. Då tas mellanrum bort och långa namn kortas ner bland annat. Filen är fortfarande js och i det här fallet gick den från ca 1,1 MB till ca 347 kB.

Komprimering sker när servern skickar filen. Render använder Brotli, vilket syns som content-encoding: br i Network. Filen på disk behåller sin storlek och webbläsaren packar upp den innan den körs.

## Vad händer från att ni kör npm run build tills användaren ser webbplatsen i webbläsaren?

npm run build läser React-koden, bundlar, minifierar och skriver filerna till dist med en hash i filnamnet. Render kör samma bygge och publicerar dist. Webbläsaren hämtar först HTML. HTML pekar i sin tur på JavaScript, CSS och bilder. Servern skickar dom komprimerade med Brotli. Webbläsaren packar upp, kör skriptet och ritar upp sidan.

## Hur fungerar HTTP-cache och CDN, och varför kan återbesök vara snabbare än första besöket?

Cache-Control talar om hur länge webbläsaren får spara en fil. HTML har no-cache, så ett nytt besök kan hämta en uppdaterad sida. JavaScript, CSS och bilder har en hash i filnamnet och får ligga kvar länge, eftersom nya byggen får nya namn. Ett CDN sparar en kopia närmare användaren. Till exempel någonstans här i Sverige även om Renders servrar förmodligen ligger i USA. Vid återbesök finns redan filerna i webbläsaren.

## Vilka optimeringar gav störst förbättring och hur kan ni bevisa det med mätdata?

## Hur kan minskad datamängd bidra till en mer hållbar webb?

Mindre data betyder att det är mindre som skickas genom nätet. Det blir också mindre det som till exempel mobilen laddar ner. Varje byte som skickas drar dessutom el. Servern, routrarna på vägen, mobilnätet och telefonen eller datorn som tar emot filerna använder alla energi. Så en tyngre sida drar mer el per besök.
