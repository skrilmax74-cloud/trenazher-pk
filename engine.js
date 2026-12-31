(function(){
  if (window.MODULE_CONFIG && Array.isArray(window.MODULE_CONFIG.questions)) {
    window.MODULE_CONFIG.questions = window.MODULE_CONFIG.questions.map(function(q) {
      var list = q.options || q.opts || q.answers || q.variants || q.choices || [];
      var corr = ((q.correct !== undefined ? q.correct : q.ans) !== undefined) ? (q.correct !== undefined ? q.correct : q.ans) : ((q.answer !== undefined) ? q.answer : ((q.right !== undefined) ? q.right : (q.correctIndex !== undefined ? q.correctIndex : 0)));
      if (typeof corr === 'string' && list.indexOf(corr) !== -1) corr = list.indexOf(corr);
      return Object.assign({}, q, {
        question: q.question || q.q || q.text || q.title || '',
        options: list,
        opts: list,
        correct: corr,
        answer: corr,
        explanation: q.explanation || q.hint || q.comment || q.desc || ''
      });
    });
  }
})();
(function () {
  const WEB3FORMS_KEY = "f2b120c1-911b-4ae7-926f-308594c6d946";
  const LETTERS = ["А", "Б", "В", "Г", "Д", "Е"];

  const MODULES_META = [
    { key: "pk_course_mod1", title: "1. База ПК и Windows" },
    { key: "pk_course_mod7", title: "2. Установка и удаление ПО" },
    { key: "pk_course_mod6", title: "3. Продвинутый пользователь" },
    { key: "pk_course_mod2", title: "4. Практика Office (Excel и Word)" },
    { key: "pk_course_mod20", title: "5. Онлайн-созвоны и Контур.Толк" },
    { key: "pk_course_mod21", title: "6. Облачные диски (Яндекс и Google)" },
    { key: "pk_course_mod22", title: "7. Рабочие мессенджеры" },
    { key: "pk_course_mod3", title: "8. Горячие клавиши" },
    { key: "pk_course_mod4", title: "9. Скорость печати" },
    { key: "pk_course_mod5", title: "10. Слепая печать" },
    { key: "pk_course_mod8", title: "11. Работа в CRM и чат-поддержке" },
    { key: "pk_course_mod9", title: "12. Голосовая линия и звонки" },
    { key: "pk_course_mod10", title: "13. Симулятор: Чат + CRM (15 кейсов)" },
    { key: "pk_course_mod11", title: "14. Дебетовые карты и СБП" },
    { key: "pk_course_mod13", title: "15. Овердрафт и «Кубышка»" },
    { key: "pk_course_mod12", title: "16. Кредитные карты" },
    { key: "pk_course_mod14", title: "17. Вклады и накопительные счета" },
    { key: "pk_course_mod15", title: "18. Потребительские кредиты" },
    { key: "pk_course_mod17", title: "19. 115-ФЗ и финмониторинг (AML)" },
    { key: "pk_course_mod18", title: "20. ФССП и ФНС: аресты и блокировки" },
    { key: "pk_course_mod19", title: "21. Чарджбэк (Chargeback) и диспуты" },
    { key: "pk_course_mod16", title: "22. Банковский симулятор чата (18 кейсов)" },
    { key: "pk_course_mod23", title: "23. Банковский голосовой симулятор звонков" },
    { key: "pk_course_mod24", title: "24. Самозапрет на кредиты, период охлаждения и СБП" },
    { key: "pk_course_mod25", title: "25. Деэскалация конфликтов и работа с претензиями" },
    { key: "pk_course_mod26", title: "26. Практикум расчётов: кэшбэк, вклады и комиссии" },
    { key: "pk_course_mod27", title: "27. Итоговый экзамен (30 вопросов)" }
  ];

  const cfg = window.MODULE_CONFIG || {};
  const modKey = cfg.modKey || "pk_course_mod1";
  const wipKey = "pk_wip_" + modKey;
  const timeKey = modKey.replace("pk_course_", "pk_time_");
  const errKey = modKey.replace("pk_course_", "pk_errors_");
  const root = document.getElementById("app") || document.body;

  const rawQuestions = Array.isArray(cfg.questions) ? cfg.questions : [];
  const notes = Array.isArray(cfg.notes) ? cfg.notes : [];

  let state = {
    screen: "start",
    userName: localStorage.getItem("pk_user_name") || "",
    activeTab: 0,
    qIndex: 0,
    score: 0,
    selectedIdx: null,
    answered: false,
    shuffledQuestions: [],
    errors: [],
    elapsedSec: 0,
    timerStart: null
  };

  let timerInterval = null;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDuration(sec) {
    const sTotal = Math.max(1, Math.floor(sec || 0));
    const m = Math.floor(sTotal / 60);
    const s = sTotal % 60;
    if (m === 0) return s + " сек";
    return m + " мин " + (s < 10 ? "0" : "") + s + " сек";
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function prepareQuestions() {
    const prepared = rawQuestions.map(function (q) {
      const opts = Array.isArray(q.options) ? q.options : (Array.isArray(q.answers) ? q.answers : []);
      const rawCorr = (q.correct !== undefined ? q.correct : q.ans) !== undefined ? (q.correct !== undefined ? q.correct : q.ans) : (q.answer !== undefined ? q.answer : 0);
      const isMulti = Array.isArray(rawCorr);
      const mapped = opts.map(function (text, idx) {
        return { text: text, isCorrect: isMulti ? rawCorr.indexOf(idx) !== -1 : (idx === rawCorr) };
      });
      return {
        topic: q.topic || q.category || "",
        question: q.question || q.q || q.text || "",
        explanation: q.explanation || q.hint || q.feedback || "",
        isMulti: isMulti,
        options: shuffle(mapped)
      };
    });
    return shuffle(prepared);
  }

  function startTimer() {
    stopTimer();
    state.timerStart = Date.now();
    timerInterval = setInterval(function () {
      if (!document.hidden && state.timerStart) {
        const now = Date.now();
        state.elapsedSec += Math.floor((now - state.timerStart) / 1000);
        state.timerStart = now;
        saveWip();
      }
    }, 3000);
  }

  function stopTimer() {
    if (state.timerStart) {
      state.elapsedSec += Math.floor((Date.now() - state.timerStart) / 1000);
      state.timerStart = null;
    }
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function saveWip() {
    if (state.screen !== "quiz") return;
    try {
      localStorage.setItem(wipKey, JSON.stringify({
        userName: state.userName,
        qIndex: state.qIndex,
        score: state.score,
        shuffledQuestions: state.shuffledQuestions,
        errors: state.errors,
        elapsedSec: state.elapsedSec
      }));
    } catch (e) {}
  }

  function loadWip() {
    try {
      const raw = localStorage.getItem(wipKey);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function sendAutoReport(resultStr, formattedTime) {
    const meta = MODULES_META.find(function (m) { return m.key === modKey; });
    const modTitle = meta ? meta.title : (cfg.title || modKey);

    let doneCount = 0;
    const summaryLines = MODULES_META.map(function (m) {
      const val = localStorage.getItem(m.key);
      const tVal = localStorage.getItem(m.key.replace("pk_course_", "pk_time_"));
      if (val) {
        doneCount++;
        const info = (val !== "done" && val !== "true") ? " — " + val : "";
        const tInfo = tVal ? " (⏱ " + tVal + ")" : "";
        return "✅ " + m.title + info + tInfo;
      }
      return "⬜ " + m.title;
    });

    let errBlock = "Ошибок не допущено — все вопросы решены с первого раза! 🎉";
    if (state.errors.length > 0) {
      errBlock = state.errors.map(function (err, idx) {
        return (idx + 1) + ". Вопрос: " + err.question +
               "\n   ❌ Выбрано: " + err.chosen +
               (err.correct ? "\n   ✅ Верный ответ: " + err.correct : "");
      }).join("\n\n");
    }

    const who = state.userName ? ("Ученик: " + state.userName + "\n") : "";
    const fullReport =
      who +
      "Завершён модуль: " + modTitle + "\n" +
      "Результат: " + resultStr + "\n" +
      "Затраченное время: " + formattedTime + "\n" +
      "Общий прогресс курса: " + doneCount + " из " + MODULES_META.length +
      " (" + Math.round((doneCount / MODULES_META.length) * 100) + "%)\n\n" +
      "=== РАЗБОР ОШИБОК В ЭТОМ МОДУЛЕ ===\n" + errBlock + "\n\n" +
      "=== ОБЩАЯ СВОДКА ПО ВСЕМУ КУРСУ ===\n" + summaryLines.join("\n");

    try {
      try {
      const totalQ = state.shuffledQuestions.length; const pctNum = totalQ > 0 ? Math.round((state.score / totalQ) * 100) : 100;
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: state.userName || localStorage.getItem("pk_user_name") || "Ученик",
          module_key: modKey,
          module_title: modTitle,
          result_text: resultStr,
          score_pct: pctNum,
          duration_text: formattedTime,
          details_text: errBlock
        })
      }).catch(function() {});
    } catch (ex) {}

    fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Автоотчёт: " + modTitle + " (" + resultStr + ", " + formattedTime + ")",
          from_name: "Обучающий портал ПК",
          message: fullReport
        })
      }).catch(function () {});
    } catch (e) {}
  }

  function renderStart() {
    const wip = loadWip();
    const totalQ = rawQuestions.length;

    let wipHtml = "";
    if (wip && Array.isArray(wip.shuffledQuestions) && wip.shuffledQuestions.length > 0) {
      wipHtml = `
        <div class="pk-wip-banner">
          <div class="pk-wip-text">
            <strong>⏸️ Есть незавершённое прохождение</strong>
            <span>Вопрос ${wip.qIndex + 1} из ${wip.shuffledQuestions.length} • Баллы: ${wip.score}</span>
          </div>
          <div class="pk-wip-actions">
            <button type="button" class="pk-btn pk-btn-primary pk-btn-sm" id="btnResume">▶️ Продолжить</button>
            <button type="button" class="pk-btn pk-btn-secondary pk-btn-sm" id="btnDiscardWip">🔄 Заново</button>
          </div>
        </div>
      `;
    }

    let notesHtml = "";
    if (notes.length > 0) {
      const tabsButtons = notes.map(function (n, idx) {
        const cls = idx === state.activeTab ? "pk-tab-btn active" : "pk-tab-btn";
        return `<button type="button" class="${cls}" data-tab="${idx}">${esc(n.title || ("Раздел " + (idx + 1)))}</button>`;
      }).join("");

      const activeNote = notes[state.activeTab] || notes[0];
      notesHtml = `
        <div class="pk-notes-wrap">
          <div class="pk-tabs">${tabsButtons}</div>
          <div class="pk-tab-panel">${activeNote.html || esc(activeNote.text || "")}</div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="pk-card pk-animate-in">
        ${wipHtml}
        <div class="pk-badge">${esc(cfg.badge || "Мини-курс • Тест")}</div>
        <h1 class="pk-title">${esc(cfg.title || "Тренажёр")}</h1>
        <p class="pk-subtitle">${esc(cfg.subtitle || "Изучите материал и закрепите знания на практических вопросах.")}</p>
        ${notesHtml}
        <div class="pk-field">
          <label class="pk-label" for="pkNameInput">Твоё имя (для отчёта в конце):</label>
          <input class="pk-input" id="pkNameInput" type="text" placeholder="Например: Аня" value="${esc(state.userName)}">
        </div>
        <button type="button" class="pk-btn pk-btn-primary pk-btn-block" id="btnStart">
          Начать тест (${totalQ} вопросов) →
        </button>
        <a href="index.html" class="pk-btn pk-btn-secondary pk-btn-block">← Вернуться в главное меню</a>
      </div>
    `;

    root.querySelectorAll(".pk-tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTab = parseInt(btn.getAttribute("data-tab"), 10) || 0;
        renderStart();
      });
    });

    const nameInput = document.getElementById("pkNameInput");
    if (nameInput) {
      nameInput.addEventListener("input", function () {
        state.userName = nameInput.value.trim();
        localStorage.setItem("pk_user_name", state.userName);
      });
    }

    const btnStart = document.getElementById("btnStart");
    if (btnStart) {
      btnStart.addEventListener("click", function () {
        localStorage.removeItem(wipKey);
        state.shuffledQuestions = prepareQuestions();
        state.qIndex = 0;
        state.score = 0;
        state.selectedIdx = null;
        state.answered = false;
        state.errors = [];
        state.elapsedSec = 0;
        state.screen = "quiz";
        startTimer();
        saveWip();
        renderQuiz();
      });
    }

    const btnResume = document.getElementById("btnResume");
    if (btnResume && wip) {
      btnResume.addEventListener("click", function () {
        state.userName = wip.userName || state.userName;
        state.qIndex = wip.qIndex || 0;
        state.score = wip.score || 0;
        state.shuffledQuestions = wip.shuffledQuestions;
        state.errors = Array.isArray(wip.errors) ? wip.errors : [];
        state.elapsedSec = wip.elapsedSec || 0;
        state.selectedIdx = null;
        state.answered = false;
        state.screen = "quiz";
        startTimer();
        renderQuiz();
      });
    }

    const btnDiscard = document.getElementById("btnDiscardWip");
    if (btnDiscard) {
      btnDiscard.addEventListener("click", function () {
        localStorage.removeItem(wipKey);
        renderStart();
      });
    }
  }

  function renderQuiz() {
    const total = state.shuffledQuestions.length;
    if (total === 0) {
      root.innerHTML = `<div class="pk-card"><p>Вопросы для этого модуля не найдены.</p><a href="index.html" class="pk-btn pk-btn-secondary pk-btn-block">← В меню</a></div>`;
      return;
    }

    const q = state.shuffledQuestions[state.qIndex];
    const pct = Math.round(((state.qIndex + (state.answered ? 1 : 0)) / total) * 100);

    const isMulti = Boolean(q.isMulti);
    const selList = Array.isArray(state.selectedIdx) ? state.selectedIdx : (state.selectedIdx !== null ? [state.selectedIdx] : []);

    const optionsHtml = q.options.map(function (opt, idx) {
      let cls = "pk-option";
      const isChosen = selList.indexOf(idx) !== -1;
      if (state.answered) {
        if (opt.isCorrect) cls += " is-correct";
        else if (isChosen) cls += " is-wrong";
      } else if (isChosen) {
        cls += " is-selected";
      }

      return `
        <button type="button" class="${cls}" data-idx="${idx}" ${state.answered ? "disabled" : ""}>
          <span class="pk-option-letter">${LETTERS[idx] || (idx + 1)}</span>
          <span class="pk-option-text">${esc(opt.text)}</span>
        </button>
      `;
    }).join("");

    let feedbackHtml = "";
    if (state.answered) {
      const rightIndices = q.options.map(function (o, i) { return o.isCorrect ? i : -1; }).filter(function (i) { return i !== -1; });
      const sortedSel = selList.slice().sort(function (a, b) { return a - b; });
      const isOk = sortedSel.length === rightIndices.length && sortedSel.every(function (v, i) { return v === rightIndices[i]; });
      const fbCls = isOk ? "pk-feedback is-ok" : "pk-feedback is-err";
      const fbHead = isOk ? "✅ Верно!" : "❌ Не совсем так";
      const fbBody = q.explanation ? esc(q.explanation) : (isOk ? "Отличный ответ, двигаемся дальше." : "Обратите внимание на выделенные зелёным правильные варианты.");
      feedbackHtml = `
        <div class="${fbCls}">
          <strong>${fbHead}</strong>
          <p>${fbBody}</p>
        </div>
      `;
    }

    const actionLabel = !state.answered
      ? "Ответить"
      : (state.qIndex + 1 < total ? "Следующий вопрос →" : "Завершить тест ✓");

    const actionDisabled = !state.answered && selList.length === 0 ? "disabled" : "";
    const multiBadge = isMulti ? `<div style="font-size:13px;color:#60a5fa;font-weight:600;margin:-4px 0 12px;">☑ Можно выбрать несколько вариантов ответа</div>` : "";

    root.innerHTML = `
      <div class="pk-card pk-animate-in">
        <div class="pk-progress-bar"><div class="pk-progress-fill" style="width:${pct}%"></div></div>
        <div class="pk-quiz-meta">
          <span>Вопрос ${state.qIndex + 1} из ${total}${q.topic ? " • " + esc(q.topic) : ""}</span>
          <span>Баллы: ${state.score}</span>
        </div>
        <h2 class="pk-question">${esc(q.question)}</h2>
        ${multiBadge}
        <div class="pk-options">${optionsHtml}</div>
        ${feedbackHtml}
        <button type="button" class="pk-btn pk-btn-primary pk-btn-block" id="btnAction" ${actionDisabled}>
          ${actionLabel}
        </button>
        <button type="button" class="pk-btn pk-btn-secondary pk-btn-block" id="btnSaveExit">
          ← Сохранить и выйти в меню
        </button>
      </div>
    `;

    root.querySelectorAll(".pk-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.answered) return;
        const idx = parseInt(btn.getAttribute("data-idx"), 10);
        if (isMulti) {
          const cur = Array.isArray(state.selectedIdx) ? state.selectedIdx.slice() : [];
          const pos = cur.indexOf(idx);
          if (pos === -1) cur.push(idx);
          else cur.splice(pos, 1);
          state.selectedIdx = cur.length > 0 ? cur : null;
        } else {
          state.selectedIdx = idx;
        }
        renderQuiz();
      });
    });

    const btnAction = document.getElementById("btnAction");
    if (btnAction) {
      btnAction.addEventListener("click", function () {
        if (!state.answered) {
          if (selList.length === 0) return;
          state.answered = true;
          const rightIndices = q.options.map(function (o, i) { return o.isCorrect ? i : -1; }).filter(function (i) { return i !== -1; });
          const sortedSel = selList.slice().sort(function (a, b) { return a - b; });
          const isOk = sortedSel.length === rightIndices.length && sortedSel.every(function (v, i) { return v === rightIndices[i]; });
          if (isOk) {
            state.score++;
          } else {
            const chosenText = sortedSel.map(function (i) { return q.options[i].text; }).join("; ");
            const rightText = rightIndices.map(function (i) { return q.options[i].text; }).join("; ");
            state.errors.push({
              question: q.question,
              chosen: chosenText,
              correct: rightText
            });
          }
          saveWip();
          renderQuiz();
        } else {
          if (state.qIndex + 1 < total) {
            state.qIndex++;
            state.selectedIdx = null;
            state.answered = false;
            saveWip();
            renderQuiz();
          } else {
            finishQuiz();
          }
        }
      });
    }

    const btnSaveExit = document.getElementById("btnSaveExit");
    if (btnSaveExit) {
      btnSaveExit.addEventListener("click", function () {
        saveWip();
        stopTimer();
        window.location.href = "index.html";
      });
    }
  }

  function finishQuiz() {
    stopTimer();
    state.screen = "result";
    localStorage.removeItem(wipKey);

    const total = state.shuffledQuestions.length;
    const pct = total > 0 ? Math.round((state.score / total) * 100) : 100;
    const resultStr = state.score + " из " + total + " (" + pct + "%)";
    const formattedTime = formatDuration(state.elapsedSec);

    try {
      localStorage.setItem(modKey, resultStr);
      localStorage.setItem(timeKey, formattedTime);
      if (state.errors.length > 0) {
        localStorage.setItem(errKey, JSON.stringify(state.errors));
      } else {
        localStorage.removeItem(errKey);
      }
    } catch (e) {}

    sendAutoReport(resultStr, formattedTime);

    let errListHtml = `<div class="pk-feedback is-ok"><strong>🎉 Идеально! Ошибок не допущено.</strong></div>`;
    if (state.errors.length > 0) {
      const items = state.errors.map(function (err, idx) {
        return `
          <div class="pk-err-item">
            <div class="pk-err-q">${idx + 1}. ${esc(err.question)}</div>
            <div class="pk-err-bad">❌ Ваш ответ: ${esc(err.chosen)}</div>
            ${err.correct ? `<div class="pk-err-good">✅ Верный ответ: ${esc(err.correct)}</div>` : ""}
          </div>
        `;
      }).join("");
      errListHtml = `<div class="pk-err-list"><h3>Разбор допущенных ошибок (${state.errors.length}):</h3>${items}</div>`;
    }

    root.innerHTML = `
      <div class="pk-card pk-animate-in">
        <div class="pk-badge">Модуль завершён</div>
        <h1 class="pk-title">${pct >= 80 ? "Отличный результат!" : "Тест пройден"}</h1>
        <p class="pk-subtitle">${state.userName ? esc(state.userName) + ", результат" : "Результат"} сохранён в главном меню.</p>
        <div class="pk-stats-grid">
          <div class="pk-stat-box">
            <span class="pk-stat-val">${state.score} / ${total}</span>
            <span class="pk-stat-lbl">Верных ответов</span>
          </div>
          <div class="pk-stat-box">
            <span class="pk-stat-val">${pct}%</span>
            <span class="pk-stat-lbl">Точность</span>
          </div>
          <div class="pk-stat-box">
            <span class="pk-stat-val">${formattedTime}</span>
            <span class="pk-stat-lbl">Время</span>
          </div>
        </div>
        ${errListHtml}
        <button type="button" class="pk-btn pk-btn-primary pk-btn-block" id="btnRetry">🔄 Пройти ещё раз</button>
        <a href="index.html" class="pk-btn pk-btn-secondary pk-btn-block">← Вернуться в главное меню</a>
      </div>
    `;

    const btnRetry = document.getElementById("btnRetry");
    if (btnRetry) {
      btnRetry.addEventListener("click", function () {
        state.screen = "start";
        renderStart();
      });
    }
  }

  renderStart();
})();