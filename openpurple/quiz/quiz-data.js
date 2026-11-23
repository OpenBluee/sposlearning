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
 * Každá otázka je objekt v poli `QUIZ_QUESTIONS` s těmito vlastnostmi:
 *
 * 1. `id`:          Unikátní číslo nebo řetězec (např. 1, 2, 3...)
 * 2. `category`:    Štítek/kategorie (např. "Hardware", "Sítě", "Informatika")
 * 3. `question`:    Text otázky
 * 4. `media`:       Pole médií. Může obsahovat:
 *                   - Žádné médium: `media: []`
 *                   - 1 médium:     `media: [ { type: "image"|"video"|"audio", ... } ]`
 *                   - 2 média:      `media: [ { ... }, { ... } ]` (zobrazí se vedle sebe k porovnání)
 * 5. `options`:     Pole možností [ "Možnost A", "Možnost B", "Možnost C", ... ]
 * 6. `correct`:     Index správné odpovědi (0 = A, 1 = B, 2 = C, 3 = D) NEBO písmeno ("A", "B", "C")
 * 7. `explanation`: Vysvětlení, které se zobrazí po zodpovězení (volitelné)
 *
 * ------------------------------------------------------------------------------
 * TYPY MÉDIÍ:
 * ------------------------------------------------------------------------------
 * • Obrázek:
 *   { type: "image", src: "cesta/obrazek.png", alt: "Popis", caption: "Popisek pod obrázkem" }
 *
 * • Video:
 *   { type: "video", src: "cesta/video.mp4", poster: "nahled.jpg", caption: "Popisek videa" }
 *
 * • Audio:
 *   { type: "audio", src: "cesta/audio.mp3", title: "Název skladby", caption: "Popisek stopy" }
 * ==============================================================================
 */

window.QUIZ_CONFIG = {
    // Název a podnadpis kvízu (zobrazí se nahoře a na výsledkové obrazovce)
    title: "SPOŠLearning Kvíz",
    subtitle: "Interaktivní znalostní test",
    badge: "Otevřený Kvíz",

    // Chování kvízu
    shuffleQuestions: false,       // Zamíchat otázky náhodně při každém spuštění
    shuffleOptions: false,         // Zamíchat možnosti (A, B, C) náhodně
    instantFeedback: true,         // Zobrazit ihned správnou/špatnou odpověď + vysvětlení
    showExplanation: true,         // Povolit zobrazení vysvětlení
    allowReview: true,             // Na konci umožnit projít přehled všech odpovědí
    allowRestart: true,            // Umožnit restartovat kvíz po dokončení
    passingScorePercentage: 70,    // Hranice úspěšnosti v procentech pro splnění testu
};

