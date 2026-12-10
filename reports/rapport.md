## Report

## Problem

Väldigt stora bilder, en enda stor js-fil, nästan ingen cache och väldigt låg tillgänglighet. Röriga rubriker, divar istället för knappar, mycket som saknade etiketter och låg kontrast på många ställen.

## Optimeringar

Mer djupgående finns i OPTIMIZATIONS.md filen. Men en sammanfattning är att vi. Gjorde bilderna mindre, bundlar, minifierar, komprimerar Javascript, cachar mer, rendering, tillgängligheten har varit en prio men också fixat lite stilmässigt.

## Före/efter

Vi valde att mäta startsidan, om oss och kontakt.

-- Före:
Mätningarna ligger i baseline.md.

Sammanfattning av första mätningen:
Fem körningar per sida, median, mobil, kall och varm cache. Vid kall cache hade startsidan Performance 55, tillgänglighet 42, LCP 16,9 s och 4,4 MB överfört. Om oss hade Performance 54 och tillgänglighet 50. Kontakt hade Performance 60 och tillgänglighet 37. Tillgängligheten var samma vid varm cache. På startsidan blev återbesöket snabbare: Performance 90, LCP 0,9 s och 6,1 kB överfört.

-- Efter:

Mätningarna ligger i production.md.
Sammanfattning av sista mätningen: Vid kall cache hade startsidan Performance 85, tillgänglighet 98, LCP 3,8 s och 374 kB överfört. Om oss hade Performance 66 och tillgänglighet 98. Kontakt hade Performance 71 och tillgänglighet 98. Tillgängligheten var samma vid varm cache. På startsidans återbesök var Performance 86, LCP 3,8 s och 307 B överfört.

## Monitonering

GitHub Actions kör npm ci och npm run build vid push till main, varje natt och när någon startar den manuellt. Lighthouse körs mot produktionssidan (/), /om oss och /kontakt och rapporterna sparas som artifacts.

UptimeRobot bevakar https://fikabaren-prod.onrender.com/ och https://fikabaren-izji.onrender.com/ var femte minut om sidorna svarar. Vi får notification via mejl någon av dom går "down".

## Arbetsfödelning

Nevena - Bilder, JavaScript, chache, rendering, Render pch GitHub Actions
Anna - Mätning, tillgänlighet, rapporten och UtimeRobot

Arbetet har gått väldigt bra. Vi delade upp det så att vi båda har kunnat jobba på med våra egna uppgifter utan att blockera varandra. Vi har kommunicerat bra genom hela arbetet och bollat idéer om det behövts. Vi har båda varit väldigt självgående, samtidigt som vi funnits där och stöttat och hjälpt varandra om det behövts. Samt haft avstämningar för att se hur vi ligger till, vad som är kvar och om det finns något man kan hjälpas åt med. Det har varit väldigt smidigt och enkelt att jobba med varandra på denna uppgift.

## AI

Anna - Jag använde cursor för att navigera i repot. Använt det som hjälp för att strukterara upp arbetet och lägga upp en plan. Vad som är bra att börja med osv. Även använt cursor om jag stött på problem. Då har jag bett om hjälp för att förstå och ber den förklara. Även använt det för att lösa och navigera i merge conflicts. När cursor gjorde upp planen för arbetet så sa den att vi skulle läsa varandras pull request innan merge. Vilket inte tillhörde uppgiften. Så ibland märker jag att den lägger till eller tar bort saker. Vilket gör att man kan inte förlita sig på att allt stämmer. Man måste ha koll på vad som ska göras och förstå varje moment. När jag mätt klart både första och andra mätningen så använde jag AI för att räkna ut medianen osv.
Använde enbart ask-mode och inte agent-mode.

Nevena - Jag använde främst Cursor för att hjälpa mig punkta upp i vilken ordning jag kunde ta mig an alla de moment som uppgiften krävde. Känns som ett skönt tillvägagångssätt för min hjärna att få saker fördelat i olika kluster. När jag fastnade försökte jag själv lösa problemet genom att försöka söka upp faktan men om jag till sist satt fast i ett kaninhål bad jag Cursor förklara för mig. Till exempel varför loggan blev ihoptryckt och varför npm ci failade. Sedan skrev jag och kollade alla ändringar själv som build storlekar, Network i Chrome och att sidan fortfarande fungerade som den skulle. Ibland upplevde jag att Cursor dock föreslog mer än vad uppgiften krävde och försökte göra det mer komplicerat än det var. Det var nödvändigtvis inte några fel men vissa saker den föreslog ibland kändes som mer överkurs och då struntade jag i det och fokuserade på det som uppgiften faktiskt krävde.

## Reflektionsfrågor:

## Vad är skillnaden mellan bundling, minifiering och komprimering? När sker respektive process?

Bundling slår ihop många källfiler till filer som webbläsaren kan ladda. I det här projektet gör Vite det när man kör npm run build. Från början var det en enda stor fil ca 3,4 MB och det är för att alla sidor följer med. När sidorna istället delas upp så sjönk index.js filen till ca 1,1 MB.

Minifiering sker i samma bygge. Då tas mellanrum bort och långa namn kortas ner bland annat. Filen är fortfarande js och i det här fallet gick den från ca 1,1 MB till ca 347 kB.

Komprimering sker när servern skickar filen. Render använder Brotli, vilket syns som content-encoding: br i Network. Filen på disk behåller sin storlek och webbläsaren packar upp den innan den körs.

## Vad händer från att ni kör npm run build tills användaren ser webbplatsen i webbläsaren?

npm run build läser React-koden, bundlar, minifierar och skriver filerna till dist med en hash i filnamnet. Render kör samma bygge och publicerar dist. Webbläsaren hämtar först HTML. HTML pekar i sin tur på JavaScript, CSS och bilder. Servern skickar dom komprimerade med Brotli. Webbläsaren packar upp, kör skriptet och ritar upp sidan.

## Hur fungerar HTTP-cache och CDN, och varför kan återbesök vara snabbare än första besöket?

Cache-Control talar om hur länge webbläsaren får spara en fil. HTML har no-cache, så ett nytt besök kan hämta en uppdaterad sida. JavaScript, CSS och bilder har en hash i filnamnet och får ligga kvar länge, eftersom nya byggen får nya namn. Ett CDN sparar en kopia närmare användaren. Till exempel någonstans här i Sverige även om Renders servrar förmodligen ligger i USA. Vid återbesök finns redan filerna i webbläsaren.

## Vilka optimeringar gav störst förbättring och hur kan ni bevisa det med mätdata?

Den största skillnaden syns på startsidans kalla besök och det som vägde tyngst var bilderna. Överfört gick från 4,4 MB till 374 kB, ungefär 90% mindre. LCP gick från 16,9 s till 3,8 s, ungefär 78 % kortare. Det märktes direkt eftersom att startsidan släpade mest på grund av de stora bilderna. Performance gick från 55 till 85. Vi mätte bara före och efter alla optimeringar, så siffrorna visar den samlade effekten av mindre bilder, uppdelat och minifierat JavaScript och cache.
JavaScript på startsidans kalla besök gick från 803 kB till 120 kB.
Tillgängligheten gick från 42, 50 och 37 till 98.

## Hur kan minskad datamängd bidra till en mer hållbar webb?

Mindre data betyder att det är mindre som skickas genom nätet. Det blir också mindre det som till exempel mobilen laddar ner. Varje byte som skickas drar dessutom el. Servern, routrarna på vägen, mobilnätet och telefonen eller datorn som tar emot filerna använder alla energi. Så en tyngre sida drar mer el per besök.
