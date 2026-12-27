# Gjennomgang: polering av natt 1 og dag 2 (runde 1)

Dato: 2026-12-27. Grunnlag: det upubliserte utkastet av story.js (md5 `d7be35e1…`), arkivtrådene og alle ch1_*, ch1b_* og ch2_*-noder.
Bare rapport. Ingen spillfiler er endret.

**Slik er det lest.** Fire kalde lesninger: min egen, pluss tre uavhengige lesere som bare fikk disse nodene (førstegangsspiller, logikk/kunnskap, valg/stemme). Etterpå er alt sjekket mot fakta.md, navneregelen.md, motoren og de gamle rapportene. Funn som flere fant uavhengig, er merket (×2, ×3, ×4). Forslagene er i Danas stemme og kan limes inn, men nye svarlinjer trenger et flagg på valget som utløser dem.

**Antall: 8 høy, 19 middels, 16 lav.**

---

## HØY

**H1. Dana spør om noe spilleren nettopp har sagt** (`ch2_toto_back` → `ch2_toto_text` → `ch2_perk`) (×4)
- Linje: «Got him. He's in 11C.» Fire–fem bobler senere: «which unit did they give you?»
- Hvorfor: spilleren har akkurat skrevet 11C, og kan til og med svare «I'd rather not say.» → «good instinct. keep it».
- Fiks: valget blir «Got him. He's on my bed, judging me.» Resten kan stå.

**H2. Nektevalget kommer etter at spilleren har sett** (`ch1_proof`) (×4)
- Linje: «I'm not looking at anything until you tell me what's going on.»
- Hvorfor: systemlinjen rett over har allerede satt spilleren ved monitoren og vist 12.
- Fiks: «I looked. I'm not telling you what it says until you tell me what's going on.» Da treffer også Danas «fair».

**H3. Tilbakespoling går til feil natt** (`ch1b_retry` → `ch1_death_elevator`) (×3, bekreftet i nettleser)
- Linje: `rewindTo: "ch1_wait"`.
- Hvorfor: etter politiet og «I'm getting in.» neste natt havner spilleren på valgene fra natt 1, også «I'm calling the police.», rett under «it's 3:11 up here». Velger man politiet igjen, spilles hele runden om, med samme melding fra Doug. Kortet fører til `ch1_end_card`, ikke `ch1b_card`.
- Fiks: egen `ch1b_death_elevator` med `rewindTo: "ch1b_retry"`.
- I samme test: boblen «I'm getting in.» ble stående i tråden etter spolingen. Motoren beholder alt med `at < lastChoiceAt`, og boblen stemples litt før `lastChoiceAt` settes. Bruk samme tidspunkt for begge (gjelder motoren, index.html).

**H4. Telefonen som skrev «I q» selv, blir aldri nevnt igjen** (`ch1_end_card_2` / `ch1b_card` → hele dag 2) (×4)
- Linje: «In the text field, letters you didn't type: I q»
- Hvorfor: det er kapittelslutten, og det første spilleren vil fortelle Dana. Hun har til og med sagt at hun ikke vet hva som sendte hennes. Søk i story.js viser at spilleren aldri kan si det, heller ikke senere dager.
- Fiks: valg i `ch2_start`: «The phone typed by itself last night. 'I q.' In Doug's thread.» → «how far did it get» / «Two letters. Then it deleted them.» → «mine got the whole sentence» / «so it stopped, or something stopped it. i don't like either one». Sett et flagg, så dag 3 kan bygge på det.

**H5. De viktigste spørsmålene ved veggen forsvinner hvis man sender de tre bildene først** (`ch2_wall_hub` → `ch2_wall_done`) (×4)
- Linjer: «A man from the building came for your things…» og «Dana, why didn't you tell anyone about this?»
- Hvorfor: det tredje bildet hopper rett videre. Den mest naturlige rekkefølgen gjør at man aldri får fortalt om mannen, og så sier Dana «if somebody comes for it» til en som vet at noen har kommet. Forrige runde godtok dette som logisk gyldig, men det bryter «spør mer»-regelen og føles som et hull.
- Fiks: gå alltid tilbake til huben. Når alle tre bildene er sendt, vis i tillegg «That's everything on the wall.» → `ch2_wall_done`.