window.QUIZ_QUESTIONS = [
    // =========================================================================
    // 1. TYP: Čistá ABC otázka bez médií
    // =========================================================================
    {
        id: 1,
        category: "Základy IT",
        question: "Co označuje zkratka 'RAM' v počítačové terminologii?",
        media: [], // Bez médií
        options: [
            "Random Access Memory – operační paměť s přímým přístupem",
            "Read And Memorize – paměť pro trvalé ukládání operačního systému",
            "Rapid Application Module – procesorový koprocesor",
            "Remote Access Management – protokol pro vzdálenou správu"
        ],
        correct: 0, // Možnost A (lze zapsat i jako "A")
        explanation: "RAM (Random Access Memory) je volatilní operační paměť počítače s přímým přístupem, ze které procesor čte a zapisuje data v reálném čase."
    },

    // =========================================================================
    // 2. TYP: Otázka s 1 OBRÁZKEM a možnostmi ABC
    // =========================================================================
    {
        id: 2,
        category: "Počítačové sítě",
        question: "Jaký síťový model je znázorněn na následujícím diagramu?",
        media: [
            {
                type: "image",
                src: "media/diagram-a.svg",
                alt: "Síťový diagram komunikace klient-server",
                caption: "Schéma síťové komunikace (Obrázek 1)"
            }
        ],
        options: [
            "Architektura Peer-to-Peer (P2P), kde jsou si všechny uzly rovny",
            "Architektura Klient-Server, kde klient žádá a server odpovídá",
            "Kruhová topologie Token Ring",
            "Sběrnicová topologie bez centrálního uzlu"
        ],
        correct: 1, // Možnost B
        explanation: "Na diagramu je jasně vidět oddělení role klienta, který vysílá požadavky (requests), a centrálního serveru, který vrací odpovědi."
    },

    // =========================================================================
    // 3. TYP: Otázka se 2 OBRÁZKY (porovnání) a možnostmi ABC
    // =========================================================================
    {
        id: 3,
        category: "Porovnání architektur",
        question: "Porovnejte Obrázek 1 a Obrázek 2. Které tvrzení o zobrazených architekturách je pravdivé?",
        media: [
            {
                type: "image",
                src: "media/diagram-a.svg",
                alt: "Obrázek 1 – Klient-Server",
                caption: "Obrázek 1: Centralizovaný model"
            },
            {
                type: "image",
                src: "media/diagram-b.svg",
                alt: "Obrázek 2 – Peer-to-Peer",
                caption: "Obrázek 2: Distribuovaný model (P2P)"
            }
        ],
        options: [
            "Obrázek 1 i 2 zobrazují identické centralizované sítě se single-point-of-failure",
            "Obrázek 1 znázorňuje model Klient-Server, zatímco Obrázek 2 decentralizovanou síť Peer-to-Peer (P2P)",
            "V síti na Obrázku 2 neexistuje žádná možnost komunikace mezi uzly bez centrálního serveru",
            "Ani jeden diagram se netýká počítačových sítí"
        ],
        correct: 1, // Možnost B
        explanation: "Obrázek 1 reprezentuje klasickou hierarchickou architekturu klient-server, kdežto Obrázek 2 ukazuje distribuovanou síť Peer-to-Peer (P2P), kde každý uzel může vystupovat jako klient i server zároveň."
    },

    // =========================================================================
    // 4. TYP: Otázka s 1 AUDIO stopou a možnostmi ABC
    // =========================================================================
    {
        id: 4,
        category: "Multimédia & Zvuk",
        question: "Poslechněte si přiloženou zvukovou ukázku. O jaký typ komprese a hudebního formátu se jedná v moderním webovém prostředí?",
        media: [
            {
                type: "audio",
                src: "/media/mikutheme-inst-audio.opus",
                title: "Ukázka č. 1 (Instrumentální motiv)",
                caption: "Klikněte na přehrávač pro spuštění ukázky"
            }
        ],
        options: [
            "Ztrátový kodek Opus / WebM, standardizovaný IETF pro nízkou latenci a vysokou kvalitu",
            "Zcela nekomprimovaný 32bitový lineární PCM WAV soubor bez jakékoliv komprese",
            "Monofonní MIDI sekvence tvořená pouze instrukcemi pro syntezátor bez vzorků",
            "Analogový záznam převedený na páskový signál bez kódování"
        ],
        correct: 0, // Možnost A
        explanation: "Formát Opus je otevřený, vysoce efektivní ztrátový audio kodek vyvinutý organizacemi Xiph.Org a IETF, optimalizovaný jak pro řeč v reálném čase, tak pro streamování hudby."
    },

    // =========================================================================
    // 5. TYP: Otázka se 2 AUDIO stopami (porovnání verzí) a možnostmi ABC
    // =========================================================================
    {
        id: 5,
        category: "Analýza zvuku",
        question: "Porovnejte Audio A a Audio B. V čem spočívá zásadní rozdíl mezi těmito dvěma zvukovými stopami?",
        media: [
            {
                type: "audio",
                src: "/media/mikutheme-inst-audio.opus",
                title: "Audio A: Moderní aranžmá",
                caption: "Ukázka A: Plná instrumentální produkce"
            },
            {
                type: "audio",
                src: "/media/mikutheme-nes-audio.opus",
                title: "Audio B: Retro aranžmá",
                caption: "Ukázka B: 8-bitový NES chiptune styl"
            }
        ],
        options: [
            "Obě skladby jsou identické a liší se pouze hlasitostí o 3 dB",
            "Audio A je plná moderní orchestrace, zatímco Audio B je stylizováno do retro 8-bitové 'chiptune' estetiky (syntéza typu NES/Famicom)",
            "Audio B je čistý vokální záznam a cappella bez jakýchkoliv elektronických nástrojů",
            "Audio A je nahráno pozpátku oproti verzi Audio B"
        ],
        correct: 1, // Možnost B
        explanation: "Stopa B využívá charakteristické chiptune generátory obdélníkových a trojúhelníkových vln imitující zvukový čip Nintendo Entertainment System (NES)."
    },

    // =========================================================================
    // 6. TYP: Otázka s 1 VIDEEM a možnostmi ABC
    // =========================================================================
    {
        id: 6,
        category: "Webové video a kodeky",
        question: "Přehrajte si ukázku z videa níže. Jaký formát kontejneru je nejčastěji používán pro moderní HTML5 video ve formátu WebM?",
        media: [
            {
                type: "video",
                src: "/media/bg-mikutheme-video.webm",
                caption: "Ukázka videa: Smyčka s animovaným pozadím"
            }
        ],
        options: [
            "WebM kontejner založený na profilu Matroska (MKV), typicky kódující video VP8/VP9 nebo AV1",
            "Apple QuickTime MOV s patentovaným Apple ProRes kódováním",
            "Historický formát AVI z roku 1992 bez podpory streamování",
            "Flash Video (FLV) vyžadující externí zásuvný modul v prohlížeči"
        ],
        correct: 0, // Možnost A
        explanation: "Kontejner WebM je royalty-free formát založený na podmnožině Matroska, navržený přímo pro moderní HTML5 web s kodeky VP8, VP9 nebo AV1."
    },

    // =========================================================================
    // 7. TYP: Otázka se 2 VIDEI (porovnání) a možnostmi ABC
    // =========================================================================
    {
        id: 7,
        category: "Porovnání videa",
        question: "Zde jsou dvě video ukázky. Jaká je hlavní výhoda používání otevřených webových video formátů oproti starším proprietárním řešením?",
        media: [
            {
                type: "video",
                src: "/media/bg-mikutheme-video.webm",
                caption: "Video 1: HTML5 nativní přehrávání"
            },
            {
                type: "video",
                src: "/media/bg-mikutheme-video.webm",
                caption: "Video 2: Alternativní přehrávač"
            }
        ],
        options: [
            "Nativní podpora přímo v prohlížeči bez pluginů, bezpečnost, hardwarová akcelerace a licence bez poplatků",
            "Otevřené formáty vyžadují instalaci doplňku Adobe Flash Player na všech zařízeních",
            "Otevřená videa lze přehrávat pouze na jediném operačním systému",
            "Proprietární formáty vždy zaručují 100x menší velikost souboru při vyšší kvalitě"
        ],
        correct: 0, // Možnost A
        explanation: "Moderní standardy HTML5 Video přinesly bezpečnost, hardwarovou akceleraci, responzivitu na mobilních zařízeních a nezávislost na zranitelných doplňcích jako Flash."
    }
];
