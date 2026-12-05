/* ==========================================================================
   StudyHub Application Controller
   - Navigare unică aerisită: Acasă (selectare materie) + Selector Quiz / Flashcards
   - Temă Light Mode (default) ↔ Dark Mode Intens (Obsidian / Carbon)
   - Motor complet de Quiz (moduri 10 / 20 / Toate / Domenii / Reia greșelile)
   - Motor complet de Flashcards 3D + Explorator Grilă + Căutare + Progres salvat
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEYS = {
    THEME: "studyhub_theme_v1",
    PROGRESS: "studyhub_progress_v1"
  };

  var subjects = window.STUDY_SUBJECTS || [];
  var defaultSubject = subjects.find(function (s) { return s.available; }) || subjects[0];

  var state = {
    theme: "light", // Light mode implicit conform cerinței
    view: "home",   // 'home' | 'quiz' | 'flashcards'
    subjectId: defaultSubject ? defaultSubject.id : "poo",
    lastStudyMode: "quiz", // 'quiz' | 'flashcards'

    // Quiz state
    quizPreset: "20", // '10' | '20' | 'all' | 'mistakes'
    quizDomain: "all",
    quizQuestions: [],
    quizIndex: 0,
    quizSelectedOption: null,
    quizAnswered: false,
    quizScore: 0,
    quizHistory: [], // { question, selectedIndex, isCorrect }
    quizFinished: false,

    // Flashcards state
    fcCategory: "all",
    fcOnlyUnmastered: false,
    fcSearch: "",
    fcDisplayMode: "deck", // 'deck' | 'grid'
    fcFiltered: [],
    fcIndex: 0,
    fcFlipped: false,

    // Persisted progress per subject: { [subjectId]: { masteredCards: {}, bestQuizPct: null, quizzesTaken: 0 } }
    progress: {}
  };

  // ================= UTILITARE SIGURE HTML & C++ HIGHLIGHTER =================
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Evidențiază discret expresiile dintre apostrofuri simple ('...') ca inline-code
  function formatRichText(str) {
    if (!str) return "";
    var out = "";
    var regex = /'([^'\n]{1,80})'/g;
    var lastIdx = 0;
    var match;
    while ((match = regex.exec(str)) !== null) {
      if (match.index > lastIdx) {
        out += escapeHtml(str.slice(lastIdx, match.index));
      }
      out += '<code class="inline-code">' + escapeHtml(match[1]) + "</code>";
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < str.length) {
      out += escapeHtml(str.slice(lastIdx));
    }
    return out;
  }

  // Tokenizer C++ într-o singură trecere (fără coliziuni cu tag-urile HTML generate)
  var CPP_TOKEN_REGEX = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(#[a-zA-Z_]+)|\b(class|struct|public|protected|private|virtual|override|final|friend|const|static|inline|explicit|constexpr|template|typename|using|namespace|try|catch|throw|noexcept|new|delete|return|if|else|for|while|switch|case|break|default|this|true|false|nullptr|NULL|sizeof|typeid|decltype|dynamic_cast|static_cast|const_cast|reinterpret_cast|operator|typedef|assert)\b|\b(void|bool|char|int|float|double|size_t|ostream|istream|std|exception|runtime_error|logic_error|invalid_argument|out_of_range|length_error|domain_error|bad_alloc|bad_cast|bad_typeid|string)\b|\b(\d+(?:\.\d+)?f?)\b/g;

  function highlightCpp(code) {
    if (!code) return "";
    var out = "";
    var lastIdx = 0;
    CPP_TOKEN_REGEX.lastIndex = 0;
    var match;

    while ((match = CPP_TOKEN_REGEX.exec(code)) !== null) {
      if (match.index > lastIdx) {
        out += escapeHtml(code.slice(lastIdx, match.index));
      }
      var full = match[0];
      var cls = "";
      if (match[1]) cls = "syn-cmt";
      else if (match[2]) cls = "syn-str";
      else if (match[3] || match[4]) cls = "syn-kw";
      else if (match[5]) cls = "syn-type";
      else if (match[6]) cls = "syn-num";

      out += '<span class="' + cls + '">' + escapeHtml(full) + "</span>";
      lastIdx = CPP_TOKEN_REGEX.lastIndex;
    }

    if (lastIdx < code.length) {
      out += escapeHtml(code.slice(lastIdx));
    }
    return out;
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // ================= PERSISTENȚĂ LOCALSTORAGE =================
  function loadPersistedState() {
    try {
      var savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === "dark" || savedTheme === "light") {
        state.theme = savedTheme;
      }
      var rawProg = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      if (rawProg) {
        state.progress = JSON.parse(rawProg) || {};
      }
    } catch (_) {
      // Ignoră erorile de stocare în mod privat/restricționat
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(state.progress));
    } catch (_) {}
  }

  function getSubjectProgress(subjectId) {
    if (!state.progress[subjectId]) {
      state.progress[subjectId] = {
        masteredCards: {},
        bestQuizPct: null,
        quizzesTaken: 0
      };
    }
    return state.progress[subjectId];
  }

  function getCurrentSubject() {
    return subjects.find(function (s) { return s.id === state.subjectId; }) || defaultSubject;
  }

  // ================= TEMA LIGHT / INTENSE DARK =================
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    var labelEl = document.getElementById("theme-label");
    if (labelEl) {
      labelEl.textContent = state.theme === "light" ? "Dark intens" : "Light mode";
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    } catch (_) {}
  }

  // ================= ACTUALIZARE MENIU UNIC PRINCIPAL =================
  function syncTopNav() {
    var btnHome = document.getElementById("btn-home");
    var tabQuiz = document.getElementById("tab-quiz");
    var tabFc = document.getElementById("tab-flashcards");
    var subjectPill = document.getElementById("nav-subject-pill");
    var subj = getCurrentSubject();

    var isHome = state.view === "home";
    var isQuiz = state.view === "quiz";
    var isFc = state.view === "flashcards";

    btnHome.classList.toggle("is-active", isHome);

    tabQuiz.classList.toggle("is-active", isQuiz);
    tabQuiz.setAttribute("aria-selected", isQuiz ? "true" : "false");

    tabFc.classList.toggle("is-active", isFc);
    tabFc.setAttribute("aria-selected", isFc ? "true" : "false");

    if (!isHome && subj) {
      subjectPill.textContent = subj.code;
      subjectPill.hidden = false;
    } else {
      subjectPill.hidden = true;
    }
  }

  // ================= NAVIGARE ÎNTRE VEDERI =================
  function openHome() {
    state.view = "home";
    syncTopNav();
    renderHomeView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSubjectMode(subjectId, mode) {
    var subj = subjects.find(function (s) { return s.id === subjectId; });
    if (!subj || !subj.available) return;

    var subjectChanged = state.subjectId !== subjectId;
    state.subjectId = subjectId;
    state.lastStudyMode = mode === "flashcards" ? "flashcards" : "quiz";
    state.view = state.lastStudyMode;

    if (state.view === "quiz") {
      if (subjectChanged || state.quizQuestions.length === 0) {
        startNewQuizSession(state.quizPreset, state.quizDomain);
      } else {
        syncTopNav();
        renderQuizView();
      }
    } else {
      if (subjectChanged || state.fcFiltered.length === 0) {
        state.fcCategory = "all";
        state.fcSearch = "";
        state.fcOnlyUnmastered = false;
        recomputeFlashcards(true);
      }
      syncTopNav();
      renderFlashcardsView();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ================= VIEW 1: HOME (ALEGEREA MATERIEI) =================
  function renderHomeView() {
    var main = document.getElementById("app-main");
    var cardsHtml = subjects.map(function (subj) {
      if (!subj.available) {
        return (
          '<article class="subject-card subject-card--locked" aria-disabled="true">' +
            '<div>' +
              '<div class="subject-card__top">' +
                '<span class="subject-card__code">' + escapeHtml(subj.code) + '</span>' +
                '<span class="badge">În curând</span>' +
              '</div>' +
              '<h2 class="subject-card__title">' + escapeHtml(subj.title) + '</h2>' +
              '<p class="subject-card__desc">' + escapeHtml(subj.subtitle) + '</p>' +
            '</div>' +
            '<div class="subject-card__metrics">' +
              '<span class="badge">Pregătit pentru extindere</span>' +
            '</div>' +
          '</article>'
        );
      }

      var prog = getSubjectProgress(subj.id);
      var totalFc = subj.flashcards.length;
      var masteredCount = subj.flashcards.filter(function (c) {
        return !!prog.masteredCards[c.id];
      }).length;
      var fcPct = totalFc > 0 ? Math.round((masteredCount / totalFc) * 100) : 0;
      var bestQuizLabel = prog.bestQuizPct !== null ? (prog.bestQuizPct + "%") : "Neînceput";

      return (
        '<article class="subject-card subject-card--active ' + (subj.featured ? "subject-card--featured" : "") + '" data-open-subject="' + escapeHtml(subj.id) + '">' +
          '<div>' +
            '<div class="subject-card__top">' +
              '<span class="subject-card__code">' + escapeHtml(subj.code) + '</span>' +
              '<span class="badge badge--success">Activ · ' + escapeHtml(subj.instructor) + '</span>' +
            '</div>' +
            '<h2 class="subject-card__title">' + escapeHtml(subj.title) + '</h2>' +
            '<p class="subject-card__desc">' + escapeHtml(subj.subtitle) + '</p>' +
            '<div class="subject-card__metrics">' +
              '<span class="badge badge--accent">' + subj.quiz.length + ' întrebări Quiz</span>' +
              '<span class="badge badge--accent">' + totalFc + ' Flashcards</span>' +
              '<span class="badge">27 concepte POO</span>' +
            '</div>' +
          '</div>' +

          '<div class="subject-card__panel">' +
            '<div>' +
              '<div class="progress-row">' +
                '<span>Flashcards stăpânite</span>' +
                '<strong>' + masteredCount + ' / ' + totalFc + ' (' + fcPct + '%)</strong>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + fcPct + '%"></div></div>' +
            '</div>' +
            '<div class="progress-row" style="margin-bottom:0">' +
              '<span>Cel mai bun scor Quiz</span>' +
              '<strong>' + bestQuizLabel + '</strong>' +
            '</div>' +
            '<div class="subject-card__actions">' +
              '<button type="button" class="btn btn--primary" data-subject-action="quiz" data-subject-id="' + escapeHtml(subj.id) + '">Începe Quiz</button>' +
              '<button type="button" class="btn" data-subject-action="flashcards" data-subject-id="' + escapeHtml(subj.id) + '">Flashcards</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    main.innerHTML =
      '<section class="view-fade">' +
        '<div class="home-header">' +
          '<div class="eyebrow">Platformă de studiu</div>' +
          '<h1 class="hero-title">Alege materia</h1>' +
          '<p class="hero-subtitle">Selectează disciplina pentru a parcurge simulări de quiz cu explicații din curs sau pentru a repeta toți termenii prin flashcards interactive.</p>' +
        '</div>' +
        '<div class="subjects-grid">' + cardsHtml + '</div>' +
      '</section>';

    // Event listeners pe cardurile de materii
    main.querySelectorAll("[data-subject-action]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var sId = btn.getAttribute("data-subject-id");
        var mode = btn.getAttribute("data-subject-action");
        openSubjectMode(sId, mode);
      });
    });

    main.querySelectorAll("[data-open-subject]").forEach(function (card) {
      card.addEventListener("click", function () {
        var sId = card.getAttribute("data-open-subject");
        openSubjectMode(sId, state.lastStudyMode);
      });
    });
  }

  // ================= VIEW 2: QUIZ ENGINE =================
  function getQuizDomains(subj) {
    var seen = {};
    var list = [];
    subj.quiz.forEach(function (q) {
      if (!seen[q.domain]) {
        seen[q.domain] = true;
        list.push(q.domain);
      }
    });
    return list;
  }

  function startNewQuizSession(preset, domain, customPool) {
    var subj = getCurrentSubject();
    state.quizPreset = preset || "20";
    state.quizDomain = domain || "all";

    var pool;
    if (Array.isArray(customPool) && customPool.length > 0) {
      pool = shuffleArray(customPool);
    } else {
      pool = subj.quiz.filter(function (q) {
        return state.quizDomain === "all" || q.domain === state.quizDomain;
      });
      pool = shuffleArray(pool);
      if (state.quizPreset === "10") pool = pool.slice(0, 10);
      else if (state.quizPreset === "20") pool = pool.slice(0, 20);
    }

    state.quizQuestions = pool;
    state.quizIndex = 0;
    state.quizSelectedOption = null;
    state.quizAnswered = false;
    state.quizScore = 0;
    state.quizHistory = [];
    state.quizFinished = false;

    syncTopNav();
    renderQuizView();
  }

  function selectQuizAnswer(optIdx) {
    if (state.quizAnswered || state.quizFinished) return;
    var currentQ = state.quizQuestions[state.quizIndex];
    if (!currentQ) return;

    var isCorrect = optIdx === currentQ.correctIndex;
    state.quizSelectedOption = optIdx;
    state.quizAnswered = true;
    if (isCorrect) state.quizScore += 1;

    state.quizHistory.push({
      question: currentQ,
      selectedIndex: optIdx,
      isCorrect: isCorrect
    });

    renderQuizView();
  }

  function nextQuizQuestion() {
    if (!state.quizAnswered) return;
    if (state.quizIndex + 1 < state.quizQuestions.length) {
      state.quizIndex += 1;
      state.quizSelectedOption = null;
      state.quizAnswered = false;
      renderQuizView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      state.quizFinished = true;
      var total = state.quizQuestions.length;
      var pct = total > 0 ? Math.round((state.quizScore / total) * 100) : 0;
      var prog = getSubjectProgress(state.subjectId);
      prog.quizzesTaken += 1;
      if (prog.bestQuizPct === null || pct > prog.bestQuizPct) {
        prog.bestQuizPct = pct;
      }
      saveProgress();
      renderQuizView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderQuizView() {
    var main = document.getElementById("app-main");
    var subj = getCurrentSubject();
    var domains = getQuizDomains(subj);

    var presets = [
      { id: "10", label: "Rapid · 10" },
      { id: "20", label: "Simulare Test · 20" },
      { id: "all", label: "Toate · " + subj.quiz.length }
    ];

    var presetPillsHtml = presets.map(function (p) {
      var active = state.quizPreset === p.id ? "is-active" : "";
      return '<button type="button" class="filter-pill ' + active + '" data-quiz-preset="' + p.id + '">' + escapeHtml(p.label) + '</button>';
    }).join("");

    var domainPillsHtml =
      '<button type="button" class="filter-pill ' + (state.quizDomain === "all" ? "is-active" : "") + '" data-quiz-domain="all">Toate domeniile</button>' +
      domains.map(function (d) {
        var active = state.quizDomain === d ? "is-active" : "";
        return '<button type="button" class="filter-pill ' + active + '" data-quiz-domain="' + escapeHtml(d) + '">' + escapeHtml(d) + '</button>';
      }).join("");

    if (state.quizFinished) {
      renderQuizSummary(main, subj, presetPillsHtml, domainPillsHtml);
      bindQuizFilterEvents(main);
      return;
    }

    var total = state.quizQuestions.length;
    var q = state.quizQuestions[state.quizIndex];
    var progressPct = total > 0 ? Math.round(((state.quizIndex + (state.quizAnswered ? 1 : 0)) / total) * 100) : 0;
    var letters = ["A", "B", "C", "D"];

    var optionsHtml = q.options.map(function (optText, idx) {
      var cls = "option-btn";
      if (state.quizAnswered) {
        if (idx === q.correctIndex) cls += " is-correct";
        else if (idx === state.quizSelectedOption) cls += " is-wrong";
      }
      return (
        '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '" ' + (state.quizAnswered ? "disabled" : "") + '>' +
          '<span class="option-btn__key">' + letters[idx] + '</span>' +
          '<span>' + formatRichText(optText) + '</span>' +
        '</button>'
      );
    }).join("");

    var codeHtml = q.code
      ? '<pre class="code-block"><code>' + highlightCpp(q.code) + '</code></pre>'
      : "";

    var explanationHtml = state.quizAnswered
      ? (
        '<div class="quiz-explanation">' +
          '<strong>' + (state.quizSelectedOption === q.correctIndex ? "Corect!" : "Răspuns corect: " + letters[q.correctIndex]) + '</strong> — ' +
          formatRichText(q.explanation) +
        '</div>'
      )
      : "";

    var isLast = state.quizIndex + 1 >= total;

    main.innerHTML =
      '<section class="view-fade">' +
        '<div class="section-head">' +
          '<div>' +
            '<div class="eyebrow">' + escapeHtml(subj.code) + ' · Evaluare grilă</div>' +
            '<h1 class="section-head__title">' + escapeHtml(subj.title) + '</h1>' +
          '</div>' +
          '<button type="button" id="btn-quiz-restart" class="btn">Amestecă &amp; Reîncepe</button>' +
        '</div>' +

        '<div class="quiz-config-bar">' +
          '<div class="pill-group">' + presetPillsHtml + '</div>' +
          '<div class="pill-group">' + domainPillsHtml + '</div>' +
        '</div>' +

        '<div class="quiz-status-row">' +
          '<span>Întrebarea <strong>' + (state.quizIndex + 1) + '</strong> din <strong>' + total + '</strong></span>' +
          '<span>Scor curent: <strong>' + state.quizScore + ' / ' + (state.quizIndex + (state.quizAnswered ? 1 : 0)) + '</strong></span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + progressPct + '%"></div></div>' +

        '<article class="quiz-card">' +
          '<div class="quiz-card__meta">' +
            '<span class="badge badge--accent">' + escapeHtml(q.conceptId) + '</span>' +
            '<span class="badge">' + escapeHtml(q.domain) + '</span>' +
            '<span class="badge">' + escapeHtml(q.source) + '</span>' +
          '</div>' +
          '<h2 class="quiz-card__question">' + formatRichText(q.question) + '</h2>' +
          codeHtml +
          '<div class="options-list">' + optionsHtml + '</div>' +
          explanationHtml +
          '<div class="quiz-footer">' +
            '<span class="kbd-hint">Taste rapide: 1–4 pentru răspuns · Enter pentru continuare</span>' +
            '<button type="button" id="btn-quiz-next" class="btn btn--primary" ' + (!state.quizAnswered ? "disabled" : "") + '>' +
              (isLast ? "Vezi rezultatul final" : "Următoarea întrebare →") +
            '</button>' +
          '</div>' +
        '</article>' +
      '</section>';

    bindQuizFilterEvents(main);

    main.querySelectorAll("[data-opt-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectQuizAnswer(parseInt(btn.getAttribute("data-opt-idx"), 10));
      });
    });

    var btnNext = document.getElementById("btn-quiz-next");
    if (btnNext) btnNext.addEventListener("click", nextQuizQuestion);
  }

  function renderQuizSummary(main, subj, presetPillsHtml, domainPillsHtml) {
    var total = state.quizQuestions.length;
    var pct = total > 0 ? Math.round((state.quizScore / total) * 100) : 0;
    var examPoints = total > 0 ? ((state.quizScore / total) * 20).toFixed(1) : "0.0";

    var byDomain = {};
    state.quizHistory.forEach(function (item) {
      var d = item.question.domain;
      if (!byDomain[d]) byDomain[d] = { ok: 0, total: 0 };
      byDomain[d].total += 1;
      if (item.isCorrect) byDomain[d].ok += 1;
    });

    var domainCards = Object.keys(byDomain).map(function (d) {
      var st = byDomain[d];
      return (
        '<div class="domain-stat">' +
          '<div class="domain-stat__name">' + escapeHtml(d) + '</div>' +
          '<div class="domain-stat__val">' + st.ok + ' / ' + st.total + ' corecte</div>' +
        '</div>'
      );
    }).join("");

    var mistakes = state.quizHistory.filter(function (h) { return !h.isCorrect; });
    var letters = ["A", "B", "C", "D"];

    var mistakesHtml = mistakes.length === 0
      ? '<p style="color:var(--success);font-weight:600;margin-top:20px;">Excelent! Ai răspuns corect la absolut toate întrebările din sesiune.</p>'
      : (
        '<div style="margin-top:34px;">' +
          '<h3 style="font-size:1.15rem;margin-bottom:16px;">Recapitulare întrebări greșite (' + mistakes.length + ')</h3>' +
          mistakes.map(function (m) {
            return (
              '<div class="quiz-explanation" style="margin-top:14px;">' +
                '<div style="margin-bottom:6px;"><span class="badge badge--accent">' + escapeHtml(m.question.conceptId) + '</span> <span class="badge">' + escapeHtml(m.question.source) + '</span></div>' +
                '<p style="margin:6px 0;color:var(--text-primary);font-weight:600;">' + formatRichText(m.question.question) + '</p>' +
                '<p style="margin:4px 0;color:var(--danger);">Ales: (' + letters[m.selectedIndex] + ') ' + formatRichText(m.question.options[m.selectedIndex]) + '</p>' +
                '<p style="margin:4px 0;color:var(--success);">Corect: (' + letters[m.question.correctIndex] + ') ' + formatRichText(m.question.options[m.question.correctIndex]) + '</p>' +
                '<p style="margin:8px 0 0;">' + formatRichText(m.question.explanation) + '</p>' +
              '</div>'
            );
          }).join("") +
        '</div>'
      );

    main.innerHTML =
      '<section class="view-fade">' +
        '<div class="quiz-config-bar">' +
          '<div class="pill-group">' + presetPillsHtml + '</div>' +
          '<div class="pill-group">' + domainPillsHtml + '</div>' +
        '</div>' +

        '<div class="summary-card">' +
          '<div class="eyebrow">Rezultat Sesiune · ' + escapeHtml(subj.code) + '</div>' +
          '<div class="summary-score">' + pct + '%</div>' +
          '<p class="hero-subtitle">Ai răspuns corect la <strong>' + state.quizScore + ' din ' + total + '</strong> întrebări (echivalent <strong>' + examPoints + ' / 20p</strong> la testul de POO).</p>' +

          '<div class="domain-breakdown">' + domainCards + '</div>' +

          '<div class="pill-group" style="gap:12px;">' +
            '<button type="button" id="btn-summary-new" class="btn btn--primary">Quiz nou (amestecat)</button>' +
            (mistakes.length > 0
              ? '<button type="button" id="btn-summary-mistakes" class="btn">Reia doar greșelile (' + mistakes.length + ')</button>'
              : '') +
            '<button type="button" id="btn-summary-fc" class="btn">Treci la Flashcards</button>' +
          '</div>' +

          mistakesHtml +
        '</div>' +
      '</section>';

    var btnNew = document.getElementById("btn-summary-new");
    if (btnNew) {
      btnNew.addEventListener("click", function () {
        startNewQuizSession(state.quizPreset === "mistakes" ? "20" : state.quizPreset, state.quizDomain);
      });
    }

    var btnMistakes = document.getElementById("btn-summary-mistakes");
    if (btnMistakes) {
      btnMistakes.addEventListener("click", function () {
        var mistakeQuestions = mistakes.map(function (m) { return m.question; });
        startNewQuizSession("mistakes", state.quizDomain, mistakeQuestions);
      });
    }

    var btnFc = document.getElementById("btn-summary-fc");
    if (btnFc) {
      btnFc.addEventListener("click", function () {
        openSubjectMode(state.subjectId, "flashcards");
      });
    }
  }

  function bindQuizFilterEvents(main) {
    var btnRestart = document.getElementById("btn-quiz-restart");
    if (btnRestart) {
      btnRestart.addEventListener("click", function () {
        startNewQuizSession(state.quizPreset === "mistakes" ? "20" : state.quizPreset, state.quizDomain);
      });
    }

    main.querySelectorAll("[data-quiz-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startNewQuizSession(btn.getAttribute("data-quiz-preset"), state.quizDomain);
      });
    });

    main.querySelectorAll("[data-quiz-domain]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dom = btn.getAttribute("data-quiz-domain");
        var preset = state.quizPreset === "mistakes" ? "20" : state.quizPreset;
        startNewQuizSession(preset, dom);
      });
    });
  }

  // ================= VIEW 3: FLASHCARDS ENGINE =================
  function getFlashcardCategories(subj) {
    var seen = {};
    var list = [];
    subj.flashcards.forEach(function (c) {
      if (!seen[c.category]) {
        seen[c.category] = true;
        list.push(c.category);
      }
    });
    return list;
  }

  function recomputeFlashcards(resetIdx) {
    var subj = getCurrentSubject();
    var prog = getSubjectProgress(subj.id);
    var q = state.fcSearch.trim().toLowerCase();

    state.fcFiltered = subj.flashcards.filter(function (card) {
      if (state.fcCategory !== "all" && card.category !== state.fcCategory) return false;
      if (state.fcOnlyUnmastered && prog.masteredCards[card.id]) return false;
      if (q) {
        var hay = (
          card.term + " " +
          card.conceptId + " " +
          card.definition + " " +
          card.category + " " +
          card.points.join(" ")
        ).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (resetIdx || state.fcIndex >= state.fcFiltered.length) {
      state.fcIndex = 0;
    }
    state.fcFlipped = false;
  }

  function renderFlashcardsView() {
    var main = document.getElementById("app-main");
    var subj = getCurrentSubject();
    var prog = getSubjectProgress(subj.id);
    var categories = getFlashcardCategories(subj);

    var totalAll = subj.flashcards.length;
    var masteredTotal = subj.flashcards.filter(function (c) {
      return !!prog.masteredCards[c.id];
    }).length;

    var catPillsHtml =
      '<button type="button" class="filter-pill ' + (state.fcCategory === "all" ? "is-active" : "") + '" data-fc-cat="all">Toți termenii (' + totalAll + ')</button>' +
      categories.map(function (cat) {
        var active = state.fcCategory === cat ? "is-active" : "";
        return '<button type="button" class="filter-pill ' + active + '" data-fc-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
      }).join("") +
      '<button type="button" class="filter-pill ' + (state.fcOnlyUnmastered ? "is-active" : "") + '" id="btn-fc-unmastered">Doar nerevizuite</button>';

    var bodyHtml = "";

    if (state.fcFiltered.length === 0) {
      bodyHtml =
        '<div class="empty-state">' +
          '<p style="font-size:1.08rem;font-weight:600;margin:0 0 8px;color:var(--text-primary);">Niciun flashcard nu corespunde filtrului curent.</p>' +
          '<p style="margin:0 0 18px;">Resetează filtrele pentru a revedea toți termenii din ' + escapeHtml(subj.code) + '.</p>' +
          '<button type="button" id="btn-fc-reset" class="btn btn--primary">Afișează toate cardurile</button>' +
        '</div>';
    } else if (state.fcDisplayMode === "grid") {
      bodyHtml =
        '<div class="fc-grid">' +
          state.fcFiltered.map(function (card, idx) {
            var isMastered = !!prog.masteredCards[card.id];
            return (
              '<article class="fc-mini-card" data-jump-card="' + idx + '">' +
                '<div>' +
                  '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
                    '<span class="badge badge--accent">' + escapeHtml(card.conceptId) + '</span>' +
                    (isMastered
                      ? '<span class="badge badge--success">Stăpânit ✓</span>'
                      : '<span class="badge">' + escapeHtml(card.category) + '</span>') +
                  '</div>' +
                  '<h3 class="fc-mini-card__title">' + escapeHtml(card.term) + '</h3>' +
                  '<p class="fc-mini-card__summary">' + escapeHtml(card.definition) + '</p>' +
                '</div>' +
                '<span style="font-size:0.78rem;color:var(--accent);font-weight:600;">Deschide cardul →</span>' +
              '</article>'
            );
          }).join("") +
        '</div>';
    } else {
      var card = state.fcFiltered[state.fcIndex];
      var isMastered = !!prog.masteredCards[card.id];
      var pointsHtml = card.points.map(function (pt) {
        return "<li>" + formatRichText(pt) + "</li>";
      }).join("");
      var codeHtml = card.code
        ? '<pre class="code-block" style="margin:8px 0;"><code>' + highlightCpp(card.code) + '</code></pre>'
        : "";
      var trapHtml = card.trap
        ? '<div class="fc-trap"><strong>Capcană de examen:</strong> ' + formatRichText(card.trap) + '</div>'
        : "";

      bodyHtml =
        '<div class="quiz-status-row">' +
          '<span>Cardul <strong>' + (state.fcIndex + 1) + '</strong> din <strong>' + state.fcFiltered.length + '</strong></span>' +
          '<span>Stăpânite total: <strong>' + masteredTotal + ' / ' + totalAll + '</strong></span>' +
        '</div>' +

        '<div class="fc-stage">' +
          '<div id="fc-active-card" class="fc-card ' + (state.fcFlipped ? "is-flipped" : "") + '" tabindex="0" role="button" aria-label="Întoarce flashcard">' +
            '<div class="fc-face fc-face--front">' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">' +
                '<span class="badge badge--accent">' + escapeHtml(card.conceptId) + '</span>' +
                '<span class="badge">' + escapeHtml(card.category) + '</span>' +
                '<span class="badge">' + escapeHtml(card.source) + '</span>' +
                (isMastered ? '<span class="badge badge--success">Stăpânit ✓</span>' : '') +
              '</div>' +
              '<div class="fc-front-center">' +
                '<h2 class="fc-term">' + escapeHtml(card.term) + '</h2>' +
                '<p class="fc-prompt">' + formatRichText(card.prompt) + '</p>' +
              '</div>' +
              '<div class="fc-flip-hint">Click pe card sau tasta Space pentru a vedea explicația completă</div>' +
            '</div>' +

            '<div class="fc-face fc-face--back">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
                '<h3 class="fc-back-title">' + escapeHtml(card.term) + '</h3>' +
                '<span class="badge">' + escapeHtml(card.conceptId) + ' · ' + escapeHtml(card.source) + '</span>' +
              '</div>' +
              '<p class="fc-def">' + formatRichText(card.definition) + '</p>' +
              '<ul class="fc-points">' + pointsHtml + '</ul>' +
              codeHtml +
              trapHtml +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="fc-deck-controls">' +
          '<div class="fc-nav-btns">' +
            '<button type="button" id="btn-fc-prev" class="btn" ' + (state.fcIndex === 0 ? "disabled" : "") + '>← Anterior</button>' +
            '<button type="button" id="btn-fc-flip" class="btn">Întoarce cardul</button>' +
            '<button type="button" id="btn-fc-next" class="btn" ' + (state.fcIndex + 1 >= state.fcFiltered.length ? "disabled" : "") + '>Următorul →</button>' +
          '</div>' +
          '<div class="fc-nav-btns">' +
            '<button type="button" id="btn-fc-review" class="btn">De revizuit</button>' +
            '<button type="button" id="btn-fc-master" class="btn btn--primary">' + (isMastered ? "Marcat: Știu ✓" : "Știu termenul ✓") + '</button>' +
          '</div>' +
        '</div>';
    }

    main.innerHTML =
      '<section class="view-fade">' +
        '<div class="section-head">' +
          '<div>' +
            '<div class="eyebrow">' + escapeHtml(subj.code) + ' · ' + totalAll + ' Termeni &amp; Concepte</div>' +
            '<h1 class="section-head__title">Flashcards ' + escapeHtml(subj.title) + '</h1>' +
          '</div>' +
          '<div class="fc-nav-btns">' +
            '<button type="button" id="btn-fc-shuffle" class="btn">Amestecă</button>' +
            '<button type="button" id="btn-fc-mode" class="btn">' +
              (state.fcDisplayMode === "deck" ? "Vezi toată grila (" + state.fcFiltered.length + ")" : "Mod Card 3D") +
            '</button>' +
          '</div>' +
        '</div>' +

        '<div class="controls-bar">' +
          '<div class="pill-group">' + catPillsHtml + '</div>' +
          '<input type="search" id="fc-search-input" class="search-input" placeholder="Caută termen (ex: VTABLE, SOLID, operator=)..." value="' + escapeHtml(state.fcSearch) + '" />' +
        '</div>' +

        bodyHtml +
      '</section>';

    bindFlashcardEvents(main);
  }

  function bindFlashcardEvents(main) {
    main.querySelectorAll("[data-fc-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.fcCategory = btn.getAttribute("data-fc-cat");
        recomputeFlashcards(true);
        renderFlashcardsView();
      });
    });

    var btnUnmastered = document.getElementById("btn-fc-unmastered");
    if (btnUnmastered) {
      btnUnmastered.addEventListener("click", function () {
        state.fcOnlyUnmastered = !state.fcOnlyUnmastered;
        recomputeFlashcards(true);
        renderFlashcardsView();
      });
    }

    var searchInput = document.getElementById("fc-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        var pos = e.target.selectionStart;
        state.fcSearch = e.target.value;
        recomputeFlashcards(true);
        renderFlashcardsView();
        var nextInput = document.getElementById("fc-search-input");
        if (nextInput) {
          nextInput.focus();
          try { nextInput.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    var btnMode = document.getElementById("btn-fc-mode");
    if (btnMode) {
      btnMode.addEventListener("click", function () {
        state.fcDisplayMode = state.fcDisplayMode === "deck" ? "grid" : "deck";
        renderFlashcardsView();
      });
    }

    var btnShuffle = document.getElementById("btn-fc-shuffle");
    if (btnShuffle) {
      btnShuffle.addEventListener("click", function () {
        state.fcFiltered = shuffleArray(state.fcFiltered);
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderFlashcardsView();
      });
    }

    var btnReset = document.getElementById("btn-fc-reset");
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        state.fcCategory = "all";
        state.fcOnlyUnmastered = false;
        state.fcSearch = "";
        recomputeFlashcards(true);
        renderFlashcardsView();
      });
    }

    main.querySelectorAll("[data-jump-card]").forEach(function (cardEl) {
      cardEl.addEventListener("click", function () {
        state.fcIndex = parseInt(cardEl.getAttribute("data-jump-card"), 10) || 0;
        state.fcDisplayMode = "deck";
        state.fcFlipped = false;
        renderFlashcardsView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    var activeCard = document.getElementById("fc-active-card");
    if (activeCard) {
      activeCard.addEventListener("click", function () {
        if (window.getSelection && window.getSelection().toString().length > 0) return;
        state.fcFlipped = !state.fcFlipped;
        activeCard.classList.toggle("is-flipped", state.fcFlipped);
      });
    }

    var btnFlip = document.getElementById("btn-fc-flip");
    if (btnFlip && activeCard) {
      btnFlip.addEventListener("click", function () {
        state.fcFlipped = !state.fcFlipped;
        activeCard.classList.toggle("is-flipped", state.fcFlipped);
      });
    }

    var btnPrev = document.getElementById("btn-fc-prev");
    if (btnPrev) {
      btnPrev.addEventListener("click", function () {
        if (state.fcIndex > 0) {
          state.fcIndex -= 1;
          state.fcFlipped = false;
          renderFlashcardsView();
        }
      });
    }

    var btnNext = document.getElementById("btn-fc-next");
    if (btnNext) {
      btnNext.addEventListener("click", function () {
        if (state.fcIndex + 1 < state.fcFiltered.length) {
          state.fcIndex += 1;
          state.fcFlipped = false;
          renderFlashcardsView();
        }
      });
    }

    var btnMaster = document.getElementById("btn-fc-master");
    if (btnMaster) {
      btnMaster.addEventListener("click", function () {
        var current = state.fcFiltered[state.fcIndex];
        if (!current) return;
        var prog = getSubjectProgress(state.subjectId);
        prog.masteredCards[current.id] = true;
        saveProgress();
        if (state.fcOnlyUnmastered) {
          recomputeFlashcards(false);
        } else if (state.fcIndex + 1 < state.fcFiltered.length) {
          state.fcIndex += 1;
        }
        state.fcFlipped = false;
        renderFlashcardsView();
      });
    }

    var btnReview = document.getElementById("btn-fc-review");
    if (btnReview) {
      btnReview.addEventListener("click", function () {
        var current = state.fcFiltered[state.fcIndex];
        if (!current) return;
        var prog = getSubjectProgress(state.subjectId);
        delete prog.masteredCards[current.id];
        saveProgress();
        if (state.fcIndex + 1 < state.fcFiltered.length) {
          state.fcIndex += 1;
        }
        state.fcFlipped = false;
        renderFlashcardsView();
      });
    }
  }

  // ================= SCURTĂTURI DE TASTATURĂ =================
  function bindGlobalEvents() {
    document.getElementById("btn-home").addEventListener("click", openHome);

    document.getElementById("tab-quiz").addEventListener("click", function () {
      openSubjectMode(state.subjectId, "quiz");
    });

    document.getElementById("tab-flashcards").addEventListener("click", function () {
      openSubjectMode(state.subjectId, "flashcards");
    });

    document.getElementById("btn-theme").addEventListener("click", function () {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });

    document.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
        return;
      }

      if (state.view === "quiz" && !state.quizFinished) {
        if (!state.quizAnswered && ["1", "2", "3", "4"].indexOf(e.key) !== -1) {
          selectQuizAnswer(parseInt(e.key, 10) - 1);
        } else if (state.quizAnswered && (e.key === "Enter" || e.key === "ArrowRight")) {
          e.preventDefault();
          nextQuizQuestion();
        }
      } else if (state.view === "flashcards" && state.fcDisplayMode === "deck" && state.fcFiltered.length > 0) {
        if (e.code === "Space") {
          e.preventDefault();
          var activeCard = document.getElementById("fc-active-card");
          if (activeCard) {
            state.fcFlipped = !state.fcFlipped;
            activeCard.classList.toggle("is-flipped", state.fcFlipped);
          }
        } else if (e.key === "ArrowRight" && state.fcIndex + 1 < state.fcFiltered.length) {
          state.fcIndex += 1;
          state.fcFlipped = false;
          renderFlashcardsView();
        } else if (e.key === "ArrowLeft" && state.fcIndex > 0) {
          state.fcIndex -= 1;
          state.fcFlipped = false;
          renderFlashcardsView();
        }
      }
    });
  }

  // ================= INIȚIALIZARE =================
  function init() {
    loadPersistedState();
    applyTheme(state.theme);
    bindGlobalEvents();
    openHome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
