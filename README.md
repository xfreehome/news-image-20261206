# World in One Frame — 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/xfreehome/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/xfreehome/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

An entry for the [make.fun](https://make.fun) competition
[news-image-20261206](https://make.fun/bounty/news-image-20261206) —
**"Sum up 6 December's world news in one image"**.

One dense 1024×1024 front page: **38 dated stories, 10 regions, a UTC
timeline, a world map and a date-check audit**. Headline: militants kill
eight hostages at Pakistan's Reko Diq mine; all gunmen dead. Lead: US F-16
downed near the Strait of Hormuz; pilot rescued.

## How it is built

`main.ts` (Node 22, no dependencies) validates `entry.png` as a real PNG
— signature, per-chunk CRC walk, IDAT inflate, expected raw-size check —
and writes a byte-identical copy to `/output/entry.png`. Run it with:

```sh
node main.ts
```

## All 38 stories (Sunday 6 December 2026 news cycle)

Sources: Reuters · AP · AFP · BBC · Al Jazeera · Yonhap · Kyodo.
All source dates 2026-12-05–12-06, 0 items undated, regions R1–R10 covered.
Excluded and stated honestly on the image: Spain election (30 Nov event),
Kyiv strikes of 2 Dec, Papua unrest (2 Dec), ASEAN oil plan (November).

### Headline — R10 Central Asia
- Militants kill eight hostages at Pakistan mine; all gunmen dead (5 Dec)

### Lead — R4 Middle East
- US F-16 downed near Strait of Hormuz; pilot rescued (5 Dec)

### R1 East Asia (6)
- Highway tunnel fire in China kills 26 (5 Dec)
- China tested satellite missile interception (5 Dec)
- S. Korea, Mercosur to resume FTA talks (5 Dec)
- Japan scrambles jets as Russian helicopter nears Senkaku (5 Dec)
- Yen slips to 161.17 per dollar after finance talks (5 Dec)
- Ex-Japan FM: Tokyo caused China ties to worsen (5 Dec)

### R2 South Asia (4)
- Modi attends police chiefs' conference in Tirupati (6 Dec)
- Sri Lanka Navy arrests 24 Indian fishermen (5 Dec)
- UNESCO lists henna as heritage; India's total now 17 (6 Dec)
- India, Angola sign seven MoUs after joint panel (6 Dec)

### R3 Southeast Asia (4)
- Malang school bullying death exposes crisis (5 Dec)
- Indonesia shows $194bn pipeline at New Asia Forum (6 Dec)
- Sri Lanka, Indonesia discuss defence cooperation (5 Dec)
- Tuna body weighs blacklisting 25 Indonesian boats (5 Dec)

### R4 Middle East (5 more)
- Houthis threaten Riyadh; coalition strikes back (5 Dec)
- Yemeni forces: 16 air strikes hit Houthi-held Taiz (5 Dec)
- Iran claims five tankers exploded near Hormuz (5 Dec)
- Hezbollah launches political movement to survive (5 Dec)
- Israel govt deadline looms on 6 December (5 Dec)

### R5 Europe (4)
- Russia's Burnham-Macron call claims 'a new low' (5 Dec)
- MI6 chief: 600,000 Russian troops killed in Ukraine (5 Dec)
- Russian missile attack on Kyiv kills two (5 Dec)
- Greece tax portal offline after cyber-attack (5 Dec)

### R6 Africa (3)
- Gambia votes as Barrow seeks third term (5 Dec)
- Armed men kill at least 30 in central Nigeria (5 Dec)
- Ghana, S. Africa near Women's World Cup spot (5 Dec)

### R7 North America (5)
- Trump names Mike Waltz White House press secretary (5 Dec)
- Trump joins TSMC Arizona chip campus groundbreaking (5 Dec)
- Nvidia delays 10-Q, flags material weaknesses (5 Dec)
- Fort Hood shooter executed by firing squad (5 Dec)
- Mangione asks for 25-year maximum sentence (5 Dec)

### R8 South America (3)
- Lula breaks Mercosur rules; bloc 'unravelling' (5 Dec)
- Machado convoy pelted with stones in Venezuela (5 Dec)
- Wildfire near Bogota sends smoke over city (5 Dec)

### R9 Oceania (2)
- Australia's southeast faces bushfire risk in heatwave (5 Dec)
- Australia claim 4th straight FIBA U15 Oceania Cup (5 Dec)
