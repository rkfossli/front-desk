# Gjennomgang: polering av natt 1 og dag 2, runde 2

Dato: 2026-12-27. Grunnlag: det rettede, upubliserte utkastet av story.js (md5 `bc18d16c…`), arkivtrådene og alle ch1_*, ch1b_* og ch2_*-noder, pluss spolingen i index.html.
Bare rapport. Ingen spillfiler er endret.

**Slik er det lest.** Min egen lesning mot runde 1, og tre nye lesere (førstegangsspiller, logikk/kunnskap, dialog) som bare fikk disse nodene og ikke visste om runde 1. Tre hele gjennomspillinger i nettleser, med død natt 1, død på politiveien og alle tre pianospørsmålene først, ga ingen KNOWLEDGE- eller TOKEN-feil.

**Antall: 4 høy, 15 middels, 13 lav.** Alle de fire høye ligger i det som ble endret eller lagt til etter runde 1.

---

## Er runde 1 lukket?

| Punkt | Status |
|---|---|
| H1 11C, H2 nektevalget, H5 vegghuben, H6 «keep pressing L» | Lukket |
| H3 tilbakespoling | Lukket. Testet: man lander på `ch1b_door` med riktige valg, og boblen «I'm getting in.» blir borte. Natt 1 spoler fortsatt riktig. |
| H4 «I q» | Delvis: kan bare sies som aller første svar (R1) |
| H7 «How do we get you out» | Delvis: forsvinner i én rekkefølge (R2) |
| H8 lyd og stillhet | Lukket i pianoscenen, men `ch2_rule` bryter den nye regelen (R4) |
| M1, M2, M4–M10, M12, M14, M15, M17, M18 | Lukket, med rester i N1, N11, N13 |
| M3 sene svar | Delvis: systemlinjen er nøytral, men «Eight. I lock up at eight.» vises også etter kl. 20 |
| M11 slutten | Delvis: banket har fått svar, men regelen er fortsatt tung (N7) |
| M13 11C | Delvis: kuttet i `ch2_start` tok bort grunnen til at hun vet om sleep-in (R3) |
| M16 batteri og «delivered» | Lukket. «tonight it says delivered» er godkjent av Ruben og er en av de beste nye linjene. Den åpner spørsmålet «hvorfor akkurat i kveld», som må besvares senere. |
| M19 to skrivemåter | Delvis: finnes nå på alle veier, men på feil sted (N2) |
| L1–L14 | Lukket, med rester i N13, L5, L10 og L11 |

---

## HØY

**R1. «I q» kan fortsatt gå tapt, og svaret spør om noe som er sagt** (`ch2_start`, `ch2_iq`) (×4)
- Svarer man «I'm here. Are you okay?» først, kommer valget aldri tilbake. Det er det høflige og mest naturlige svaret.
- Valget sier allerede «'I q.'», og Dana svarer «how far did it get».
- «last night» er feil hvis natt 1 ble spilt på dagen. Vi fjernet samme uttrykk i en tidligere runde.
- *Fiks:* valget blir «The phone typed by itself after the car left. In Doug's thread.» → «how far did it get» → «'I q.' Then it deleted it.» Tilby det igjen i `ch2_wall_hub` når `k_iq_told` er 0, med en egen node som går tilbake til huben.

**R2. «How do we get you out of there?» forsvinner for den grundige spilleren** (`ch2_piano_warm` / `_curious` / `_careful`) (×3, bekreftet i nettleser)
- Tar man de tre pianospørsmålene først, blir `piano_q` 3 og huben hopper til armbåndet. Dermed mister man også «you've got a note that says ask marjorie».
- *Fiks:* krev `pq_out` min 1 i tillegg til `piano_q` min 3 i de tre goto-ene. Ingen ny tekst.

**R3. Hvordan vet Dana at spilleren bor i personalleiligheten og har sleep-in?** (`ch2_toto_text`, `ch2_perk`, `ch2_sleep_under`) (×4)
- Linjer: «a saint in a staff residence with a no-pets clause» og «so doug did it. sleep-in.»
- Spilleren har bare sagt «He's on my bed», eller et leilighetsnummer, eller «I'd rather not say.» 11C beviser ikke sleep-in, for Dana fikk selv 11C og satt i stolen til sju. Hullet oppsto da forklaringen ble kuttet fra `ch2_start` etter forslaget mitt i M13.
- I tillegg betyr «sleep-in» på amerikansk oftest å sove lenge.
- *Fiks 1,* `ch2_toto`: «take him to your place. if doug did what he was planning, that's the staff apartment. take him there anyway».
- *Fiks 2,* `ch2_sleep_under`: «and you sleep there, right? on call. doug was talking about it before i left. cheaper than paying someone to stay awake», med ett valg: «Every night this week.» Deretter «you don't even get to say no to the room…».
- *Fiks 3,* `ch2_sleep_normal`: «it's sleep-in after. lucky» → «then you get to sleep. lucky».

