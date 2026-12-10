# Baseline-mätning

https://fikabaren-izji.onrender.com
Verktyg: Lighthouse i Chrome, läge Navigation, enhet Mobile.
Fem körningar per sida.

Kall cache: Clear storage ikryssad i Lighthouse, Disable cache ikryssad i Network.

Varm cache: båda urkryssade.

## Alla körningar

### Startsida:

#### Kall cache

- Performance: 55, 49, 56, 55, 56 (55)
- Accessibility: 42, 42, 42, 42, 42 (42)
- LCP: 17.2 s, 17.2 s, 16.7 s, 16.9 s, 16.8 s (16.9 s)
- TBT: 190 ms, 380 ms, 220 ms, 230 ms, 220 ms (220 ms)
- CLS: 0.085, 0.085, 0.085, 0.085, 0.085 (0.085)

- Network: TTFB 403 ms, 28 requests, 4.4 MB överfört, JS 803 kB, cacheandel 0%

#### Varm cache

- Performance: 90, 89, 89, 90, 90 (90)
- Accessibility: 42, 42, 42, 42, 42 (42)
- LCP: 0.8 s, 0.8 s, 0.9 s, 1.3 s, 0.9 s (0.9 s)
- TBT: 350 ms, 380 ms, 380 ms, 330 ms, 360 ms (360 ms)
- CLS: 0.085, 0.085, 0.085, 0.085, 0.085 (0.085)

- Network: TTFB 53 ms, 28 requests, 6.1 kB överfört, JS 0.6 kB, cacheandel 99.9%

#### Axe-fel

Total: 65
Critical: 17
Serious: 47

### Om oss:

#### Kall cache

- Performance: 54, 53, 54, 54, 54 (54)
- Accessibility: 50, 50, 50, 50, 50 (50)
- LCP: 7.6 s, 7.8 s, 7.5 s, 7.6 s, 7.6 s (7.6 s)
- TBT: 10 ms, 20 ms, 20 ms, 20 ms, 20 ms (20 ms)
- CLS: 0.177, 0.187, 0.177, 0.177, 0.176 (0.177)

- Network: TTFB 277 ms, 18 requests, 4.1 MB överfört, JS 802 kB, cacheandel 0%

#### Varm cache

- Performance: 53, 60, 52, 59, 60 (59)
- Accessibility: 50, 50, 50, 50, 50 (50)
- LCP: 8.7 s, 7.6 s, 7.8 s, 9.0 s, 8.5 s (8.5 s)
- TBT: 10 ms, 20 ms, 10 ms, 10 ms, 20 ms (10 ms)
- CLS: 0.177, 0.085, 0.187, 0.085, 0.085 (0.085)

- Network: TTFB 34 ms, 18 requests, 3.5 kB överfört, JS 0.6 kB, cacheandel 99.9%

#### Axe-fel

Total: 31
Critical: 7
Serious: 23

### Kontakt:

#### Kall cache

- Performance: 59, 61, 60, 60, 61 (60)
- Accessibility: 37, 37, 37, 37, 37 (37)
- LCP: 7.1 s, 6.9 s, 7.4 s, 6.9 s, 6.9 s (6.9 s)
- TBT: 10 ms, 20 ms, 20 ms, 20 ms, 20 ms (20 ms)
- CLS: 0.085, 0.085, 0.085, 0.085, 0.085 (0.085)

- Network: TTFB 56 ms, 31 requests, 1.4 MB överfört, JS 1250 kB, cacheandel 0%

#### Varm cache

- Performance: 60, 60, 60, 60, 60 (60)
- Accessibility: 37, 37, 37, 37, 37 (37)
- LCP: 7.5 s, 7.1 s, 7.4 s, 7.4 s, 7.5 s (7.4 s)
- TBT: 10 ms, 10 ms, 20 ms, 20 ms, 20 ms (20 ms)
- CLS: 0.085, 0.085, 0.085, 0.085, 0.085 (0.085)

- Network: TTFB 46 ms, 31 requests, 2.9 kB överfört, JS 0.6 kB, cacheandel 99.9%

#### Axe-fel

Total: 20
Critical: 3
Serious: 16
