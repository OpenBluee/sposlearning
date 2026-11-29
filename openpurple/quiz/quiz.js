/**
 * ==============================================================================
 * SPOŠLearning / OpenPurple Quiz Engine
 * ==============================================================================
 * Interaktivní logika kvízu:
 * - Podpora textových ABC otázek, 1 média nebo 2 médií (porovnání)
 * - Podpora pro obrázky, videa a audio
 * - Okamžitá zpětná vazba, klávesové zkratky a přehled výsledků
 * ==============================================================================
 */

(function () {
    'use strict';

    // Stav kvízu
    const state = {
        config: {},
        questions: [],
        currentIndex: 0,
        score: 0,
        userAnswers: [], // { question, selectedIndex, correctIndex, isCorrect }
        isAnswered: false,
    };

    // DOM elementy
    const elements = {
        quizCard: document.getElementById('quiz-card'),
        resultsCard: document.getElementById('results-card'),
        quizTitleText: document.getElementById('quiz-title-text'),
        quizBadgeText: document.getElementById('quiz-badge-text'),
        counterCurrent: document.getElementById('counter-current'),
        counterTotal: document.getElementById('counter-total'),
        progressBar: document.getElementById('quiz-progress-bar'),
        themeToggle: document.getElementById('theme-toggle-btn'),
        themeIcon: document.getElementById('theme-icon'),
        
        // Elementy otázky
        categoryText: document.getElementById('category-text'),
        questionTitle: document.getElementById('question-title'),
        mediaWrapper: document.getElementById('media-wrapper'),
        optionsContainer: document.getElementById('options-container'),
        
        // Feedback box
        feedbackBox: document.getElementById('feedback-box'),
        feedbackHeadline: document.getElementById('feedback-headline'),
        feedbackStatusIcon: document.getElementById('feedback-status-icon'),
        feedbackStatusTitle: document.getElementById('feedback-status-title'),
        feedbackExplanation: document.getElementById('feedback-explanation'),
        nextQuestionBtn: document.getElementById('next-question-btn'),
        
        // Výsledková obrazovka
        scorePct: document.getElementById('score-pct'),
        resultsTitle: document.getElementById('results-title'),
        resultsDesc: document.getElementById('results-desc'),
        statCorrect: document.getElementById('stat-correct'),
        statScore: document.getElementById('stat-score'),
        statStatus: document.getElementById('stat-status'),
        restartBtn: document.getElementById('restart-btn'),
        toggleReviewBtn: document.getElementById('toggle-review-btn'),
        exportJsonBtn: document.getElementById('export-json-btn'),
        reviewSection: document.getElementById('review-section'),
    };

    // Pomocná písmena pro indexy možností (0 -> A, 1 -> B, ...)
    const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

    /**
     * Převede formát správné odpovědi na číselný index 0, 1, 2...
     */
    function normalizeCorrectAnswer(correctValue) {
        if (typeof correctValue === 'number') {
            return correctValue;
        }
        if (typeof correctValue === 'string') {
            const letter = correctValue.trim().toUpperCase();
            const idx = LETTERS.indexOf(letter);
            return idx !== -1 ? idx : parseInt(letter, 10) || 0;
        }
        return 0;
    }

    /**
     * Náhodné zamíchání pole (Fisher-Yates)
     */
    function shuffleArray(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    /**
     * Inicializace motivu vzhledu (Dark / Light)
     */
    function initTheme() {
        const savedTheme = localStorage.getItem('sposlearning-theme') || 'dark';
        applyTheme(savedTheme);

        if (elements.themeToggle) {
            elements.themeToggle.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
                const next = current === 'light' ? 'dark' : 'light';
                applyTheme(next);
            });
        }
    }

    function applyTheme(theme) {
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            if (elements.themeIcon) elements.themeIcon.textContent = 'dark_mode';
            localStorage.setItem('sposlearning-theme', 'light');
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (elements.themeIcon) elements.themeIcon.textContent = 'light_mode';
            localStorage.setItem('sposlearning-theme', 'dark');
        }
    }

    /**
     * Vykreslení média (obrázek, video nebo audio)
     */
    function createMediaCard(mediaItem, index, totalMedia) {
        const card = document.createElement('div');
        card.className = 'media-item-card';

        // Hlavička média (Ukázka A / 1)
        const header = document.createElement('div');
        header.className = 'media-item-header';

        const badge = document.createElement('div');
        badge.className = 'media-badge';

        let iconName = 'image';
        let defaultLabel = `Ukázka ${LETTERS[index] || index + 1}`;

        if (mediaItem.type === 'video') {
            iconName = 'movie';
            defaultLabel = `Video ${LETTERS[index] || index + 1}`;
        } else if (mediaItem.type === 'audio') {
            iconName = 'headphones';
            defaultLabel = `Audio ${LETTERS[index] || index + 1}`;
        }

        badge.innerHTML = `<span class="icon">${iconName}</span><span>${mediaItem.title || defaultLabel}</span>`;
        header.appendChild(badge);

        if (totalMedia > 1) {
            const indexIndicator = document.createElement('span');
            indexIndicator.style.fontSize = '11px';
            indexIndicator.style.color = 'var(--text-tertiary)';
            indexIndicator.textContent = `${index + 1} z ${totalMedia}`;
            header.appendChild(indexIndicator);
        }

        card.appendChild(header);

        // Kontejner obsahu
        const contentContainer = document.createElement('div');
        contentContainer.className = 'media-content-container';

        if (mediaItem.type === 'image') {
            const img = document.createElement('img');
            img.className = 'quiz-image';
            img.src = mediaItem.src;
            img.alt = mediaItem.alt || 'Obrázek k otázce';
            img.loading = 'lazy';
            contentContainer.appendChild(img);
        } else if (mediaItem.type === 'video') {
            const video = document.createElement('video');
            video.className = 'quiz-video';
            video.src = mediaItem.src;
            video.controls = true;
            video.playsInline = true;
            video.preload = 'metadata';
            if (mediaItem.poster) {
                video.poster = mediaItem.poster;
            }
            contentContainer.appendChild(video);
        } else if (mediaItem.type === 'audio') {
            const audioBox = document.createElement('div');
            audioBox.className = 'quiz-audio-player-box';

            const trackInfo = document.createElement('div');
            trackInfo.className = 'audio-track-info';
            trackInfo.innerHTML = `
                <div class="audio-icon-disc">
                    <span class="icon">graphic_eq</span>
                </div>
                <div class="audio-title-text">${mediaItem.title || 'Zvuková stopa'}</div>
            `;

            const audio = document.createElement('audio');
            audio.className = 'audio-native-player';
            audio.src = mediaItem.src;
            audio.controls = true;
            audio.preload = 'metadata';

            audioBox.appendChild(trackInfo);
            audioBox.appendChild(audio);
            contentContainer.appendChild(audioBox);
        }

        card.appendChild(contentContainer);

        // Popisek pod médiem (pokud je zadán)
        if (mediaItem.caption) {
            const caption = document.createElement('div');
            caption.className = 'media-caption';
            caption.textContent = mediaItem.caption;
            card.appendChild(caption);
        }

        return card;
    }

    /**
     * Vykreslení médií aktuální otázky (0, 1 nebo 2 média)
     */
    function renderMedia(mediaList) {
        elements.mediaWrapper.innerHTML = '';

        if (!mediaList || mediaList.length === 0) {
            elements.mediaWrapper.style.display = 'none';
            return;
        }

        elements.mediaWrapper.style.display = 'flex';

        if (mediaList.length === 1) {
            const singleWrap = document.createElement('div');
            singleWrap.className = 'quiz-media-single';
            singleWrap.appendChild(createMediaCard(mediaList[0], 0, 1));
            elements.mediaWrapper.appendChild(singleWrap);
        } else {
            // 2 a více médií (zobrazit v mřížce vedle sebe)
            const gridWrap = document.createElement('div');
            gridWrap.className = 'quiz-media-grid';
            mediaList.slice(0, 2).forEach((item, idx) => {
                gridWrap.appendChild(createMediaCard(item, idx, 2));
            });
            elements.mediaWrapper.appendChild(gridWrap);
        }
    }

    /**
     * Vykreslení aktuální otázky podle indexu
     */
    function renderQuestion(index) {
        state.isAnswered = false;
        const q = state.questions[index];
        const total = state.questions.length;

        // Aktualizace počítadla a ukazatele průběhu
        elements.counterCurrent.textContent = index + 1;
        elements.counterTotal.textContent = total;
        const pct = ((index) / total) * 100;
        elements.progressBar.style.width = `${pct}%`;

        // Text kategorie a otázky
        elements.categoryText.textContent = q.category || 'Otázka';
        elements.questionTitle.textContent = q.question;

        // Vykreslení médií (0, 1 nebo 2)
        renderMedia(q.media);

        // Příprava možností
        elements.optionsContainer.innerHTML = '';
        let optionsList = q.options.map((opt, optIdx) => ({
            text: opt,
            originalIndex: optIdx,
        }));

        if (state.config.shuffleOptions) {
            optionsList = shuffleArray(optionsList);
        }

        optionsList.forEach((optItem, displayIdx) => {
            const letter = LETTERS[displayIdx] || `${displayIdx + 1}`;
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.type = 'button';
            btn.dataset.originalIndex = optItem.originalIndex;
            btn.dataset.displayIndex = displayIdx;

            btn.innerHTML = `
                <div class="option-letter-badge">${letter}</div>
                <div class="option-text">${optItem.text}</div>
                <span class="kbd-hint">${displayIdx + 1}</span>
                <span class="icon option-status-icon">check_circle</span>
            `;

            btn.addEventListener('click', () => handleOptionClick(optItem.originalIndex, btn));
            elements.optionsContainer.appendChild(btn);
        });

        // Skrýt zpětnou vazbu
        elements.feedbackBox.classList.remove('visible');

        // Scroll na začátek karty
        elements.quizCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    /**
     * Zpracování kliknutí na možnost
     */
    function handleOptionClick(selectedOriginalIndex, clickedBtn) {
        if (state.isAnswered) return;
        state.isAnswered = true;

        const currentQ = state.questions[state.currentIndex];
        const correctOriginalIndex = normalizeCorrectAnswer(currentQ.correct);
        const isCorrect = selectedOriginalIndex === correctOriginalIndex;

        if (isCorrect) {
            state.score++;
        }

        // Záznam odpovědi uživatele pro finální přehled
        state.userAnswers.push({
            question: currentQ.question,
            category: currentQ.category,
            options: currentQ.options,
            selectedIndex: selectedOriginalIndex,
            correctIndex: correctOriginalIndex,
            isCorrect: isCorrect,
            explanation: currentQ.explanation,
        });

        // Obarvení tlačítek
        const allButtons = elements.optionsContainer.querySelectorAll('.option-btn');
        allButtons.forEach(btn => {
            btn.disabled = true;
            const btnOrigIdx = parseInt(btn.dataset.originalIndex, 10);

            if (btnOrigIdx === correctOriginalIndex) {
                btn.classList.add('is-correct');
                const statusIcon = btn.querySelector('.option-status-icon');
                if (statusIcon) statusIcon.textContent = 'check_circle';
            } else if (btn === clickedBtn && !isCorrect) {
                btn.classList.add('is-incorrect');
                const statusIcon = btn.querySelector('.option-status-icon');
                if (statusIcon) statusIcon.textContent = 'cancel';
            } else {
                btn.classList.add('is-dimmed');
            }
        });

        // Zobrazení boxu s vysvětlením a tlačítkem Další
        if (state.config.instantFeedback) {
            showFeedback(isCorrect, currentQ, correctOriginalIndex);
        } else {
            // Pokud je instantFeedback vypnutý, posunout rovnou dál po krátké prodlevě
            setTimeout(() => advanceQuiz(), 300);
        }
    }

    /**
     * Zobrazení boxu s výsledkem a vysvětlením odpovědi
     */
    function showFeedback(isCorrect, question, correctIndex) {
        elements.feedbackHeadline.className = `feedback-headline ${isCorrect ? 'is-correct' : 'is-incorrect'}`;
        elements.feedbackStatusIcon.textContent = isCorrect ? 'check_circle' : 'cancel';
        const correctBtn = elements.optionsContainer.querySelector(`[data-original-index="${correctIndex}"]`);
        const displayIdx = correctBtn ? parseInt(correctBtn.dataset.displayIndex, 10) : correctIndex;
        const correctLetter = LETTERS[displayIdx] || displayIdx + 1;

        elements.feedbackStatusTitle.textContent = isCorrect 
            ? 'Správně!' 
            : `Špatně. Správná odpověď je ${correctLetter}.`;

        if (state.config.showExplanation && question.explanation) {
            elements.feedbackExplanation.textContent = question.explanation;
            elements.feedbackExplanation.style.display = 'block';
        } else {
            elements.feedbackExplanation.style.display = 'none';
        }

        const isLastQuestion = state.currentIndex === state.questions.length - 1;
        elements.nextQuestionBtn.innerHTML = isLastQuestion 
            ? '<span>Zobrazit výsledky</span><span class="icon">sports_score</span>' 
            : '<span>Další otázka</span><span class="icon">arrow_forward</span>';

        elements.feedbackBox.classList.add('visible');
        elements.nextQuestionBtn.focus();
    }

    /**
     * Přechod na další otázku nebo zobrazení výsledků
     */
    function advanceQuiz() {
        // Zastavení všech běžících médií (zvuk, video)
        const activeMedia = elements.mediaWrapper.querySelectorAll('audio, video');
        activeMedia.forEach(m => {
            try { m.pause(); } catch (e) {}
        });

        state.currentIndex++;
        if (state.currentIndex < state.questions.length) {
            renderQuestion(state.currentIndex);
        } else {
            showResults();
        }
    }

    /**
     * Zobrazení finální výsledkové obrazovky
     */
    function showResults() {
        elements.progressBar.style.width = '100%';
        elements.quizCard.style.display = 'none';
        elements.resultsCard.classList.add('visible');

        const total = state.questions.length;
        const score = state.score;
        const pct = Math.round((score / total) * 100);
        const passMark = state.config.passingScorePercentage || 70;
        const isPassed = pct >= passMark;

        elements.scorePct.textContent = `${pct}%`;
        elements.statCorrect.textContent = `${score} / ${total}`;
        elements.statScore.textContent = `${pct}%`;

        if (isPassed) {
            elements.statStatus.textContent = 'Splněno';
            elements.statStatus.className = 'stat-value is-success';
            elements.resultsTitle.textContent = pct >= 90 ? 'Vynikající výsledek! 🏆' : 'Skvělá práce! Test jsi splnil/a! 🎉';
            elements.resultsDesc.textContent = `Získal/a jsi ${score} bodů z celkových ${total}. Tvé znalosti jsou na velmi vysoké úrovni.`;
        } else {
            elements.statStatus.textContent = 'Nesplněno';
            elements.statStatus.className = 'stat-value is-error';
            elements.resultsTitle.textContent = 'Kvíz vyžaduje zopakování 📚';
            elements.resultsDesc.textContent = `Získal/a jsi ${score} bodů z celkových ${total} (${pct}%). Pro úspěšné absolvování je potřeba alespoň ${passMark}%.`;
        }

        renderReview();
    }

    /**
     * Vykreslení přehledu všech odpovědí
     */
    function renderReview() {
        elements.reviewSection.innerHTML = '';

        state.userAnswers.forEach((ans, idx) => {
            const item = document.createElement('div');
            item.className = `review-item ${ans.isCorrect ? 'review-correct' : 'review-incorrect'}`;

            const userOptText = ans.options[ans.selectedIndex] || 'Nezodpovězeno';
            const correctOptText = ans.options[ans.correctIndex];

            item.innerHTML = `
                <div class="review-item-q">${idx + 1}. ${ans.question}</div>
                <div class="review-item-answer">
                    Tvoje volba: <strong>${userOptText}</strong> 
                    ${ans.isCorrect ? '✅' : '❌'}
                </div>
                ${!ans.isCorrect ? `
                    <div class="review-item-answer" style="color: var(--success);">
                        Správně: <strong>${correctOptText}</strong>
                    </div>
                ` : ''}
                ${ans.explanation ? `<div class="review-item-expl">${ans.explanation}</div>` : ''}
            `;

            elements.reviewSection.appendChild(item);
        });
    }

    /**
     * Export výsledků kvízu do JSON souboru
     */
    function exportResultsToJson() {
        const total = state.questions.length;
        const score = state.score;
        const pct = total > 0 ? Math.round((score / total) * 100) : 0;
        const passMark = state.config.passingScorePercentage || 70;

        const payload = {
            quizTitle: state.config.title,
            exportedAt: new Date().toISOString(),
            summary: {
                score: score,
                totalQuestions: total,
                percentage: pct,
                passingScorePercentage: passMark,
                passed: pct >= passMark
            },
            answers: state.userAnswers.map((ans, idx) => ({
                questionNumber: idx + 1,
                category: ans.category || null,
                question: ans.question,
                selectedAnswer: ans.options[ans.selectedIndex] || null,
                correctAnswer: ans.options[ans.correctIndex] || null,
                isCorrect: ans.isCorrect
            }))
        };

        const jsonStr = JSON.stringify(payload, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const dateTag = new Date().toISOString().slice(0, 10);
        const slug = (state.config.title || 'quiz')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        const a = document.createElement('a');
        a.href = url;
        a.download = `${slug || 'quiz'}-vysledek-${dateTag}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Restartování kvízu
     */
    function restartQuiz() {
        state.currentIndex = 0;
        state.score = 0;
        state.userAnswers = [];
        state.isAnswered = false;

        let qList = [...(window.QUIZ_QUESTIONS || [])];
        if (state.config.shuffleQuestions) {
            qList = shuffleArray(qList);
        }
        state.questions = qList;

        elements.resultsCard.classList.remove('visible');
        elements.reviewSection.classList.remove('visible');
        elements.toggleReviewBtn.textContent = 'Zobrazit přehled odpovědí';
        elements.quizCard.style.display = 'flex';

        renderQuestion(0);
    }

    /**
     * Klávesové zkratky (1, 2, 3, 4, Enter, Space)
     */
    function initKeyboardNavigation() {
        window.addEventListener('keydown', (e) => {
            // Pokud je otevřen feedback box, Enter/Mezerník posouvá dál
            if (state.isAnswered && (e.key === 'Enter' || e.key === ' ')) {
                if (elements.feedbackBox.classList.contains('visible')) {
                    e.preventDefault();
                    advanceQuiz();
                    return;
                }
            }

            // Pokud ještě nebylo odpovězeno, čísla 1..8 nebo písmena A..H vybírají možnost
            if (!state.isAnswered && elements.quizCard.style.display !== 'none') {
                const key = e.key.toUpperCase();
                let chosenIdx = -1;

                const digit = parseInt(key, 10);
                if (!isNaN(digit) && digit >= 1 && digit <= 8) {
                    chosenIdx = digit - 1;
                } else if (LETTERS.includes(key)) {
                    chosenIdx = LETTERS.indexOf(key);
                }

                if (chosenIdx !== -1) {
                    const btn = elements.optionsContainer.querySelector(`[data-display-index="${chosenIdx}"]`);
                    if (btn) {
                        e.preventDefault();
                        btn.click();
                    }
                }
            }
        });
    }

    /**
     * Hlavní startovací funkce
     */
    function initQuiz() {
        // Načtení konfigurace
        state.config = Object.assign({
            title: "SPOŠLearning Kvíz",
            subtitle: "Interaktivní znalostní test",
            badge: "SPOŠ Kvíz",
            shuffleQuestions: false,
            shuffleOptions: false,
            instantFeedback: true,
            showExplanation: true,
            allowReview: true,
            allowRestart: true,
            passingScorePercentage: 70
        }, window.QUIZ_CONFIG || {});

        // Otázky
        let qList = [...(window.QUIZ_QUESTIONS || [])];
        if (qList.length === 0) {
            elements.questionTitle.textContent = "Žádné otázky nebyly nalezeny v quiz-data.js.";
            return;
        }

        if (state.config.shuffleQuestions) {
            qList = shuffleArray(qList);
        }
        state.questions = qList;

        // Nastavení titulků
        if (elements.quizTitleText) elements.quizTitleText.textContent = state.config.title;
        if (elements.quizBadgeText) elements.quizBadgeText.textContent = state.config.badge;
        document.title = `${state.config.title} – SPOŠLearning`;

        // Event listenery
        elements.nextQuestionBtn.addEventListener('click', advanceQuiz);

        if (elements.restartBtn) {
            elements.restartBtn.addEventListener('click', restartQuiz);
        }

        if (elements.toggleReviewBtn) {
            elements.toggleReviewBtn.addEventListener('click', () => {
                const isVisible = elements.reviewSection.classList.toggle('visible');
                elements.toggleReviewBtn.textContent = isVisible 
                    ? 'Skrýt přehled odpovědí' 
                    : 'Zobrazit přehled odpovědí';
                if (isVisible) {
                    elements.reviewSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        if (elements.exportJsonBtn) {
            elements.exportJsonBtn.addEventListener('click', exportResultsToJson);
        }

        initTheme();
        initKeyboardNavigation();

        // První otázka
        renderQuestion(0);
    }

    // Start při načtení stránky
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initQuiz);
    } else {
        initQuiz();
    }
})();