**H6. «Keep pressing L» strider mot det Dana sa natt 1** (`ch2_rule` mot `ch1_plan_2`)
- Linjer: «stay in the car, keep pressing L. that's all i know so far» mot «if i step inside they won't close. it just waits until i get out. i've tried».
- Hvorfor: hennes eneste erfaring er at heisen ikke går når hun står i den. Spilleren husker det og spør hvor L-rådet kommer fra. Natt 2 hviler på denne regelen.
- Fiks, som også gjør regelen skumlere: «it won't move for me. i think that's because i stepped out. so whoever's in there, they don't step out. stay in the car, keep pressing L. it's a guess. it's the only one i've got»

**H7. Ingen spør hvordan Dana skal komme seg ut** (hele dag 2) (×3)
- Hvorfor: det er historiens mest åpenbare spørsmål, og uten det har dag 2 ikke noe uttalt mål.
- Fiks: valg i `ch2_piano_hub` (eller etter `ch2_wall_done`): «How do we get you out of there?» → «working on it. the car won't take me and the stairs don't go down» / «so i'm trying doors. and you've got a note that says ask marjorie». Det gir også lappen en grunn og peker mot dag 3. Servicetrappen må ikke røpes.

**H8. Hva er det egentlig som er farlig, lyd eller stillhet?** (`ch1_plan_2`, `ch2_piano_careful`, `ch2_game`, `ch2_end`) (×4)
- Linjer: «i have to go dark now. it hears the phone» / «it knows where i am. noise doesn't change that» / «silence is what it listens for» / «maybe two hours before it gets loud» / «it's getting quiet. that's the bad kind».
- Hvorfor: hun gjemmer seg for et telefonsignal, men spiller piano, og både høyt og stille er trusselen med få minutters mellomrom. Er stillhet farlig, virker det feil å gå mørk.
- Fiks som samler alt til én regel: 
  - `ch2_piano_careful`: «it knows i'm up here. a piano doesn't tell it anything new» / «it's when the place goes quiet that it listens. one buzz from a phone and it knows which door»
  - `ch2_game`: «i've got maybe two hours before the car. entertain me, desk»
  - Da passer «it hears the phone», «it's getting quiet» og «i have to go dark» sammen. Før regelen inn i fakta.md §8.

---

## MIDDELS

**M1. «Tell her to call her mother» kan aldri leveres** (`ch2_grace_man`) (×4). Dana snakker om moren både ved pianoet og i spillet.
*Fiks:* valg i vegghuben: «Grace says to call your mother.» → «with what. this only reaches you» / «…tell her i'm fine. no. don't tell her anything».

**M2. Man reiser over hele byen, står ved siden av katten og kan ikke ta ham med** (`ch2_wall_trip`, `ch2_wall_done`, når `toto_trip` er 0) (×2). Systemlinjen bare fastslår «Toto stays behind in unit 3.»
*Fiks:* før bussen hjem: «He's still yelling. I'm taking him.» (setter toto_trip og fed_toto) / «Leave him with Grace.» Til den som nektet, svarer Dana: «so you did cross town for a cat. i'm not going to say anything». Valget «Not for the cat. For the wall. Fine.» bør dessuten bare vises etter `ch2_toto_no`; det er unødig hardt for den som skrev til Grace.

