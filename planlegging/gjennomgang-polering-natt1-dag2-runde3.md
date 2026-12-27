# Gjennomgang: polering av natt 1 og dag 2, runde 3

Dato: 2026-12-27. Grunnlag: story.js på disk (md5 `633b361d…`), med de to siste endringene («the sorry otter» og Kowalski). Selve gjennomlesingen ble gjort på versjonen rett før; forskjellen er bare de fire linjene, og de er lest for seg.
Bare rapport. Ingen spillfiler er endret.

**Slik er det lest.** Alle endrede og nye noder på alle veier inn, én ny full kald lesning av hele natt 1 og dag 2, og én ny leser som bare gikk gjennom skjøtene mellom nodene. Ingen av leserne visste om rundene før. I tillegg: sporingsverktøyet (ingen KNOWLEDGE- eller TOKEN-feil, ingen blindveier), tre gjennomspillinger i nettleser (tilbakespolingen virker på begge netter), og et skript som prøvde alle rekkefølger i de fire spørsmålshubene.

**Antall: 1 høy, 11 middels, 16 lav.** Den kalde leseren fant ingen alvorlige hull i historien. Det som gjenstår, er stort sett linjer som passer på én vei inn, men ikke på alle.

---

## Er runde 2 lukket?

| Punkt | Status |
|---|---|
| R1 «I q», R2 «How do we get you out», R3 hvordan Dana vet om leiligheten, R4 melding mens hun er mørk | Lukket. R1 og R2 er prøvd i alle rekkefølger. |
| N1–N5, N8, N11–N15 | Lukket. N3 og N14 har små rester (M8, M9). |
| N6 når spilleren låser | Lukket, men ordren gis nå to ganger (M2) |
| N7 regelen | Lukket. «And if they step out?» → «then they're up here with me» er sterkere enn forslaget mitt. |
| N9 skiltet | Utsatt med vilje. Enig: Tom må kunne gå inn i heisen natt 2. |
| N10 hva «it» er | Delvis: spørsmålet kan gå tapt (H1) |
| L1–L13 | Lukket |
| «the sorry otter», SE Foster | Bra. Et raskt søk fant ingen bar med det navnet i Portland. Valget «No way that bar exists.» ble morsommere. |
| M. Kowalski | Konsekvent i story.js, begge bildene og fakta.md. Ingen «Okeke» igjen i noen av filene jeg søkte i. |

---

## HØY

**H1. «What is 'it', Dana?» forsvinner i noen rekkefølger** (`ch2_wristband_hub`, `ch2_desk_name`, `ch2_tattoo`, `ch2_lantern`, `ch2_getout`) (funnet av begge leserne og av skriptet)
- Er «Did you call me desk?» det siste av de fire, sier Dana «it reads over my shoulder, and it collects names», og neste boble er «entertain me, desk». Spørsmålet har da aldri vært synlig. Det går også tapt i de andre rekkefølgene der det fjerde spørsmålet tas uten at «it» er spurt.
- Skriptet: 24 av 78 veier.
- *Fiks:* la alle fire alltid gå til `ch2_wristband_hub`. «Okay. Keep moving.» er allerede utgangen, så den automatiske hoppingen kan fjernes helt. Det er tredje gang samme mønster gir et tapt spørsmål; bruk utgangsvalg i stedet for tellere i nye huber.

---

## MIDDELS

**M1. «Has this happened to anyone else?» har ingenting å vise til** (`ch1_floor12` → `ch1_ask`). På denne veien har Dana bare sagt at det ikke finnes noen tolvte etasje, ikke at hun sitter fast. På den andre veien sier hun «i'm still up here». Valget kom fra forslaget mitt i runde 1.
*Fiks:* siste boble i `ch1_floor12`: «that's where i am. three weeks now».

