/**
 * ==============================================================================
 * SPOŠLearning / OpenPurple – Konfigurace a databáze otázek kvízu
 * ==============================================================================
 * Tento soubor je navržen tak, aby byl maximálně snadno a intuitivně editovatelný.
 * Nemusíš sahat do JavaScriptového kódu – stačí zde upravit otázky nebo přidat nové.
 *
 * ------------------------------------------------------------------------------
 * JAK PŘIDAT ČI UPRAVIT OTÁZKU:
 * ------------------------------------------------------------------------------
 * 1. `id`:          Unikátní číslo nebo řetězec (1, 2, 3...)
 * 2. `category`:    Štítek/kategorie (např. "Deepfake", "Deepfake – Obrázek")
 * 3. `question`:    Text otázky
 * 4. `media`:       Pole médií: `[]`, nebo 1 médium `[ {...} ]`, nebo 2 média `[ {...}, {...} ]`
 * 5. `options`:     Pole možností [ "Možnost A", "Možnost B", ... ]
 * 6. `correct`:     Index správné odpovědi (0 = A, 1 = B, 2 = C, 3 = D) NEBO písmeno ("A", "B"...)
 * 7. `explanation`: Vysvětlení, které se zobrazí po zodpovězení (volitelné)
 * ==============================================================================
 */

window.QUIZ_CONFIG = {
    // Název a podnadpis kvízu (zobrazí se nahoře a na výsledkové obrazovce)
    title: "Deepfake Quiz",
    subtitle: "Interaktivní znalostní test",
    badge: "OpenPurple",

    // Chování kvízu
    shuffleQuestions: true,       // Zamíchat otázky náhodně při každém spuštění
    shuffleOptions: true,         // Zamíchat možnosti (A, B, C) náhodně
    instantFeedback: true,        // Zobrazit ihned správnou/špatnou odpověď + vysvětlení
    showExplanation: true,        // Povolit zobrazení vysvětlení
    allowReview: true,            // Na konci umožnit projít přehled všech odpovědí
    allowRestart: true,           // Umožnit restartovat kvíz po dokončení
    passingScorePercentage: 85,   // Hranice úspěšnosti v procentech pro splnění testu
};

