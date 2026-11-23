# OpenPurple / SPOŠLearning Kvíz

Interaktivní, lehce editovatelný modul pro kvízy vytvořený ve vizuálním stylu **SPOŠLearning** s designovými prvky **OpenPurple**.

Stránka je navržena jako čistý kvíz bez navigačního headeru a footeru, ideální pro vložení do iframe, výuku na chytrých tabulích, mobilní telefony i samostatné testování.

---

## 🚀 Jak kvíz spustit

Jednoduše otevřete soubor `index.html` v libovolném moderním webovém prohlížeči nebo jej spusťte přes lokální server:

```bash
# Příklad spuštění přes npx serve nebo python:
npx serve openpurple/quiz
# nebo
python3 -m http.server 8080
```

---

## ✏️ Jak upravovat a přidávat otázky

Veškeré otázky a nastavení kvízu jsou uloženy v souboru **`quiz-data.js`**. Nemusíte vůbec zasahovat do programovacího kódu kvízu.

### 1. Globální konfigurace (`QUIZ_CONFIG`)

V záhlaví souboru `quiz-data.js` můžete nastavit:

```javascript
window.QUIZ_CONFIG = {
    title: "SPOŠLearning Kvíz",      // Hlavní název testu
    subtitle: "Znalostní test",       // Podnadpis
    badge: "OpenPurple",              // Štítek v záhlaví
    shuffleQuestions: false,          // Zamíchat otázky náhodně
    shuffleOptions: false,            // Zamíchat možnosti (A, B, C)
    instantFeedback: true,            // Zobrazit ihned správnou odpověď a vysvětlení
    showExplanation: true,            // Povolit textové vysvětlení
    passingScorePercentage: 70,       // Hranice úspěšnosti v % (např. 70%)
};
```

---

### 2. Typy otázek v poli `QUIZ_QUESTIONS`

Podporovány jsou všechny 3 požadované formáty:

#### A) Klasická ABC otázka (čistě textová bez médií)
```javascript
{
    id: 1,
    category: "Základy IT",
    question: "Co označuje zkratka RAM?",
    media: [], // Bez médií
    options: [
        "Random Access Memory",
        "Read And Memorize",
        "Rapid Application Module"
    ],
    correct: 0, // Možnost A (první položka = index 0, nebo řetězec "A")
    explanation: "RAM je volatilní operační paměť počítače s přímým přístupem."
}
```

#### B) Otázka s jedním médiem (1x obrázek / 1x video / 1x audio) + ABC
```javascript
// Příklad s jedním obrázkem:
{
    id: 2,
    category: "Hardware",
    question: "Který komponent je zobrazen na fotografii?",
    media: [
        {
            type: "image",
            src: "media/diagram-a.svg",
            alt: "Schéma procesoru",
            caption: "Obrázek č. 1: Schéma čipu"
        }
    ],
    options: ["Procesor (CPU)", "Grafická karta (GPU)", "Zdroj napájení (PSU)"],
    correct: "A",
    explanation: "Na obrázku je patrná vnitřní sběrnice a jádro CPU."
}

// Příklad s jedním videem:
{
    id: 3,
    category: "Algoritmy",
    question: "O jaký druh řazení se jedná na videu?",
    media: [
        {
            type: "video",
            src: "media/sorting.mp4",
            poster: "media/poster.jpg", // Volitelný náhled
            caption: "Ukázka řadicího algoritmu"
        }
    ],
    options: ["Bubble Sort", "Quick Sort", "Merge Sort"],
    correct: 1 // index 1 = "B" (Quick Sort)
}

// Příklad s jedním audiem:
{
    id: 4,
    category: "Multimédia",
    question: "Poznejte hudební nástroj v ukázce:",
    media: [
        {
            type: "audio",
            src: "media/ukazka.opus",
            title: "Zvuková stopa č. 1",
            caption: "Klikněte pro poslech"
        }
    ],
    options: ["Klavír", "Akustická kytara", "Housle"],
    correct: 0
}
```

#### C) Otázka se dvěma médii (2x obrázek / 2x video / 2x audio) + ABC
Při zadání 2 médií se automaticky vygeneruje responzivní porovnávací mřížka vedle sebe:

```javascript
{
    id: 5,
    category: "Porovnání audia",
    question: "Porovnejte Audio A a Audio B. V čem je rozdíl?",
    media: [
        {
            type: "audio",
            src: "media/verze-a.opus",
            title: "Audio A: Originál",
            caption: "Ukázka A"
        },
        {
            type: "audio",
            src: "media/verze-b.opus",
            title: "Audio B: Retro aranžmá",
            caption: "Ukázka B"
        }
    ],
    options: [
        "Audio A je moderní verze, Audio B je 8-bitový chiptune",
        "Obě nahrávky jsou totožné",
        "Audio A je nahráno pozpátku"
    ],
    correct: 0,
    explanation: "Druhá ukázka je generována obdélníkovou syntézou ve stylu 8-bitových konzolí."
}
```

---

## ⌨️ Klávesové zkratky

- **`1`, `2`, `3`, `4`, ...** nebo **`A`, `B`, `C`, `D`, ...**: Okamžitý výběr odpovědi.
- **`Enter`** nebo **`Mezerník`**: Posun na další otázku (při zobrazeném vysvětlení).
- Tlačítko se symbolem slunce/měsíce v pravém horním rohu přepíná **tmavý a světlý režim**.