**M2. Samme ordre to ganger på tre bobler** (`ch2_sleep_normal` / `ch2_sleep_late` → `ch2_rule`) (×2). «then make it a little before» eller «close up a little early tonight», og så «lock up a little early». Den første bobla i regelen har dessuten fem ordrer.
*Fiks:* kutt setningen og del:
- «rule for tonight. be in 11C before {window} with the door locked. whatever you hear through the ceiling, you stay there»
- «you don't come back down to the lobby. you don't help anyone into the elevator»

**M3. Dag 2 etter kl. 20** (`ch2_end`, `ch2_end_2`, `ch2_sleep_*`). Se eget avsnitt under.

**M4. «What is 'it', Dana?» rett etter LANTERN** (`ch2_wristband_hub`). Forrige boble er «whatever **it** was, they did it to people with numbers», så spørsmålet ser ut til å gjelde LANTERN.
*Fiks:* «The thing reading over your shoulder. What is it?»

**M5. Tvunget svar rett etter ros for å tie** (`ch2_11c_careful` → `ch2_sleep_under`). «I'd rather not say.» → «good instinct. keep it» → eneste svar: «Every night this week.»
*Fiks:* sett et flagg på det forsiktige valget og vis da «You already know the answer to that.» → «so doug did it…».

**M6. «Dana, why didn't you tell anyone about this?»** (`ch2_wall_hub`). Rett etter «I q» betyr «this» at telefonen skrev selv, og etter meldingen om moren peker det på ingenting. Hun svarer om de tre vaktene.
*Fiks:* «Dana, why didn't you tell anyone what's on this wall?»

**M7. «Still. That was beautiful.»** (`ch2_piano_hub`). Tas den etter «How do we get you out», er forrige boble «she'll want to see your face first».
*Fiks:* «That song, by the way. It was beautiful.»

**M8. «Then who sent yours?» etter Doug-svaret** (`ch1_a_doug_call`). Forrige boble er «and when i didn't call, he hired you», så «Then» og «yours» har mistet det de viste til.
*Fiks,* bare i denne noden: «So who sent that last text, if it wasn't you?»

**M9. Bare ett blidt svar for den som ville vente** (`ch2_wall_ask`, når `toto_refused` er 0). Spilleren har akkurat utsatt turen, og kan nå bare si «Okay. I'll go now.»
*Fiks:* legg til «So I'm crossing town today after all. Fine.»

**M10. Grace er for rolig overfor en fremmed** (`ch2_toto_yes`, `ch2_wall_trip` uten melding på forhånd). «Are you **the one** from the building?» høres ut som om hun ventet noen. To meldinger senere forteller hun at hun avviste en mann «from the building». Hvorfor stoler hun på denne?
*Fiks:* «Is that the front desk in Dana's apartment? I saw you go in. You knew where the key was, so I suppose that's all right. This is the only number I have for you people, the one Dana gave me.» Resten kan stå, og svarene passer fortsatt.

**M11. Grace ber to ganger om det samme** (`ch2_wall_trip` → `ch2_toto_home`, når hun fikk melding). «Don't let him out.» → «I won't.» → «Be quick, he gets ideas about the door.» → «I will.»
*Fiks:* «All right. Shout if he bites.» → «I will.»

---

## Trengs det en tidsbetingelse i motoren? (M3)

**Ja, en liten.** Etter runde 2 er problemet mer synlig: spilleren sender nå selv klokkeslettet, for eksempel «8:20 PM», og kan rett etterpå bare velge «Eight. I lock up at eight.» Mange vil svare på dag 2 om kvelden, så dette er ikke et hjørnetilfelle. To andre linjer røper det samme: «it says about one» stemmer bare når klokka er rundt 18, og svarer man etter kl. 23, blir {window} neste kveld.

*Enkleste løsning:* sett `state.flags.hour = new Date().getHours()` hver gang spilleren velger noe (i `choose`). Da virker de vanlige `if`-betingelsene, og `ch2_end_2` får riktig verdi fordi «{time}» nettopp er sendt. Ingen ny syntaks trengs. Sporingsverktøyet må kjøres med for eksempel `hour` 18 og 21.