**R4. Dana ber om en melding akkurat når en melding kan avsløre henne** (`ch2_rule` mot `ch2_piano_careful`, `ch1_plan_3`) (×3)
- Linjer: «you tell me before you answer them. even if i'm dark. i'll see it» mot «one buzz from a phone and it knows which door».
- Også dette kom fra forslaget mitt (M11).
- *Fiks:* «i'll be back on before the car comes. if anyone else texts the desk then, you tell me before you answer them». Det stemmer med natt 2, der hun skriver «it's 2:50 up here» først.

---

## MIDDELS

**N1. Grace får ikke vite at katten er borte** (`ch2_toto_take`) (×3). Hun har nettopp skrevet «Don't let him out», og på den ene veien lovet hun noen dager til. Hun finner en tom leilighet få dager etter at en fremmed mann kom.
*Fiks:* Grace, før bussen: «I see you've got the carrier. Good. My knees thank you both.»

**N2. «and yeah, i write like this» svarer på noe ingen har sagt** (`ch1_ask`) (×3). Den kommer rett etter «there is no 12» eller «that's mine. up here» og tar luften ut av avsløringen.
*Fiks:* flytt til `ch1_a_believe`, som alle går gjennom og der tvilen er temaet: «and if i don't sound like the old threads: capital letters were for residents. doug spot-checks those». Beholdes `desk_voice`-betingelsen, slipper den ene veien å få den to ganger.

**N3. «what i do need isn't the cat» passer bare etter et nei** (`ch2_wall_ask`) (×3). Den som skrev til Grace, sa jo ja.
*Fiks* når `toto_refused` er 0: «okay. that's the cat. there's something else, and it can't wait a few days. behind my bedroom door at home there's a wall of paper…».

**N4. Adressen leses som stedet katten skal til** (`ch2_toto`) (×2). «i need him somewhere i know. 4017 SE holgate» følges av «take him to your place».
*Fiks:* «so i need you to go get him. 4017 SE holgate, unit 3. key's under the dead fern. don't judge the fern».

**N5. «for you it's maybe ten minutes away»** (`ch1_plan`, etter «Why does that matter?»). Hva som er ti minutter unna, sies aldri på denne veien, og neste boble sier «what it sounds like at 3:12».
*Fiks:* «because it's 3:02 up here, and the clocks don't agree. when mine says 3:12, the car comes. ten minutes for you, maybe. don't do the math».

**N6. Når skal spilleren låse?** (`ch2_sleep_normal`, `ch2_sleep_late`, `ch2_rule`). Samtalen slutter normalt rundt kl. 18, og «lock up as soon as we're done here» er da nesten to timer for tidlig, mens Dana like før sa at Doug tåler femten minutter.
*Fiks* som virker både tidlig og sent: «rule for tonight. lock up a little early. be in 11C before {window} with the door locked». `ch2_sleep_normal`: «then make it a little before».

**N7. Den viktigste regelen er vanskelig å lese** (`ch2_rule`) (×3). «if someone's already **in it**» følger nå etter boblen om trappen, så «it» peker feil. Regelen er dessuten to bobler på 40–50 ord.
*Fiks:*
- «if someone's already in the elevator at my 3:12, they stay in it»
- «the doors open and it looks like your floor. same carpet, same light. you don't see the ashtrays till you've stepped out. i stepped out»
- Valg: «Who would be in it?» → «nobody, i hope»
- «the car won't move for me. i think that's because i stepped out. so they don't step out. they stay in and keep pressing L. it's a guess. it's the only one i've got»

**N8. Dana regner i spillerens klokke uten å kjenne den** (`ch2_end`). «around {window} your time», men klokkeslettet har hun høyst fått på natt 1, og klokkene følger ikke hverandre.
*Fiks:* «what time is it down there?» → «{time}» → «then my next 3:12 should be around {window} your time».

**N9. Hvorfor blir ingen beboere advart?** (`ch2_rule`). Heisen kommer rundt kl. 20, når folk er oppe, og Doug har allerede nevnt skiltet («Just put the sign back up»). Spilleren vil spørre.
*Fiks:* «put doug's sign up before you go. half of them won't read it». **Må avklares med natt 2:** Tom går inn i heisen, og skiltet kommer ifølge fakta.md opp dag 2 kveld via Doug. Alternativ uten skilt: Dana sier hvorfor det ikke hjelper.

**N10. Spilleren får aldri spurt hva «it» er** (hele dag 2). Eneste forsøk, «Dana? What hears the phone?», sendes idet hun går mørk, og hun tar det aldri opp.
*Fiks:* valg i `ch2_wristband_hub` etter «Desk?»: «What is 'it', Dana?» → «if i knew that it'd be on the wall» / «it hums, it listens, and it types like us. that's my whole file».

