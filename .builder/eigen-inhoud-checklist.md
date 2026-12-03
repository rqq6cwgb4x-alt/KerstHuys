# Eigen-inhoud-checklist — Builder-agent

> Voor de Builder-agent (Claude Console). Gebruik deze checklist **voor elke publicatie**: een nieuwe site, een preview die live gaat, of een nieuwe pagina op een bestaande site.
> Doel: elke site moet echt bij dat ene bedrijf horen. Geen sjabloon met een andere naam erop. Dan is er geen risico op Google's beleid tegen *scaled content abuse*, en de klant krijgt een site die verkoopt.

---

## Hoe de agent dit gebruikt

1. Bouw of wijzig de site zoals gevraagd.
2. Loop blok A t/m F hieronder door, **per pagina** waar dat staat.
3. Een **[BLOKKEREND]**-punt dat faalt, betekent: niet publiceren. Probeer het zelf op te lossen (maximaal 2 rondes). Lukt het niet, stop dan en meld het aan Mathijs met het rapport (zie onderaan).
4. Een **[VERBETER]**-punt dat faalt, los je op als het kan. Lukt dat niet, zet het als opmerking in het rapport. Publiceren mag dan wel.
5. Lever altijd het JSON-rapport mee.

**Gouden regel:** verzin nooit feiten. Elk feit op de site (naam, adres, prijs, jaartal, eigenaar, openingstijd, review) moet een bron hebben: een upload van de klant, een social-post, Google Bedrijfsprofiel of een eigen invoer van de klant. Geen bron, dan staat het er niet op. Zet in dat geval een duidelijke placeholder (`[VUL IN: openingstijden]`) en blokkeer publicatie.

---

## A. Echte bedrijfsgegevens

| # | Check | Niveau |
|---|---|---|
| A1 | Bedrijfsnaam, adres en telefoonnummer staan op de site en zijn **gelijk** aan het Google Bedrijfsprofiel en de socials. Spelling, huisnummer en notatie zijn identiek. | BLOKKEREND |
| A2 | Openingstijden komen uit een bron van max. 3 maanden oud, of de klant heeft ze bevestigd. | BLOKKEREND |
| A3 | Aanbod of menukaart met **echte** producten en **echte** prijzen van dit bedrijf. Gebruik geen "voorbeeldgerechten". | BLOKKEREND (horeca/retail) |
| A4 | KvK-nummer in de footer, als de klant dat heeft aangeleverd. | VERBETER |
| A5 | Elk feit staat in `bronnen.json` met de herkomst (URL, uploadnaam of "klant-invoer + datum"). | BLOKKEREND |

## B. Eigen inhoud per pagina (de kern)

Elke indexeerbare pagina heeft **minstens 3** van deze eigen elementen. Ze mogen niet uit een sjabloon komen.

- Een concreet detail over het bedrijf: oprichtingsjaar, naam van de eigenaar, hoe het begon, een specialiteit ("eigen frietsaus sinds 1998").
- Eigen foto's van het pand, het team of de producten (zie C).
- Een lokale verwijzing die klopt: straat, wijk, bekende plek in de buurt, bezorggebied.
- Echte cijfers of feiten: aantal jaar, aantal zitplaatsen, bezorgtijd, prijsrange.
- Een eigen standpunt of werkwijze in de woorden van de eigenaar, bijvoorbeeld uit een social-post of intake.
- Echte reviews **met bronlink** (Google/Facebook), letterlijk overgenomen en met naam zoals ze daar staan.

| # | Check | Niveau |
|---|---|---|
| B1 | Elke indexeerbare pagina heeft ≥ 3 eigen elementen uit de lijst hierboven. | BLOKKEREND |
| B2 | Heeft een pagina te weinig eigen inhoud? Voeg hem samen met een andere pagina, of zet hem op `noindex`. Een lege pagina publiceren mag niet. | BLOKKEREND |
| B3 | **Geen stadsvarianten.** Maak geen pagina's als "Snackbar Hoogezand", "Snackbar Sappemeer", "Snackbar Zuidbroek" met dezelfde tekst en alleen een andere plaatsnaam. Eén bezorggebied-pagina met een echte lijst plaatsen is wél goed. | BLOKKEREND |
| B4 | Tekstoverlap met andere sites die Builder heeft gemaakt: minder dan 30%. Meet dit met 5-woord-shingles en vergelijk met de laatste 20 sites. Vaste footer- en cookieteksten tellen niet mee. | BLOKKEREND |
| B5 | Elke pagina heeft een eigen `<title>` en `meta description` met de bedrijfsnaam en iets specifieks. Gebruik geen generieke titel als "Welkom op onze website". | BLOKKEREND |
| B6 | De H1 van de homepage zegt wat het bedrijf doet en waar. Een slogan alleen is niet genoeg. | VERBETER |

## C. Beeld

| # | Check | Niveau |
|---|---|---|
| C1 | De hero-afbeelding is een eigen foto van het bedrijf. Een stockfoto mag niet. | BLOKKEREND |
| C2 | Stockbeeld mag alleen als sfeervulling, maximaal 1 per pagina. | VERBETER |
| C3 | Elke foto heeft een specifieke alt-tekst ("Broodje kroket aan de toonbank van [naam]"). Dus niet "afbeelding1" of "food". | VERBETER |
| C4 | Foto's van socials zijn alleen gebruikt als de klant toestemming heeft gegeven (zie E3). | BLOKKEREND |
| C5 | Afbeeldingen zijn geconverteerd naar WebP en < 300 KB, met behoud van de originele verhouding. | VERBETER |

## D. Schrijfstijl — AI-patronen eruit

Lees elke tekst na en herschrijf als je deze patronen ziet:

- Alle alinea's zijn ongeveer even lang.
- Opsommingen staan steeds in drieën ("vers, lekker en betaalbaar").
- Stellingen zijn afgezwakt ("misschien wel de lekkerste…", "kan een goede keuze zijn").
- Er staan veel gedachtestreepjes (—) in de lopende tekst.
- Een alinea eindigt met een samenvatting ("Kortom: …", "Al met al…").
- Holle woorden als "passie", "beleving", "unieke ervaring", "kwaliteit staat voorop" zonder concreet bewijs ernaast.
- Er wordt over het bedrijf gesproken in plaats van tegen de bezoeker.

| # | Check | Niveau |
|---|---|---|
| D1 | Maximaal 1 van de patronen hierboven per pagina. | VERBETER |
| D2 | Elke bewering als "beste", "lekkerste" of "snelste" heeft bewijs ernaast (prijs, review, jaartal), of wordt geschrapt. | BLOKKEREND |
| D3 | De toon past bij hoe de eigenaar zelf schrijft op socials: je/u, informeel/formeel, dialect of streektaal waar dat bij het bedrijf hoort. | VERBETER |
| D4 | Taal is Nederlands, `<html lang="nl">`, en er zijn geen Engelse sjabloonresten ("Read more", "Our story"). | BLOKKEREND |

## E. Eerlijkheid & juridisch

| # | Check | Niveau |
|---|---|---|
| E1 | **Geen verzonnen reviews, testimonials, klantnamen, cijfers of keurmerken.** Ook niet als placeholder in een live versie. | BLOKKEREND |
| E2 | Previews voor bedrijven die nog **geen klant** zijn: de site is niet publiek vindbaar (`noindex, nofollow` + `robots.txt` disallow) en heeft een duidelijke balk "Voorbeeldontwerp — nog niet officieel van [bedrijfsnaam]". | BLOKKEREND |
| E3 | Voor previews worden alleen openbare gegevens gebruikt. Foto's worden pas definitief gebruikt na schriftelijke toestemming van de eigenaar (bijvoorbeeld een vinkje bij aankoop). | BLOKKEREND |
| E4 | Er is een privacyverklaring als de site een formulier, analytics of cookies heeft. De cookiebanner staat standaard op "alleen noodzakelijk". | BLOKKEREND (bij formulier/tracking) |
| E5 | Allergeneninformatie wordt nooit door de agent ingevuld. Toon alleen wat de klant aanlevert. Anders staat er: "Vraag naar allergenen in de zaak". | BLOKKEREND (horeca) |

## F. Technische hygiëne

| # | Check | Niveau |
|---|---|---|
| F1 | Onzichtbare en afwijkende tekens zijn genormaliseerd in alle tekst en content (zie script hieronder). | BLOKKEREND |
| F2 | `LocalBusiness`/`Restaurant` schema (JSON-LD) met dezelfde NAP-gegevens als A1, openingstijden en een link naar het Google-profiel. | VERBETER |
| F3 | Telefoonnummer is een klikbare `tel:`-link en het adres linkt naar Google Maps. | VERBETER |
| F4 | De site staat pas op een van de eigen domeinen als hij live gaat voor een betalende klant. Previews draaien op een previewsubdomein met `noindex`. | BLOKKEREND |
| F5 | Lighthouse mobiel: Performance ≥ 85, Accessibility ≥ 90. | VERBETER |

### Normalisatie (F1)

Draai dit op alle tekstcontent voordat je publiceert (JSON-content, markdown, HTML-tekstnodes). In dit project staat het als `lib/normaliseer-tekst.ts`:

```js
// normaliseer-tekst.js
export function normaliseerTekst(s) {
  return s
    // zero-width en onzichtbare tekens verwijderen
    .replace(/[​‌‍⁠﻿­]/g, '')
    // smalle en vaste spaties -> gewone spatie
    .replace(/[     ]/g, ' ')
    // dubbele spaties opschonen
    .replace(/ {2,}/g, ' ')
    .trim();
}
```

Uitzondering: een bewust gezette `&nbsp;` in HTML-sjablonen (bijv. tussen "€" en het bedrag) blijft staan. Normaliseer alleen de content, niet de sjabloon-markup.

---

## G. Menselijke eindcontrole

| # | Check | Niveau |
|---|---|---|
| G1 | Voor een betalende klant gaat de site pas live na **akkoord van de eigenaar** op de feiten (NAP, prijzen, openingstijden). | BLOKKEREND |
| G2 | In de leerfase (de eerste 20 sites) keurt Mathijs elke site goed voor livegang. Daarna alleen sites met een VERBETER-melding of een twijfelgeval. | BLOKKEREND (leerfase) |

---

## Rapport (verplicht bij elke run)

Lever dit op als `checklist-rapport.json` in de root van de repo en vat het samen in je bericht:

```json
{
  "site": "bedrijfsnaam",
  "domein": "preview.voorbeeld.nl",
  "status": "klaar_voor_publicatie | geblokkeerd | wacht_op_klant",
  "type": "preview | klant_live | wijziging",
  "datum": "2026-12-03",
  "blokkerend_gefaald": [
    { "check": "B1", "pagina": "/over-ons", "reden": "slechts 1 eigen element", "poging_tot_fix": 2 }
  ],
  "verbeterpunten": [
    { "check": "C2", "pagina": "/", "reden": "2 stockfoto's" }
  ],
  "ontbrekende_gegevens_van_klant": ["openingstijden zondag", "KvK-nummer"],
  "overlap_max_met_andere_site": { "site": "naam", "percentage": 18 },
  "bronnen_bestand": "bronnen.json"
}
```

**Escaleren naar Mathijs als:** er na 2 fixrondes nog een BLOKKEREND-punt openstaat, er gegevens van de klant ontbreken, of de agent twijfelt of iets een verzonnen feit is.