*Tekst når `hour` er 20 eller mer:*
- valg: «I'm already off. The desk's locked.» i stedet for «Eight. I lock up at eight.»
- svar: «good. then you're halfway there. you get to sleep after. lucky. i had to sit in that chair till seven»
- `ch2_sleep_late`: «doug checks. he goes through camera 6 the next day like it's cable» uten setningen om å stenge tidlig.

*Uansett klokkeslett:*
- `ch2_end`: «now it's running again, and not at your speed» i stedet for «it says about one».
- `ch2_game`: «i've got a while before the car. entertain me, desk» i stedet for «maybe two hours».

Etter kl. 23 eller før kl. 14 bør motoren helst vente med `ch2_end` til neste kveld. Er det for mye nå, holder det at det står i fakta.md som kjent begrensning.

---

## LAV

- **L1. `ch1_plan` → `ch1_plan_2`:** «3:12, the car comes» sies to ganger på få bobler. «when it starts, the car comes down to L and opens. nobody will be in it».
- **L2. `ch2_toto_home`:** «Have you heard from her?» → «I'm trying to find out.» svarer ikke. «Not enough. I'm trying to find out where she is.»
- **L3. `ch2_toto_take`,** etter nei til katten: ingen har sagt hvor buret er. «…i'm not going to say anything. carrier's in the hall closet».
- **L4. `ch2_grace_man`:** «I'll ask.» er et løfte dag 2 ikke holder. Bruk det på dag 3 når Doug konfronteres, eller kutt det.
- **L5. `ch2_desk_name`:** Doug-setningen kommer uten overgang, og «keep it that way» er ikke noe spilleren kan gjøre. Den kom fra forslaget mitt. Kutt fra «doug only ever».
- **L6. `ch2_sleep_under_2`:** «it puts you closer to it» og «you sleep right under it» sier det samme. «so doug did it. you don't even get to say no to the room» / «you sleep right under this floor. i need you to know that».
- **L7. `ch2_wristband_hub`:** «You're still in there, aren't you.» etter den låste LANTERN-døren peker på feil rom. «You're still in that room, aren't you. Move.»
- **L8. `ch2_rule`:** «Who would be in it?» kan leses som etasjen. «Who would be in the elevator?»
- **L9. `ch2_wall_trip`,** når Grace fikk melding: «It's me.» er overflødig. «I won't. Thank you, Grace.»
- **L10. `ch2_toto_text`:** «does he sit and look at the ceiling?» stilles uten at man kan svare. «bet he's looking at the ceiling. he does that at home with the upstairs neighbor. up here that's me».
- **L11. `ch2_perk`:** «no-pets clause» står også i `ch2_toto_text`. «toto doesn't do elevators, and doug has a key to that room. i kept a box in the closet…».
- **L12. `ch2_piano_hub`:** «What else is up there?» lar spilleren forlate huben uten å spørre om utveien. Det er et bevisst valg og greit, men dag 3 kan ikke forutsette at Dana har sagt «not by text».
- **L13. `ch2_iq_w`:** valget «Something else. The phone typed by itself…» virker, men kan komme som første svar etter et langt svar om listen. Helt greit; bare vit at det er den vanligste plasseringen.
- **L14. `ch2_end`:** Dana spør «what time is it down there?» med samme ord som natt 1. «and what time is it for you right now?» gir variasjon.
- **L15. `ch2_sleep_wake`:** «Tell me when to be done.» → «i'll tell you.», og tidspunktet kommer først i regelen. Etter M2 henger det bedre, siden «before {window}» da blir selve svaret.
- **L16. fakta.md:** oppdater «about one» og kjente begrensninger når M3 er valgt.

---

## Dom

Den kalde leserens konklusjon: nesten klar, og Danas kunnskap holdt overalt der den ble prøvd. Jeg er enig. H1 er en endring av fire goto-er, og M1–M11 er enkeltlinjer. M3 er den eneste som krever noe i motoren.

Når H1 og M1–M11 er rettet, holder det med en kort kontroll av de endrede linjene i stedet for en ny full runde. Natt 1 og dag 2 kan da publiseres.
