# Týdenní workout plán – v9.0

Projekt osobního deníku tréninku — 28. 12. 2026. Spuštění: otevřít index.html v prohlížeči. Bez knihoven, serveru a účtu. MIT licence. HTML obsahuje CSS a JavaScript.

## Změny v9.0

- Předvídatelný dvousloupcový přehled chybějících skupin s jednotnou šířkou názvů, na mobilu jeden sloupec.
- Pull-up cíl je pouze pro specifické silové cviky (shyby, podhmat, asistované, negativní a scapular pull-ups), nikoli lezení ani obecné cviky zad. Lezení nadále přispívá do svalové mapy.
- Váha u pull-ups, assisted pull-ups a chin-ups: záporná = odhad asistence, 0 = bez asistence, kladná = přidaná váha. Rekord je nejvyšší číselná hodnota, tedy např. −5 kg je lepší než −15 kg. Běžné shyby a asistované shyby s nekladnou váhou sdílejí rekord; podhmat je samostatný. Při použití gumy jde o odhad, ne přesnou konstantní sílu.
- Lezení: třetí výsledek „Dolezeno s odsednutím / přerušením“. Rekordy dle stupnic odděleně pro čisté přelezy a dolezení s odsednutím, pokusy stále vyloučeny.
- Doplněny wall walks, handstand weight shifts u stěny, kettlebell hip flexor raises; handstand kick-ups již existovaly. Cviky A–Z, s nejvýše pěti nejčastěji uloženými přednastavenými cviky nahoře; bez duplikace a podle celého deníku.
- Svalové odhady lezení: profil a úchopy kombinují základní šablonu s hlavními či doplňkovými svaly (maximum úrovně, nikoli součet za každý zvolený checkbox); podrobnosti může uživatelka ručně upravit.
- Testy `node test-logic.cjs` prošly včetně nových funkcí. Vizuální ověření v Chromium nebylo možné, protože binárka v prostředí chybí.

## Změny v8.0

- Nový název aplikace „Týdenní workout plán“. Původní klíč místního úložiště i formát dat zůstávají kvůli kompatibilitě.
- Badminton a plavání jsou v ostatních aktivitách. Týdenní cíl stojek započítává pouze samostatná cvičení stojek, nikoli jógu; svalové zapojení jógy zůstává.
- Historie jednotlivého svalu se přesunula do záložky Historie.
- Všech 68 sledovaných svalových položek je zastoupeno ve 25 schematických oblastech mapy. Přidána oblast drobných svalů ruky, trapéz rozdělen do tří oblastí. Detail mapy nyní zobrazuje jednotlivé svaly dané oblasti a jejich body. Nejde o kompletní anatomický atlas.
- Regresní testy: `node test-logic.cjs`. Ověřeno pokrytí všech svalových položek, samostatnost cíle stojek, nabídka sportů a přesun historie. Vizuální ověření celé aplikace v reálném prohlížeči zbývá.

## Změny v7.0 — návrat k v5 a výběr funkcí podle uživatelky

