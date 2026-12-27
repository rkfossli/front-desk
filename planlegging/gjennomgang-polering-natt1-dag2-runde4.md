# Gjennomgang: polering av natt 1 og dag 2, sluttkontroll (runde 4)

Dato: 2026-12-27. Grunnlag: story.js (md5 `9cb6a809…`) og index.html (md5 `348f0ad5…`) fra disk.
Bare rapport. Ingen spillfiler er endret.

## Dom

**Klar til publisering når M1 og M2 er rettet.** Det er én tekstlinje og en liten tidsgrense. L1–L3 er enkle og bør tas samtidig. Bruk ordlyden under, så trengs ingen ny gjennomlesing fra meg.

**Antall: 0 høy, 2 middels, 3 lav.**

---

## Hva som er sjekket

- Alle linjene som er endret siden runde 3, lest sammen med naboene på hver vei inn.
- **Runde 3:** H1, M1–M11 og L1–L16 er gjennomført. M1 og L2/L9 har fått små rester, se under.
- **Hubene:** alle rekkefølger prøvd (48 + 102 + 4110 + 12 veier). Ingen spørsmål går tapt uten at spilleren selv velger å gå videre.
- **Sporing:** natt 1, og dag 2 med `hour` 8, 18, 21 og 23. Ingen KNOWLEDGE- eller TOKEN-feil og ingen blindveier.
- **Kveld og natt i nettleser**, med ekte-tid-modus og simulert klokke:

| Spilleren svarer | Valg om låsing | Dana sier | Natt 2 starter |
|---|---|---|---|
| 18:10 | «Eight. I lock up at eight.» | 8:00 PM | 20:0x, riktig |
| 20:20 | «I'm already off. The desk's locked.» | 9:07 PM | ca. 21:1x, riktig |
| 21:40 | «I'm already off…», Doug-linjen uten «close up early» | 9:57 PM | ca. 22:0x, riktig |
| **22:50** | «I'm already off…» | **11:07 PM** | **08:0x neste morgen, feil (M2)** |
| 23:30 | venter til kl. 14 neste dag | 8:00 PM | 20:0x, riktig |
| 09:00 | venter til kl. 14 samme dag | 8:00 PM | 20:0x, riktig |

(Testen spoler klokka i steg på ti minutter mens den venter på natt 2, så minuttene der er omtrentlige.)

---

## MIDDELS

**M1. Dana ser ut til å si at hun er i heisen** (`ch1_floor12`)
- Linjer: «…look next time you're in there» / «that's where i am. three weeks now»
- Hvorfor: «that's where» peker på det siste stedet som ble nevnt, altså heisen. «three weeks now» står dessuten ordrett i `ch1_proof` rett før. Ordlyden kom fra forslaget mitt.
- *Fiks:* «12 is where i am»

**M2. Mellom ca. 22:45 og 23:00 lover Dana et klokkeslett som ikke holdes** (motoren `nextNight` / `avoidQuiet`)
- Svarer man kl. 22:52, sier hun «around 11:07 PM». Det er etter at stille timer har begynt, så natt 2 kommer kl. 08 neste morgen, med «it's 2:50 up here» og Tom som «just got home».
- *Fiks 1,* i `nextNight`: bruk kvarteret bare når det lander før 23, for eksempel `h < QUIET.from - 0.5`, og la alt etter 22:30 gå til neste dag kl. 20.
- *Fiks 2,* i `ch2_end`: endre `hour` min 23 til min 22, så samtalen venter til neste dag i stedet for å gi en regel for «tonight» som gjelder i morgen.
- Kontroll: svar kl. 21:55, 22:20, 22:35 og 22:55. Klokkeslettet Dana sier, skal være det samme som når natt 2 starter.

---

## LAV

- **L1. `ch2_toto_home`:** «Not enough. I'm trying to find out where she is.» sier at spilleren har hørt noe, og så svarer Grace «If you do hear from her…». *Fiks:* «I'm still trying to find out where she is.» (Også dette var min ordlyd.)
- **L2. `ch2_wall_trip`,** når Grace ikke har fått melding: hun spør «Is that the front desk in Dana's apartment?», og ingen av svarene sier ja. «It's me» skulle bare bort på den andre veien. *Fiks:* to utgaver av valget: `grace_texted` 0: «Yes, it's me. I won't. Thank you, Grace.» / `grace_texted` 1: «I won't. Thank you, Grace.»
- **L3. fakta.md:** punktet «Dag 2 slutter med: lås litt tidlig…» er utdatert. Regelen er nå bare «be in 11C before {window}».

---

## Kjente begrensninger, greit å la stå

- Blir et valg vist før kl. 20 og trykket på etter, vises fortsatt «Eight. I lock up at eight.» Det gjelder bare den som lar akkurat det ene spørsmålet ligge.
- Svarer man etter kl. 22 eller 23, flyttes resten av uka én dag, på samme måte som på politiveien. Husk det ved ukedager i dag 3–6.
- Hvorfor beboerne ikke advares (N9), og hvorfor det sto «delivered» akkurat den kvelden, må besvares fra dag 3 og utover.