window.QUIZ_QUESTIONS = [
    // =========================================================================
    // 1.–15.: TEXTOVÉ OTÁZKY (PODLE PREZENTACE)
    // =========================================================================
    {
        id: 1,
        category: "Deepfake – Základy",
        question: "Z jakých dvou anglických slov vznikl název „deepfake“?",
        media: [],
        options: [
            "Deep Learning (hluboké učení AI) + Fake (podvrh).",
            "Deep Web (skrytý internet) + Fake (falešný profil).",
            "Deep Video (prostorové video) + Face (obličej).",
            "Deep Photo (hloubková fotka) + Filter (úprava barev)."
        ],
        correct: 0,
        explanation: "Název vznikl spojením pojmů Deep Learning (hluboké učení umělé inteligence) a Fake (podvrh)."
    },
    {
        id: 2,
        category: "Deepfake – Základy",
        question: "Co přesně označuje pojem „deepfake“?",
        media: [],
        options: [
            "Počítačový virus, který tajně smaže fotky a videa z telefonu.",
            "Falešné video, fotka nebo zvuk vytvořené pomocí AI tak, že vypadají reálně.",
            "Speciální filtr na sociálních sítích, který jen upravuje barvy a světlo.",
            "Starší typ digitální kamery, která natáčí pouze v nízkém rozlišení."
        ],
        correct: 1,
        explanation: "Deepfake využívá umělou inteligenci k tomu, aby nahradila obličej, hlas nebo vytvořila úplně nový obsah tak realisticky, že vypadá jako pravý záznam."
    },
    {
        id: 3,
        category: "Jak to funguje",
        question: "Jak se učí starší typ AI pro deepfaky (přirovnání k padělateli a detektivovi)?",
        media: [],
        options: [
            "Jedna AI tvoří podvrhy (padělatel) a druhá se je snaží odhalit (detektiv) – tím se obě navzájem zlepšují.",
            "Programátor ručně nakreslí každý pixel obličeje a AI ho jen zkopíruje.",
            "AI stáhne hotové video z YouTube a pouze na něm zpomalí přehrávání.",
            "Počítač náhodně hádá barvy bez jakékoliv kontroly výsledku."
        ],
        correct: 0,
        explanation: "Padělatel se učí z chyb, které mu detektiv vytkne, až nakonec vytvoří výsledek k nerozeznání od reality."
    },
    {
        id: 4,
        category: "Jak to funguje",
        question: "Jak moderní AI vytváří realistickou fotografii úplně z nuly?",
        media: [],
        options: [
            "Začíná v náhodném šumu (jako zrnění v televizi) a postupně ho čistí do ostrého obrazu.",
            "Skládá fotku pouze z malých čtverečků vyřezaných z cizích občanských průkazů.",
            "Používá pouze černobílou skicu, kterou ručně vybarví uživatel.",
            "Připojí se ke kameře nejbližšího telefonu a fotku tajně pořídí."
        ],
        correct: 0,
        explanation: "Moderní generátory začínají u náhodného šumu a v mnoha krocích z něj ‚vyčistí‘ požadovaný obraz – proto jsou dnešní fotky mnohem ostřejší než před pár lety."
    },
    {
        id: 5,
        category: "Jak to funguje",
        question: "Jak dlouhý záznam tvého hlasu dnes moderní AI stačí k tomu, aby ho dokázala napodobit?",
        media: [],
        options: [
            "Minimálně 10 hodin čistého čtení v nahrávacím studiu.",
            "Pouhých 5 až 15 sekund (např. z hlasovky nebo krátkého videa).",
            "Alespoň 100 různých telefonních hovorů nahraných za celý rok.",
            "AI neumí napodobit lidský hlas, dokáže jen generovat robotický pípavý tón."
        ],
        correct: 1,
        explanation: "Dnes stačí jen pár sekund nahrávky z TikToku, Instagramu nebo hlasové zprávy a AI si zapamatuje barvu hlasu i intonaci."
    },
    {
        id: 6,
        category: "Využití v praxi",
        question: "Kde se technologie deepfake používá užitečným a pozitivním způsobem?",
        media: [],
        options: [
            "Pouze při tvorbě počítačových virů a spamu.",
            "Ve filmech (omlazení herců, dabing s pohybem rtů) nebo v medicíně pro vrácení hlasu pacientům.",
            "Slouží výhradně k obcházení školních docházkových systémů.",
            "Technologie deepfake nemá žádné pozitivní využití, je vždy nelegální."
        ],
        correct: 1,
        explanation: "Deepfake se běžně používá ve filmovém průmyslu pro omlazování herců či přesný dabing, a v medicíně pomáhá lidem, kteří po nemoci přišli o hlas."
    },
    {
        id: 7,
        category: "Hrozby a podvody",
        question: "Co bys měl/a udělat jako první, když ti zavolá „máma“ z neznámého čísla, zní trochu divně a naléhavě chce, abys někam poslal/a peníze?",
        media: [],
        options: [
            "Hned peníze poslat na zadaný účet, aby se mámě nic špatného nestalo.",
            "Zavěsit a zavolat mámě zpátky na její skutečné číslo pro ověření.",
            "Poslat jí do zprávy fotku své platební karty, ať si peníze strhne sama.",
            "Nahrát si hovor a hned ho sdílet na Instagramu, aby si toho ostatní všimli."
        ],
        correct: 1,
        explanation: "Nejlepší obrana proti hlasovému podvodu je ověření přes jiný kanál – zavolat na známé číslo nebo se zeptat na rodinné heslo."
    },
    {
        id: 8,
        category: "Hrozby a podvody",
        question: "Na TikToku vidíš video, kde slavný youtuber propaguje zázračný krém nebo snadný výdělek, ale jeho rty se pohybují trochu jinak, než zní jeho hlas. O co pravděpodobně jde?",
        media: [],
        options: [
            "Youtuber použil nekvalitní mikrofon, který opožďuje zvuk za obrazem.",
            "Jde o deepfake s upraveným pohybem rtů a naklonovaným hlasem.",
            "Video se jen špatně načetlo kvůli pomalému připojení k internetu.",
            "Youtuber video předaboval sám, ale zapomněl sladit zvukovou stopu."
        ],
        correct: 1,
        explanation: "Podvodníci často vezmou skutečné video známého člověka, naklonují jeho hlas a pomocí AI upraví pohyb rtů, aby to vypadalo jako jeho doporučení."
    },
    {
        id: 9,
        category: "Etika a zákon",
        question: "Je vytváření a šíření deepfake videí bez souhlasu člověka, která ho zesměšňují nebo poškozují, v pořádku?",
        media: [],
        options: [
            "Ano, pokud je to myšleno čistě jako sranda a nikdo to nemyslí vážně.",
            "Ano, pokud se to pošle jen do uzavřené třídní skupiny na WhatsAppu.",
            "Ne, může jít o kyberšikanu a v některých případech i o trestný čin.",
            "Ano, na internetu platí úplná svoboda slova bez jakýchkoliv pravidel."
        ],
        correct: 2,
        explanation: "Vytvářet urážlivé, lživé nebo intimní deepfaky bez souhlasu oběti je vážné narušení soukromí, kyberšikana a často i protizákonné jednání."
    },
    {
        id: 10,
        category: "Etika a zákon",
        question: "Co bys měl/a udělat, když zjistíš, že někdo vytvořil a šíří urážlivý deepfake tvého spolužáka?",
        media: [],
        options: [
            "Přeposlat video dalším lidem ze školy, aby věděli, co se právě děje.",
            "Nešířit to dál, nahlásit obsah a říct o tom dospělému (učiteli, rodičům).",
            "Dělat, že jsi nic neviděl/a, a pro jistotu si hned smazat celou aplikaci.",
            "Napsat pod video výsměšný komentář, aby si autor uvědomil, že je to trapné."
        ],
        correct: 1,
        explanation: "Klíčové je zastavit šíření, uložit důkaz/nahlásit příspěvek a pomoct oběti tím, že se to řeší s dospělými nebo policií."
    },
    {
        id: 11,
        category: "Ochrana soukromí",
        question: "Jak můžeš snížit riziko, že někdo vytvoří deepfake právě z tebe?",
        media: [],
        options: [
            "Nikdy nepoužívat mobilní telefon a zrušit si všechny účty na internetu.",
            "Mít soukromé profily a nedávat veřejně hromadu svých fotek a hlasovek.",
            "Pravidelně si měnit barvu vlasů a fotit se vždy jen ze strany nebo zezadu.",
            "Používat na sítích jen přezdívku, ale dál dávat veřejné fotky obličeje."
        ],
        correct: 1,
        explanation: "Čím méně veřejně dostupných fotek, videí a hlasových nahrávek o sobě na internetu máš, tím těžší je z nich vytvořit tvůj deepfake."
    },
    {
        id: 12,
        category: "Jak poznat deepfake",
        question: "Jaký detail ve zvuku ti může napovědět, že nahrávku namluvila AI?",
        media: [],
        options: [
            "Chybějící nádechy mezi větami, příliš ploché emoce nebo divná výslovnost českých slov.",
            "Nahrávka je uložená ve formátu MP3 a má délku přesně 30 sekund.",
            "Člověk na nahrávce mluví příliš potichu nebo má hlubší hlas.",
            "Na pozadí nahrávky je slyšet tichý šum větráku nebo ulice."
        ],
        correct: 0,
        explanation: "AI hlasy občas zapomínají přirozeně dýchat mezi dlouhými větami, znějí příliš klidně v dramatických situacích nebo se zadrhávají u českých jmen."
    },
    {
        id: 13,
        category: "Jak poznat deepfake",
        question: "Která emoce nejčastěji brání lidem poznat deepfake na sociálních sítích?",
        media: [],
        options: [
            "Nuda, kvůli které lidé jen bezmyšlenkovitě scrollují a nic nečtou.",
            "Silný šok, vztek nebo strach, kvůli kterému video hned sdílí bez přemýšlení.",
            "Ospalost a únava večer před spaním, kdy už mozek pomaleji přemýšlí.",
            "Radost a nadšení z toho, že vidí svého oblíbeného influencera v novém videu."
        ],
        correct: 1,
        explanation: "Tvůrci podvodných deepfaků schválně míří na silné emoce. Když se člověk naštve nebo vyděsí, přestane přemýšlet kriticky a neověří si fakta."
    },
    {
        id: 14,
        category: "Jak poznat deepfake",
        question: "Co platí o automatických „detektorech AI“ a digitálních vodoznacích na internetu?",
        media: [],
        options: [
            "Jsou stoprocentně přesné a spolehlivě odhalí každý deepfake na světě.",
            "Pomáhají, ale nedá se na ně spolehnout na 100 % – generátory jsou často o krok napřed.",
            "Fungují pouze na počítačích Apple, na Androidu ani Windows neexistují.",
            "Každá fotka z mobilu má automaticky viditelný nápis ‚REÁLNÉ‘ v rohu."
        ],
        correct: 1,
        explanation: "Detekční nástroje ani neviditelné vodoznaky nejsou neomylné – podvodník může vodoznak odstranit nebo použít jiný generátor. Nejlepší obranou zůstává vlastní kritické myšlení."
    },
    {
        id: 15,
        category: "Budoucnost a důvěra",
        question: "Co je podle odborníků největší dlouhodobé riziko deepfaků pro společnost?",
        media: [],
        options: [
            "Že lidem dojde místo v paměti telefonu kvůli stahování videí.",
            "Že přestaneme věřit i pravdě – kdokoliv chycený při činu může říct ‚to udělala AI‘.",
            "Že herci nebudou mít vůbec co hrát a všechna kina zavřou.",
            "Že se zpomalí rychlost internetu po celém světě."
        ],
        correct: 1,
        explanation: "Když lidé ví, že lze zfalšovat téměř cokoliv, klesá důvěra úplně ve všechno. Kdokoliv pak může skutečný důkaz snadno označit za deepfake."
    },

    // =========================================================================
    // 16.–27.: OBRÁZKOVÉ OTÁZKY (12x)
    // =========================================================================
    {
        id: 16,
        category: "Deepfake – Obrázek",
        question: "Je tento obrázek reálný, nebo je to deepfake?",
        media: [
            {
                type: "image",
                src: "media/trump-1.jpg",
                alt: "Donald Trump v parku",
                caption: "Donald Trump v parku"
            }
        ],
        options: [
            "Je reálný",
            "Je to deepfake"
        ],
        correct: 1,
        explanation: "Poznáme to podle nepřirozené textury kůže, příliš ‚dokonalé‘ trávy a umělých světelných paprsků."
    },
    {
        id: 17,
        category: "Deepfake – Obrázek",
        question: "Podívej se pozorně na tuto fotku z kavárny. Který typický znak prozrazuje, že ji vygenerovala umělá inteligence?",
        media: [
            {
                type: "image",
                src: "media/q-cafe-ai.jpg",
                alt: "Muž v kavárně s kelímkem kávy",
                caption: "Fotka z kavárny"
            }
        ],
        options: [
            "Nápisy na tabuli s menu v pozadí jsou nesmyslná hatmatilka.",
            "Muž má na sobě pletený svetr a na stole před ním leží otevřený sešit.",
            "Světla na stropě jsou rozmazaná a za mužem sedí další lidé.",
            "Kelímek má bílé víčko a fotka je vyfocena z mírného nadhledu."
        ],
        correct: 0,
        explanation: "AI generátory mívají problém s drobným textem v pozadí, který se mění v nečitelné a nesmyslné znaky."
    },
    {
        id: 18,
        category: "Deepfake – Obrázek",
        question: "Toto je snímek z rozhovoru. Podle čeho můžeš mít podezření, že jde o deepfake (výměnu obličeje / face-swap)?",
        media: [
            {
                type: "image",
                src: "media/q-faceswap-ai.jpg",
                alt: "Snímek muže v televizním rozhovoru",
                caption: "Snímek z rozhovoru"
            }
        ],
        options: [
            "Odstín a textura pleti na obličeji nesedí ke krku a uchu, navíc je vidět měkký přechod podél čelisti.",
            "Muž mluví do studiového mikrofonu a má na sobě sako s kravatou.",
            "Pozadí studia je rozmazané a má modré podsvícení.",
            "Muž má šedivé vlasy a nosí brýle bez obrouček."
        ],
        correct: 0,
        explanation: "Při výměně obličeje (face-swap) AI často nedokáže přesně sladit barvu, světlo a texturu kůže mezi vloženým obličejem a původním krkem či uchem."
    },
    {
        id: 19,
        category: "Deepfake – Porovnání",
        question: "Porovnej oba obrázky. Který z nich obsahuje jasné vizuální chyby AI a podle čeho to poznáš?",
        media: [
            {
                type: "image",
                src: "media/q-compare-a.jpg",
                alt: "Student s notebookem ve třídě",
                caption: "Obrázek 1"
            },
            {
                type: "image",
                src: "media/q-compare-b.jpg",
                alt: "Student u stolu s notebookem",
                caption: "Obrázek 2"
            }
        ],
        options: [
            "Obrázek 2 – má nepřirozeně voskovou pleť, zdeformovanou ruku u touchpadu a pokřivené klávesy.",
            "Obrázek 1 – student sedí u dřevěné lavice a píše na stříbrném notebooku.",
            "Oba obrázky mají stejné chyby na klávesnici a nepřirozené osvětlení.",
            "Obrázek 1 – denní světlo z okna je příliš přirozené a na pozadí není žádný text."
        ],
        correct: 0,
        explanation: "Na Obrázku 2 je vidět typický ‚plastový‘ lesk kůže, nepřirozené obrysové světlo, zvláštně zkroucené prsty u touchpadu a rozbité znaky na klávesnici i hrnku."
    },
    {
        id: 20,
        category: "Deepfake – Střední",
        question: "Je tato fotografie reálná, nebo ji vytvořila umělá inteligence (deepfake/AI)?",
        media: [
            {
                type: "image",
                src: "media/q-df-selfie.jpg",
                alt: "Selfie mladé ženy na ulici",
                caption: "Selfie z ulice"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 1,
        explanation: "Na první pohled působí velmi realisticky (přirozená pleť i vlasy), ale prozrazují ji detaily: každá náušnice je úplně jiná a nápis na vývěsním štítu obchodu vpravo je rozbitý a nečitelný."
    },
    {
        id: 21,
        category: "Deepfake – Těžká",
        question: "Těžší úroveň: Podívej se opravdu pozorně. Je tato fotka z večerního festivalu reálná, nebo ji vygenerovala AI?",
        media: [
            {
                type: "image",
                src: "media/q-df-concert.jpg",
                alt: "Dav lidí na večerním koncertě s telefonem",
                caption: "Fotka z festivalu"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 1,
        explanation: "Těžký chyták – zrnění i světla vypadají jako z mobilu. Když se ale zaměříš na detaily, text na plachtě pódia se rozplývá do nečitelných vlnovek a prsty ruky držící telefon mají nepřirozený tvar."
    },
    {
        id: 22,
        category: "Deepfake – Těžká",
        question: "Těžká úroveň: Která z těchto dvou fotografií je vytvořena pomocí AI (deepfake)?",
        media: [
            {
                type: "image",
                src: "media/q-bench-clean.jpg",
                alt: "Muž na lavičce v parku – varianta 1",
                caption: "Obrázek 1"
            },
            {
                type: "image",
                src: "media/q-bench-flaw.jpg",
                alt: "Muž na lavičce v parku – varianta 2",
                caption: "Obrázek 2"
            }
        ],
        options: [
            "Obrázek 1",
            "Obrázek 2"
        ],
        correct: 1,
        explanation: "Obě fotky mají velmi přirozenou pleť i světlo. Obrázek 2 ale prozrazuje nelogická konstrukce lavičky za mužem – na levé straně jsou prkna opěradla vodorovně, kdežto vpravo se najednou mění na svislá."
    },
    {
        id: 23,
        category: "Deepfake – Reálná fotka",
        question: "Je tato fotografie Baracka Obamy a basketbalisty Stephena Curryho v Oválné pracovně reálná, nebo jde o deepfake?",
        media: [
            {
                type: "image",
                src: "media/q-real-obama-curry.jpg",
                alt: "Barack Obama a Stephen Curry v Oválné pracovně",
                caption: "Barack Obama a Stephen Curry"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 0,
        explanation: "Tato fotografie je skutečná – pořídil ji oficiální fotograf Bílého domu ještě před érou moderních AI generátorů. Všechny detaily (prsty, hodinky, vlajky i hvězdy na koberci) jsou zcela konzistentní."
    },
    {
        id: 24,
        category: "Deepfake – Reálná fotka",
        question: "Je tato momentka Baracka Obamy a Joea Bidena z Bílého domu reálná, nebo ji vytvořila AI?",
        media: [
            {
                type: "image",
                src: "media/q-real-obama-biden.jpg",
                alt: "Barack Obama a Joe Biden v Bílém domě",
                caption: "Momentka z Bílého domu"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 0,
        explanation: "Fotografie je pravá (oficiální snímek z roku 2015). Všimni si přirozených prstů, konzistentních pruhů na košili i čitelného nápisu na koberci."
    },
    {
        id: 25,
        category: "Deepfake – Těžká (Reálná)",
        question: "Těžší úroveň: Podívej se na ruce a nápisy v davu. Je tato fotka z hudebního festivalu reálná, nebo ji vytvořila AI?",
        media: [
            {
                type: "image",
                src: "media/q-real-festival.jpg",
                alt: "Dav lidí na hudebním festivalu",
                caption: "Fotka z festivalu"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 0,
        explanation: "I když je na fotce spousta zdvižených rukou, jde o skutečný snímek z festivalu v roce 2018. Při přiblížení mají ruce přirozenou anatomii a text na oranžovém ručníku vlevo dole je ostrý a smysluplný."
    },
    {
        id: 26,
        category: "Deepfake – Těžká (Reálná)",
        question: "Těžší úroveň: Podívej se na všechny nápisy, značky a lidi. Je tato fotka z Londýna reálná, nebo ji vytvořila AI?",
        media: [
            {
                type: "image",
                src: "media/q-real-coffee-shop.jpg",
                alt: "Ulice v Londýně s červenými autobusy",
                caption: "Ulice v Londýně"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 0,
        explanation: "Fotka je 100% pravá! Všechny malé nápisy (‚NOBLE HOUSE‘, ‚VEGAS‘, ‚Islington Angel 274‘, ‚HE CALLS THE SHOTS‘ i SPZ aut) dávají dokonalý smysl a nejsou rozbité."
    },
    {
        id: 27,
        category: "Deepfake – Obrázek",
        question: "Je tento portrét dívky skutečná fotografie, nebo obličej vygenerovaný umělou inteligencí?",
        media: [
            {
                type: "image",
                src: "media/q-ai-stylegan-woman.jpg",
                alt: "Portrét dívky s ofinou",
                caption: "Portrét dívky"
            }
        ],
        options: [
            "Je reálná",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 1,
        explanation: "Tento člověk neexistuje – obličej vygenerovala AI (StyleGAN). Prozrazuje ho hlavně rozpitý, nesmyslný límec/oblečení dole, zvláštní pramen vlasů vlevo a podivné fleky v pozadí."
    },

    // =========================================================================
    // 28.–30.: VIDEO OTÁZKY (3x)
    // =========================================================================
    {
        id: 28,
        category: "Deepfake – Video",
        question: "Porovnej obě AI videa (2023 vs. 2025). Co nejlépe vystihuje rozdíl mezi Videem 1 a Videem 2?",
        media: [
            {
                type: "video",
                src: "media/q-video-spaghetti-2023.webm",
                caption: "Video 1 (2023)"
            },
            {
                type: "video",
                src: "media/q-video-spaghetti-2025.webm",
                caption: "Video 2 (2025)"
            }
        ],
        options: [
            "Video 2 je mnohem plynulejší, má realistickou fyziku špaget i rukou a je vidět, jak rychle se AI za 2 roky zlepšila.",
            "Video 1 je reálný filmový záznam a Video 2 je kreslená animace.",
            "Oba záznamy vypadají úplně stejně a AI se v tvorbě videa nijak neposunula.",
            "Video 2 je jen zrychlená verze Videa 1 bez účasti umělé inteligence."
        ],
        correct: 0,
        explanation: "Slavný test ‚Will Smith eating spaghetti‘ ukazuje obrovský skok AI za pouhé dva roky – od rozteklého obličeje v roce 2023 k téměř nerozeznatelnému videu v roce 2025."
    },
    {
        id: 29,
        category: "Deepfake – Video",
        question: "Podívej se na tento televizní projev. Je toto video reálné, nebo jde o deepfake?",
        media: [
            {
                type: "video",
                src: "media/q-video-deepfake-speech.webm",
                caption: "Televizní projev"
            }
        ],
        options: [
            "Je reálné",
            "Je to deepfake"
        ],
        correct: 1,
        explanation: "Jde o známý politický deepfake (kampaň RepresentUs). Při bližším pohledu si všimneš nepřirozeného pohybu úst, příliš strnulé hlavy a zvláštního hlasu."
    },
    {
        id: 30,
        category: "Deepfake – Video (Reálné)",
        question: "Podívej se na toto krátké video s koťátkem. Je podle tebe reálné, nebo ho vygenerovala AI?",
        media: [
            {
                type: "video",
                src: "media/q-video-real-kitten.webm",
                caption: "Video s koťátkem"
            }
        ],
        options: [
            "Je reálné",
            "Je to deepfake / vytvořené AI"
        ],
        correct: 0,
        explanation: "Video je skutečné – fyzika šňůrky, srst koťátka, prsty ruky i pohyb v pozadí jsou zcela přirozené a bez AI chyb."
    }
];