- V7 vzniká z čisté verze v5. Na základě zpětné vazby nebyly z v6 převzaty oblíbené, workout šablony, samostatné rozlišení mobility/flexibility ani univerzální grafy progresu. Badminton a plavání zůstaly, protože byly dříve vyžádané samostatně. Zachován stávající datový formát v2 i místní úložiště; starší záznamy bez obtížnosti zůstávají platné. Případná uložená nastavení z v6 se zachovají v záloze, přestože jejich ovládání nové UI nenabízí.
- Přehled chybějících skupin je bez duplicitního řádku, tučný název skupiny a příklady cviků vedle něj. Zachována jemná růžovo-stříbrná holografická estetika, kalendář s kategoriemi v historii, animace při nově splněném týdenním cíli.
- Svaly: poslední zaznamenané zatížení každé skupiny (k vybranému týdnu, nejvýše k dnešku), historie konkrétního jednotlivého svalu po osmi týdnech a poslední podrobný záznam. Čas od záznamu nepotvrzuje fyziologickou regeneraci.
- Výchozí režim je orientační objemový index. Základ 2 body (hlavní) nebo 1 (doplňkové) za záznam se násobí 1–4 podle hrubé úrovně sérií, celkových opakování, celkové výdrže, délky aktivity a korekce o stupeň podle subjektivní intenzity. Lze přepnout na původní četnost. Váha je zvlášť, protože různé cviky a sporty nemají přímo srovnatelnou zátěž. Je to transparentní heuristika, nikoliv klinicky validované skóre. Body na mapě odpovídají součtu rozpisu konkrétních aktivit.
- Lezení: cesta (výchozí UIAA, volitelně French) nebo boulder (výchozí Fontainebleau/French boulder, volitelně V-scale). Nejvyšší obtížnost za záznam je nepovinná; výsledek má konzervativní výchozí hodnotu pokus, uživatel potvrdí skutečný úspěšný přelez bez pádu či odsednutí. Stupnice mají oddělené uspořádané seznamy, slouží pouze k porovnání v rámci příslušné stupnice. Nepřevádíme stupnice, protože převody jsou přibližné. Podklad: [UIAA, The Scales of Difficulty in Climbing](https://www.theuiaa.org/documents/sport/THE-SCALES-OF-DIFFICULTYINCLIMBING_p1b.pdf). Zapsané obtížnosti se zobrazí v historii a rekordy zahrnují jen potvrzené přelezy. Staré záznamy bez známky se nijak nedopočítávají.
- Progres: pouze osobní rekordy — nejvyšší zapsaná kladná váha v kg u jednotlivého cviku (nejde o odhad 1RM), nejvyšší potvrzený přelez v každé stupnici zvlášť, nejdelší výdrž ve volné stojce nebo u stěny. Přehled bere všechny záznamy do konce vybraného týdne, nikoli ostatní aktivity ani obecný počet minut. Záznam volné stojky a stojky u stěny zůstává oddělený.
- Test: `node test-logic.cjs`. Prošly předchozí regresní testy a nové testy výchozích stupnic, odlišení úspěšného přelezu od pokusu, pořadí V10 > V9, úpravy obtížnosti, maximální váhy, výdrže a orientačních bodů, historie svalů a kalendáře. Vizuální ověření celé aplikace v reálném prohlížeči stále zbývá.

## Změny v5.0 — původ bodů na mapě svalů

- Uživatelka chtěla v detailu vybrané části těla vidět, z jakých konkrétních cviků a aktivit se její zapojení započítalo. Detail mapy nyní zobrazuje kompaktní seznam uložených názvů aktivit, počet hlavních a doplňkových záznamů a jejich příspěvek v bodech. Opakované stejnojmenné aktivity se seskupují a řadí podle příspěvku. Používají se pouze data z aktuálního týdne a přesně stejná logika bodování jako mapa (maximálně 2 body za jeden záznam v oblasti).
- Testy ověřují součet bodů položek, seskupení opakování, vyloučení nesouvisejícího cviku a aktualizaci při přepnutí týdne.

## Změny v4.0 — druhé kolo uživatelského testování

- Uživatelka popsala přetrvávající málo výrazný feedback po uložení a přiložila snímek nepřehledně rozložených lezeckých checkboxů. Nové potvrzení má vysoký kontrast (bílý text na tmavě růžovém pozadí), zobrazí se jako toast vpravo dole a po 3 sekundách zmizí. Chyby zůstávají viditelné do další operace.
- Výběr týdne je nyní nad záložkami a viditelný i při zápisu aktivity. Šipky, dnešní týden i kalendář používají stejný stav. Datum zapisovaného workoutu je omezené na vybraný týden; pokud byl rozpracován editovaný záznam, při změně týdne se načte nový formulář až po potvrzení.
- Záložka Svaly má nad podrobným přehledem vlastní vektorovou anatomickou mapu zepředu i zezadu. 22 anatomických oblastí má interaktivní informace, klávesnicové ovládání a stupnici růžové od nejsvětlejšího zapojení po nejvyšší skóre týdne. Každý záznam přispívá do oblasti maximálně 2 body (hlavní) nebo 1 bod (doplňkové); nula je šedá. Hluboké svaly jsou schematicky zobrazené podle polohy, nejde o anatomický atlas či měření skutečné zátěže. Oproti verzi v3 zůstává řazení detailních svalů podle zaznamenané četnosti beze změny.
- CSS chyba checkboxů: pravidlo `.field input` původně nastavovalo šířku 100 % také checkboxům a odsouvalo je od popisků. Nově každý checkbox má pevnou šířku 15 px, je součástí jednoho horizontálně zarovnaného štítku a štítky se při nedostatku prostoru zalamují jako celek.
- Testy rozšířeny o sdílený týden a validní rozsah data, změnu týdne kalendářem, body mapy, barvy a kliknutí oblasti a zánik potvrzení po 3 s. Statická kresba mapy byla vizuálně zkontrolována rasterizací SVG. Celé UI v reálném prohlížeči stále nebylo možné ověřit v tomto prostředí.
- Zachován datový formát v2 a kompatibilita záloh.

## Změny v3.0 – zpětná vazba z uživatelského testování

- Tester našel nepřehledný jednostránkový layout. Odstraněn banner „Make it sparkle“; nová navigace má pět záložek: Přehled, Zapsat, Svaly, Cíle, Historie. Na mobilu se zobrazuje jen právě vybraná sekce. Záložky podporují klávesnici.
- Cíle už nemají ruční zaškrtávací volbu u workoutu. Aplikace nakonfigurované cíle vyhodnocuje zpětně ze šablony konkrétního cviku a skutečně uloženého orientačního mapování svalů. Přímý cvik (např. pull-up) je označen jako přímý; související aktivita (např. bouldering) jako podpůrná. Rocket a Jivamukti mohou podpořit stojku, ale neprokazují její provedení. Jeden den přispěje nejvýše jednou do každého cíle, přímé procvičení má přednost před podpůrným. Vlastní cíl získává přímý zásah shodou názvu a podpůrný zásah hlavním zapojením prioritního svalu. U hip flexorů izolované předkopávání není automaticky považováno za posilování flexe kyčle. Po úpravě aktivity nebo cíle se vše přepočítá. Cíle nejsou ověřením dosažení dovednosti.
- Svaly lze zobrazovat buď ve skupinách, nebo jako globálně seřazený seznam. Pořadí vychází z bodového indexu četnosti: hlavní zapojení = 2, doplňkové = 1 za každý záznam. U skupin se započítává nejvyšší úroveň v rámci jednoho záznamu, aby větší skupiny neměly automaticky vyšší skóre. Body nejsou čas, váha, objem ani skutečná svalová zátěž. Svaly bez záznamu jsou na konci.
- Datový formát v2 je zachován z důvodu kompatibility s historií a zálohami. Dřívější ruční vazby cílů se už nepoužívají, vše se automaticky přepočítá.
- Test `node test-logic.cjs` rozšířen o navigaci mezi záložkami, oba režimy svalového přehledu, přímé/podpůrné cíle, denní deduplikaci, ignorování starých manuálních potvrzení a řazení skóre. Kontrola HTML: žádné duplicitní identifikátory ani neplatné vazby hlavních ovládacích prvků. Vizuální prohlížeč pro automatizovaný test není v prostředí dostupný.

## Změny na základě druhého uživatelského promptu
- Evidovat každý konkrétní posilovací cvik zvlášť. Vyhledávatelná databáze více než 60 cviků (anglické názvy), uživatelský cvik, série, opakování, volitelná váha a výdrž. Volitelná doba se prostě sčítá; pokud ji nevyplníš, minuty se nepřičtou.
- 13 skupin a více než 60 svalů či funkčních částí, rozbalovací detail se stavem hlavní / doplňkové / bez záznamu. Stav skupiny = nejvyšší zaznamenaný stav uvnitř skupiny. Nejde o anatomický atlas všech svalů těla ani o měření účinnosti, intenzita nenásobí svalový stav.
- Výchozí cíle stojka, pull-up a hip flexors; upravitelné a odstranitelné. Uživatel nastaví vlastní počet dnů v týdnu a prioritní svaly, může přidat vlastní cíl. Výchozí 1 den je pouze editovatelná hodnota formuláře. Ve v2 cíl postupoval podle počtu různých dnů s explicitně označeným záznamem daného cíle, nikoli podle počtu cviků za den; v3 je tato vazba automatická. Neznamená dosažení schopnosti. Doporučené prioritní svaly a nezaznamenané skupiny jsou zvýrazněné.
- Rocket yoga (obecně, I–III) a Jivamukti Spiritual Warrior. Jóga má přednastavených 60 minut; u každé lekce lze upravit. Odlišit přímé procvičení od podpůrného zapojení v lekci.
- Lezení: slab/plotna, kolmá, převis, strop, koordinace; slopers, crimps, pinches, pockets, jugs, underclings, sidepulls. Výběr více možností aktualizuje odhad svalů. Po výběru profilu/úchopů dolaď ručně ve formuláři.
- Záloha obsahuje záznamy i cíle. Nová aplikace umí načíst JSON v1 a původní záznamy z localStorage na stejné cestě/originu. U v1 se zachová původní skupinové shrnutí a nedopočítávají se neznámé detaily; u staré skupiny nohy nelze rozlišit jednotlivé nové skupiny. Při přesunu do jiného souboru/prohlížeče použij export v1 a import v2. Nejdříve zálohuj.

## Workflow
1. První verze deníku (skupiny, šablony, historie a export).
2. Zpětná vazba: „chci aby workout jsem tam zadavala typu cviku po jednom např. pull ups, biceps curls ... rozpad na vsechny zadove svaly ... cile: stojky, pull up a posilit hip flexors ... rocket joga a jivamutki spiritualni bojovnik ... delku jogy na 60 minut ... u lezeni ... slap, crimps“.
3. Rozšíření modelu dat a šablon, UI cílů, detailních skupin, vstupu cviků i lezeckých podtypů. Zachován růžový Y2K vizuál.
4. Testování Node.js se simulovaným DOM: `node test-logic.cjs`. Test zahrnuje anatomický model, uložení cviku, cíle (deduplikace dnů), obě jógy, úchopy, vlastní cíl, navigaci týdne, editaci a konverzi v1. Vizuální a interakční ověření v reálném prohlížeči zatím nezrealizované kvůli nedostupnému Chromium v pracovním prostředí.

## Podklady a hranice validity
Šablony jsou autorský orientační model, nikoli klinicky validovaná databáze. Aktivace závisí na provedení, rozsahu, konkrétní lekci a těle; bez měření nelze garantovat 100% správnost. Hlavní/doplňkové označení může uživatel přepsat.
- Beazley et al. (2017), Trunk and hip muscle activation during yoga poses: https://pubmed.ncbi.nlm.nih.gov/29122250/
- Youdas et al. (2010), Surface electromyographic activation patterns and elbow joint motion during a pull-up, chin-up, or rotational exercise: https://pubmed.ncbi.nlm.nih.gov/21068680/
- Jivamukti Yoga, Spiritual Warrior class: https://jivamuktiyoga.com/sw/ (hodinová lekce a různé typy ásan)
- Rocket Yoga, Human Kinetics: https://us.humankinetics.com/products/rocket-yoga (odlišné série a jejich zaměření)
- Kenhub, Hip and thigh muscles: https://www.kenhub.com/en/library/anatomy/hip-and-thigh-muscles

MIT — viz LICENSE. Jméno nositele copyrightu může autorka upravit podle školního autorství.