**M3. Dag 2 tåler ikke at spilleren svarer sent** (hele ch2, ekte tid). Meldingen kommer kl. 14, men mange er på jobb. Svarer man kl. 17, går bussturen fra 17 til ca. 18:35, midt i desktiden 16–20. «Evening desk, four to eight» kommer rundt 20:05, {window} blir ca. 21, og «Eight. I lock up at eight.» / «lock up early tonight» er da passert. Bare `ch2_rule` er sikret mot dette fra før.
*Fiks:* tidsnøytral tekst i `ch2_evening` («Back at the desk. Between a parcel and a lost key…») og i `ch2_sleep_*` («close up as soon as we're done»), eventuelt et timeflagg i motoren. Et kort «Priya's covering the first hour» holder for turen.

**M4. Spionvitsen røper «two truths and a lie»** (`ch2_notebook_joke` → `ch2_game`) (×4). «a spy who dropped out of high school» gjør sannhet 1 kjent på forhånd. `ch2_piano_curious` («i quit when dad died. hands were needed elsewhere») og `ch2_game_wrong` («dad died, the laundromat needed hands») sier også det samme to ganger.
*Fiks:* «a spy with a one-eared cat and a dead fern. the agency has standards». Pianoet: «then i quit. that's a longer story».

**M5. Svar som overser det spilleren sa** (×3)
- `ch2_inside`: «i'm okay. define okay» passer bare til ett av tre valg. *Fiks:* egen første boble. Timer: «hours. okay. up here i'd have sworn it was one. i'm not bleeding, if that's next». Sted: «ask me when i've found a wall that isn't beige».
- `ch1_who` → `ch1_proof`: hun spør «what did they tell you? that i quit?» og hopper over svaret. *Fiks:* «that's one way to put it» / «no. they wouldn't».
- `ch1_plan_2`: «that's not a fan» svarer på noe ingen har sagt, og «teeth first» gjentar spillerens «I can feel it in my teeth.» *Fiks:* «no idea. it comes up through the floor every night at 3:12. teeth first, then ears» / «yeah. teeth first, then ears. every night at 3:12».
- `ch2_11c`: «Why does it matter which unit?» får ikke svar. *Fiks:* «because i think it's 11C. it's always 11C. 'Top residential floor, for response time.'»
- `ch2_drawer`: «I haven't looked. What was in it?» besvares som om boksen er borte. *Fiks:* valget blir «There's no box. What was in it?»

**M6. «What happened to the night staff before you?»** (`ch1_ask`) (×3). Spilleren har bare måttet åpne to tråder. Har man lest Marjorie og Tom, finnes det ingen grunn til å tro at noe skjedde med noen før Dana.
*Fiks:* «Has this happened to anyone else?» Det passer med «open doug's thread».

**M7. Dana bryter sin egen navneregel** (`ch1_noname` «not yours, not anyone's») (×4). Senere skriver hun marjorie, tom, grace og mrs. okonkwo, og unnskylder bare de tre på listen. Innboksen er også full av navn.
*Fiks:* «no new names on this phone. it has mine. it has everyone who ever texted the desk. it doesn't have yours». Det er i tråd med navneregelen.md.

**M8. «mine has said 12 for three weeks»** (`ch1_proof`) mot at heisen går ned til L hver natt 3:12 (`ch1_plan_2`). Da kan den ikke ha vist 12 hele tiden.
*Fiks:* «mine goes back to 12 every time. three weeks now. i need to know if yours does too»

**M9. Kortøyeblikket er uklart** (`ch1_end_card_2`, `ch1b_card`) (×2)
- «then it reached me»: «it» har til nå vært det som jakter på henne, så dette leses som at monsteret tok henne.
- «the doors up here open for me **again**»: de har aldri åpnet seg. Kortet lå under loggboka hele tiden.
- *Fiks:* «doors were open. card was on the floor. i've got it» / «that means the doors up here open for me now». I `ch1b_card`: «i have my card. the doors up here open for me now».

**M10. Ni bobler på rad rett før 3:12** (`ch1_plan_2`) (×3). Fare, kort, kortlesere, monitor og oppgave uten et eneste svar, og kortleserboblen er på over 50 ord.
*Fiks:* bryt etter «i've tried» med «Then what do you need from me?» / «Why would I go near it?» → «you don't. you go near the doors. ten seconds». Kortleserne: «the doors up here have our card readers. on 1974 doors. don't think about it» / «without the card i've got the stairwell and the elevator lobby. that's where the monitor is» / «everything else is locked».

**M11. Slutten på dag 2 drukner i instrukser** (`ch2_sleep_wake`, `ch2_rule`) (×3)
- «before {window}. lock up, go up, lock your door» følges rett etterpå av samme ordre i `ch2_rule`. *Fiks:* «i'll tell you. and after that i'll wake you for people. not for noises».
- «if anyone else texts the desk, you tell me before you answer them», og så går hun mørk. *Fiks:* legg til «even if i'm dark. i'll see it». Sjekk mot natt 2, der Tom skriver.
- «go up», men hvordan? Heisen er faren. *Fiks:* «take the stairs. yes, all eleven. complain tomorrow». Det passer med dag 3, der Marjorie så spilleren i trappen.
- LANTERN-banket er dagens beste slag, men spilleren kan ikke reagere. *Fiks:* valg etter «something knocked back. twice»: «Don't knock again.» → «wasn't planning to» / «What did it sound like?» → «patient».

**M12. «a floor that looks like yours. same carpet, same light»** (`ch2_rule`) mot «wrong decade. ashtrays» og «everything's beige» (×2). Ordlyden kom fra vår egen runde 1 (D9), men den holder ikke i kald lesning.
*Fiks:* «from inside the car it looks like your floor. same carpet, same light. you don't see the ashtrays till you've stepped out».

**M13. Danas forhold til 11C henger ikke sammen** (`ch2_start`, `ch2_perk`, `ch2_notebook_joke`, `ch2_toto`) (×3)
- Dag 2 åpner med at Doug skulle «give the night person the apartment», men hun hadde den selv som «the one real perk». Bare tvangen til å sove der er ny. *Fiks:* kutt den boblen i `ch2_start`, og si i `ch2_sleep_under`: «so doug did it. sleep-in. he was talking about it before i left. cheaper than paying someone to stay awake».
- «i never used it», men notatboken har falt bak kommodeskuffen. *Fiks:* «i kept a box in the closet and some papers in the dresser and that was it».
- Hun ber spilleren ta Toto dit, og sier først etterpå at rommet ligger rett under «it». *Fiks:* i `ch2_sleep_under`: «and yes, i sent my cat there. he'll tell you before the ceiling does».

**M14. Politiveien føles som straff** (`ch1_end_police`, `ch1b_retry`) (×2)
- Spilleren får ikke sagt noe fra «police» til heisen er tilbake. *Fiks:* valg etter «one stood in the car a long time»: «I had to try.» → «i know. i tried them too. they were polite».
- «i'm not going to beg twice» gjentas hver natt etter «Not tonight.» *Fiks:* `retry_seen` max 0, ellers «it's 3:11 up here. you know the rest».
- «they came, didn't they» leses som et spørsmål, selv om hun så dem. *Fiks:* «so they came».

**M15. «Where did you learn?» er allerede besvart** (`ch2_piano_hub`) (×4). Hun har nettopp sagt «mom taught me that one… behind our laundromat».
*Fiks:* «How long did you play?» Det passer til svaret «six years of lessons».

**M16. Hvorfor nå, og hvordan har telefonen strøm?** (`ch1_ask`, `ch1_a_where`) (×2 for batteriet). Spilleren har hatt telefonen i seks kvelder og Dana har vært borte i tre uker. Ingen tekst sier hvorfor hun skriver først i kveld, og jeg fant ingen forklaring på strømmen senere heller.
*Fiks:* i `ch1_a_where`: «battery's said 41 percent the whole time. i've stopped looking at it». Og ett sted: «i've been texting that phone every night. tonight it says delivered». Den siste er en ny sannhet, så eiertråden må godkjenne den mot historie.md.

**M17. Armbåndshuben** (`ch2_wristband_hub`) (×3). «Is that a tattoo on your wrist?» forsvinner hvis de tre andre tas først. «Dana, get out of that room.» er obligatorisk og blir rar etter prat om kallenavn.
*Fiks:* gi huben et utgangsvalg når de tre er spurt. Er noe annet spurt først, blir teksten «You're still in there, aren't you. Move.»

**M18. «those are the three texts you counted»** (`ch2_w_list`) (×2). Spilleren svarte «Four.» *Fiks:* «that's the first three you counted, with names. m. okeke, b. tran, a. ferreira. all nights».

**M19. Forklaringen på Danas to skrivemåter ligger bare på én vei** (`ch1_desk`). «capital letters were for residents» ser bare den som svarer som resepsjonen, men alle kan ha lest de pene arkivmeldingene hennes. fakta.md sier at linjen står i `ch1_proof`; det gjør den ikke. Den forbereder også tegnet på dag 5.
*Fiks:* flytt den til en node alle går gjennom, for eksempel `ch1_ask`: «you can drop the front desk voice. i only did capitals for residents. doug reads those».

---

## LAV

- **L1. `ch2_end`, klokka** (×2). «back to midnight… right now it says about one» et døgn senere er vanskelig å følge. «my clock resets to midnight every time the car comes. then it sits there. now it's moving. it says about one» / «so my next 3:12 should be around {window} your time».
- **L2. `ch2_sleep_late`** (×2). «like it's cable» mot «he won't notice fifteen minutes». «doug checks. he goes through camera 6 the next day like it's cable. fifteen minutes he'll let slide».
- **L3. `ch1_clock` → `ch1_plan`.** {time} regnes ut på nytt i Danas svar, så hun kan gjenta et klokkeslett som er ett minutt feil. Lagre verdien fra valget, eller kutt gjentakelsen.
- **L4. `ch1_a_where`** «same hallways». Uten kort har hun bare sett heislobbyen og trappen. «same elevator lobby, wrong decade».
- **L5. `ch1_a_believe`, kortet.** Loggboka sier rett ut at kortet ligger under den, og Priya har lest boka, men kortet ligger der ennå. En halv setning fra Dana: «priya thought that was a joke too».
- **L6. `ch1_end_card`** «It went past 11 and the number isn't on the panel.» svarer ikke på det hun spør om. «12. It went straight up and it's staying there.»
- **L7. `ch2_evening`, ordlyd.** «wind camera 6 back» og «no you walking over» høres oversatt ut. «…you rewind camera 6 to when the car came… Then the timestamp jumps a quarter of an hour. The doors never open. You never walk over.»
- **L8. `ch2_evening`, valg.** «Say nothing.» har ingen grunn. «Say nothing. She's got enough up there.»
- **L9. `ch2_w_man`** «so somebody sent him» henger løst. «that wasn't doug. doug doesn't do house calls» / «so he sent somebody, or somebody sent him. either way there's something in there worth taking. good for grace».
- **L10. `ch2_w_plan`** «the sticky note says ASHGROVE?? ask marjorie. i did ask her» leses som en ordre til spilleren. «the sticky note's mine. 'ASHGROVE?? ask Marjorie.' i did ask».
- **L11. `ch2_toto_yes` / `ch2_wall_ask`** «tidy away» er britisk, og «the three before me, before i went up» snubler. «everything i dug up on the three before me» / «nobody can make it disappear with a trash bag».
- **L12. `ch2_perk`** «that one's about you» er uklart. «different question. this one's about you. that room they gave you».
- **L13. Gjentakelser** (×2). «thank you. i mean it» kommer både ved kortet og Toto-bildet. Behold kortet; Toto: «okay. thank you. shut up. thank you». «one thing / one practical thing / one more thing» bør bare stå før LANTERN-banket.
- **L14. Kapittelslutt 2.** Undertittelen gjentar banket spilleren leste tre bobler før. For eksempel «You have a note, a rule, and until {window}.»
- **L15. Navn som ligner.** Okeke, Okafor og Okonkwo blandes lett. Okeke står også i bildene og på listen, så bytt bare hvis det er billig.
- **L16. «the lucky devil», SE Powell** (`ch2_game`). To lesere mener dette kan være et ekte sted i Portland. Et raskt søk bekreftet det ikke. Sjekk, eller finn på et navn, før spillet selges.

---

## Ikke rør dette

- `ch1_noname`: «My name's» som kuttes av «don't». En leser syntes det så ut som en feil, en annen satte det øverst. Behold det.
- «and when i didn't call, he hired you» og loggboka som stopper midt i setningen.
- «I q» som skrives og slettes.
- «nobody's here. i keep wanting to write 'everybody's here'».
- «i'm standing in concrete… i'm in a hallway with carpet».
- `ch2_toto_no`: 30 sekunder, «ok», to minutter, «haunted hallway».

**NB for dag 5:** den falske Dana siterer ekte replikker ordrett, og spilleren viser til dem («You can't read a note. You told me.», «You told me never to help anyone into that elevator.»). Endres en replikk her, må ch6 søkes gjennom etter samme ordlyd.

## Til fakta.md

- §4 sier fortsatt at Dana bruker «normal tegnsetting når hun er rolig». Det er overstyrt av stemmeregelen fra 07.11.
- §2 sier «sju timer foran». Teksten sier nå noe annet.
- Plasseringen av «front desk voice» (M19).
- Regelen for lyd og stillhet (H8), når den er valgt.

## Anbefalt rekkefølge

H1, H2, H3 og H5 er små rettelser. H4, H6, H7 og H8 trenger ny tekst og bør skrives samlet, fordi de legger grunnlaget for dag 3. Neste runde bør lese hele natt 1 og dag 2 på nytt, ikke bare de endrede linjene.