**N11. Dana svarer ikke når katten blir igjen, og «He» er uklart** (`ch2_toto_late`, `ch2_toto_leave`) (×2). Siste «he» i tråden er mannen som kom.
*Fiks:* «Toto's yelling at me. I'm taking him.» / «I'm leaving Toto with Grace.» → «okay. she'll spoil him».

**N12. «same. … people who need the room»** (`ch2_game_need`) (×2) mot «i never used it».
*Fiks:* «same, minus the bed. that's how this place gets you. it doesn't look for heroes. it looks for people who can't say no to a paycheck. nobody comes looking for them».

**N13. Kortet fortelles tre ganger, og Dana vet for mye** (`ch1_a_believe`, `ch1_plan_3`) (×3). «the card's still under there» kan hun ikke vite. Senere presenterer hun kortet som nytt.
*Fiks:* «the card should still be under there. nobody believes a logbook». I `ch1_plan_3`: «that card under the logbook. blue lanyard. i need it» / «i left it because i was only going to hold the doors and look. then i stepped out».

**N14. Ett av to viktige svar går tapt** (`ch1_a_fourth`) (×2). Velger man «Doug asked you to call him», får man aldri spurt «Then who sent yours?»
*Fiks:* `ch1_a_doug_call` slutter med ett valg, «Then who sent yours?» → `ch1_a_who_sent`.

**N15. Hvorfor ikke bare skrive til Marjorie nå?** (`ch2_w_plan`, `ch2_out`). Tråden hennes ligger i innboksen.
*Fiks:* siste linje i `ch2_out`: «not by text. she'll want to see your face first». Sjekk mot dag 3, der Marjorie tar kontakt selv.

---

## LAV

- **L1. `ch2_inside`** (×3): «a wall that isn't beige» og «everything's beige» i to bobler på rad. Vis den siste bare når `in_what` er 0.
- **L2. `ch2_wristband_hub`:** «Desk?» som nummer to eller tre henger i lufta. I huben: «Did you call me desk?»
- **L3. `ch2_w_man`** (×3): «he sent somebody, or somebody sent him» lar seg ikke lese ved første forsøk. «so doug sent him, or somebody else did. either way there's something in there worth taking». I `ch2_wall_done`: «if that man comes back».
- **L4. `ch1_stubborn`:** Dana sa at hun måtte vite hva spillerens skjerm viste, men får aldri svaret. «and yours says 12 too. you'd have told me if it didn't».
- **L5. `ch1_proof`:** «mine goes back to 12 every time», men hver gang hva? «mine keeps going back to 12. three weeks now».
- **L6. `ch2_sleep_wake`:** «deal?» får ikke svar. Kutt ordet.
- **L7. `ch2_grace_man`:** «Probably my manager.» lar Grace tro at mannen var grei. «Maybe my manager. I'll ask. Don't let him in if he comes back.»
- **L8. `ch1_floor12`:** «it isn't just me up here» kan leses som at hun har selskap. «it isn't just my screen».
- **L9. `ch2_perk`,** når katten er hentet: ingen overgang fra Toto. «that room he's sitting in. i want to ask you about it».
- **L10. `ch2_end`:** «every time the car comes. then **it** sits there. now it's moving» høres ut som heisen. «every time the car comes my clock jumps back to midnight and stops. now it's running again. it says about one».
- **L11. `ch1_end_card`:** de to valgene sier nå det samme, og det andre mangler `knows_floor`. Gi det flagget, og gjør det gjerne til en reaksjon: «12. There is no 12.»
- **L12. `ch1_end_card`, `ch1b_card`:** spilleren skriver «Card's in.», og så legger systemlinjen kortet inn. «The key card lies on the floor of the empty elevator. The doors close on their own.»
- **L13. `ch2_desk_name`:** «doug's people don't», men veggen ligger nå på en telefon Doug sjekker. «doug only ever reads the resident threads. keep it that way».

---

## Det som ble klart bedre

- «tonight it says delivered», «mine got the whole sentence», «battery's said 41 percent».
- «so you did cross town for a cat. i'm not going to say anything».
- «patient» som svar på banket. Flere lesere trakk det fram som en sterk slutt.
- Politiveien. Førstegangsleseren fant den gjennomført, mens den i runde 1 var den svakeste.

Førstegangsleserens dom: ville spilt videre, men falt ut når det mest åpenbare spørsmålet var borte (R1, R2, N10).

## Anbefaling

R1–R4 og N1–N7 bør rettes før publisering. R2 er bare en betingelse. N9 og N15 må sjekkes mot natt 2 og dag 3 først. Runde 3 kan være kortere: de endrede nodene pluss én ny full kald lesning. Flere av funnene her kom fra mine egne forslag, så nye linjer bør leses i sammenheng på alle veier inn i noden.
