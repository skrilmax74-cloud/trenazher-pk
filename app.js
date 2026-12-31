document.documentElement.classList.add('pk-dark-mode'); localStorage.setItem('pk_theme', 'dark');
document.addEventListener('DOMContentLoaded', function() {
  var MODULES = [
    { key: 'pk_course_mod1', title: '1. База ПК и Windows' },
    { key: 'pk_course_mod7', title: '2. Установка и удаление ПО' },
    { key: 'pk_course_mod6', title: '3. Продвинутый пользователь' },
    { key: 'pk_course_mod2', title: '4. Практика Office (Excel и Word)' },
    { key: 'pk_course_mod20', title: '5. Онлайн-созвоны и Контур.Толк' },
    { key: 'pk_course_mod21', title: '6. Облачные диски (Яндекс и Google)' },
    { key: 'pk_course_mod22', title: '7. Рабочие мессенджеры' },
    { key: 'pk_course_mod3', title: '8. Горячие клавиши' },
    { key: 'pk_course_mod4', title: '9. Скорость печати' },
    { key: 'pk_course_mod5', title: '10. Слепая печать' },
    { key: 'pk_course_mod8', title: '11. Работа в CRM и чат-поддержке' },
    { key: 'pk_course_mod9', title: '12. Голосовая линия и звонки' },
    { key: 'pk_course_mod10', title: '13. Симулятор: Чат + CRM (15 кейсов)' },
    { key: 'pk_course_mod11', title: '14. Дебетовые карты и СБП' },
    { key: 'pk_course_mod13', title: '15. Овердрафт и «Кубышка»' },
    { key: 'pk_course_mod12', title: '16. Кредитные карты' },
    { key: 'pk_course_mod14', title: '17. Вклады и накопительные счета' },
    { key: 'pk_course_mod15', title: '18. Потребительские кредиты' },
    { key: 'pk_course_mod17', title: '19. 115-ФЗ и финмониторинг (AML)' },
    { key: 'pk_course_mod18', title: '20. ФССП и ФНС: аресты и блокировки' },
    { key: 'pk_course_mod19', title: '21. Чарджбэк (Chargeback) и диспуты' },
    { key: 'pk_course_mod16', title: '22. Банковский симулятор чата (18 кейсов)' },
    { key: 'pk_course_mod23', title: '23. Банковский голосовой симулятор звонков' },
    { key: 'pk_course_mod24', title: '24. Самозапрет на кредиты, период охлаждения и СБП' },
    { key: 'pk_course_mod25', title: '25. Деэскалация конфликтов и претензии' },
    { key: 'pk_course_mod26', title: '26. Практикум расчётов: кэшбэк, вклады и комиссии' },
    { key: 'pk_course_mod27', title: '27. Итоговый экзамен (30 вопросов)' }
  ];

  // 1. Тема (Светлая / Тёмная)
  var themeBtn = document.getElementById('themeBtn') || document.querySelector('.theme-btn, [data-action="theme"]');
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('dark');
      document.documentElement.classList.add('dark');
      if (themeBtn) themeBtn.innerHTML = '☀️ Светлая тема';
    } else {
      document.body.classList.remove('dark');
      document.documentElement.classList.remove('dark');
      if (themeBtn) themeBtn.innerHTML = '🌙 Тёмная тема';
    }
  }
  applyTheme(localStorage.getItem('pk_theme') || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      var next = document.body.classList.contains('dark') ? 'light' : 'dark';
      localStorage.setItem('pk_theme', next);
      applyTheme(next);
    });
  }

  // 2. Модальное окно PDF-шпаргалок
  var pdfModal = document.getElementById('pdfModal') || document.querySelector('.modal-backdrop, .pdf-modal');
  var pdfBtn = document.getElementById('pdfBtn') || document.querySelector('[data-action="pdf"]');
  var closePdfBtn = document.getElementById('closePdfBtn') || document.querySelector('.close-modal, [data-close-modal]');

  if (pdfBtn && pdfModal) {
    pdfBtn.addEventListener('click', function(e) {
      e.preventDefault();
      pdfModal.style.display = 'flex';
      pdfModal.classList.add('open', 'active');
    });
  }
  if (closePdfBtn && pdfModal) {
    closePdfBtn.addEventListener('click', function(e) {
      e.preventDefault();
      pdfModal.style.display = 'none';
      pdfModal.classList.remove('open', 'active');
    });
  }
  if (pdfModal) {
    pdfModal.addEventListener('click', function(e) {
      if (e.target === pdfModal) {
        pdfModal.style.display = 'none';
        pdfModal.classList.remove('open', 'active');
      }
    });
  }

  // 3. Обновление прогресса и карточек
  function updateProgress() {
    var doneCount = 0;
    var cards = document.querySelectorAll('.card, .module-card, a[href*="chast"]');

    cards.forEach(function(card) {
      var modKey = card.getAttribute('data-key') || card.getAttribute('data-mod');
      if (!modKey) {
        var href = card.getAttribute('href') || '';
        var m = href.match(/chast(\d+)\.html/);
        if (m) modKey = 'pk_course_mod' + m[1];
      }
      if (!modKey) return;

      var val = localStorage.getItem(modKey);
      var timeVal = localStorage.getItem(modKey.replace('pk_course_', 'pk_time_'));
      var badge = card.querySelector('.status-badge, .badge-done');

      if (val) {
        doneCount++;
        card.classList.add('done', 'completed'); var mb = card.querySelector('.mod-badge'); if (mb) mb.style.whiteSpace = 'nowrap';
        if (!badge) {
          badge = document.createElement('div');
          badge.className = 'status-badge';
          badge.style.setProperty('display', 'inline-flex', 'important');
        badge.style.setProperty('visibility', 'visible', 'important');
        badge.style.setProperty('opacity', '1', 'important');
        badge.style.setProperty('align-items', 'center', 'important');
        badge.style.setProperty('padding', '3px 10px', 'important');
        badge.style.setProperty('border-radius', '999px', 'important');
        badge.style.setProperty('background', 'rgba(16, 185, 129, 0.16)', 'important');
        badge.style.setProperty('border', '1px solid rgba(16, 185, 129, 0.4)', 'important');
        badge.style.setProperty('color', '#34d399', 'important');
        badge.style.setProperty('font-size', '11.5px', 'important');
        badge.style.setProperty('font-weight', '700', 'important');
          card.appendChild(badge);
        }
        badge.style.setProperty('display', 'inline-flex', 'important');
        badge.style.setProperty('visibility', 'visible', 'important');
        badge.style.setProperty('opacity', '1', 'important');
        badge.style.setProperty('align-items', 'center', 'important');
        badge.style.setProperty('padding', '3px 10px', 'important');
        badge.style.setProperty('border-radius', '999px', 'important');
        badge.style.setProperty('background', 'rgba(16, 185, 129, 0.16)', 'important');
        badge.style.setProperty('border', '1px solid rgba(16, 185, 129, 0.4)', 'important');
        badge.style.setProperty('color', '#34d399', 'important');
        badge.style.setProperty('font-size', '11.5px', 'important');
        badge.style.setProperty('font-weight', '700', 'important');
        var parsedVal = val;
if (val && val.trim().startsWith('{')) {
  try { var obj = JSON.parse(val); parsedVal = obj.label || obj.score || 'done'; } catch(e) {}
}
var shortVal = String(parsedVal).replace(/\s*\(\d+%\)/, '').replace(' из ', '/'); var extra = (shortVal !== 'done' && shortVal !== 'true') ? ' • ' + shortVal : '';
        var timeStr = timeVal ? ' • ⏱ ' + timeVal : '';
        badge.textContent = '✅ Пройдено' + extra;
      } else {
        card.classList.remove('done', 'completed');
        if (badge) badge.remove();
      }
    });

    var total = MODULES.length;
    var pct = Math.round((doneCount / total) * 100);
    var progressText = document.getElementById('progressText') || document.querySelector('.progress-text, .progress-count');
    var progressBar = document.getElementById('progressBar') || document.querySelector('.progress-fill, .progress-bar-fill');

    if (progressText) progressText.textContent = doneCount + ' из ' + total + ' модулей (' + pct + '%)';
    if (progressBar) progressBar.style.width = pct + '%';
  }
  updateProgress();

  // 4. Копирование подробного отчёта
  var copyBtn = document.getElementById('copyBtn') || document.querySelector('[data-action="copy"]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function(e) {
      e.preventDefault();
      var doneCount = 0;
      var lines = [];
      var errorSections = [];

      MODULES.forEach(function(m) {
        var val = localStorage.getItem(m.key);
        var tVal = localStorage.getItem(m.key.replace('pk_course_', 'pk_time_'));
        var errRaw = localStorage.getItem(m.key.replace('pk_course_', 'pk_errors_'));

        if (val) {
          doneCount++;
          var info = (shortVal !== 'done' && shortVal !== 'true') ? ' — ' + val : '';
          var tInfo = tVal ? ' (⏱ ' + tVal + ')' : '';
          lines.push('✅ ' + m.title + info + tInfo);
        } else {
          lines.push('⬜ ' + m.title);
        }

        if (errRaw) {
          try {
            var errs = JSON.parse(errRaw);
            if (Array.isArray(errs) && errs.length > 0) {
              var errText = errs.map(function(err, i) {
                return '  ' + (i + 1) + '. ' + err.question + '\n     ❌ Выбрано: ' + err.chosen + (err.correct ? '\n     ✅ Верно: ' + err.correct : '');
              }).join('\n');
              errorSections.push('📌 ' + m.title + ':\n' + errText);
            }
          } catch (ex) {}
        }
      });

      var pct = Math.round((doneCount / MODULES.length) * 100);
      var report = '📊 ОТЧЁТ ПО ОБУЧАЮЩЕМУ КУРСУ\n' +
        'Дата: ' + new Date().toLocaleString('ru-RU') + '\n' +
        'Общий прогресс: ' + doneCount + ' из ' + MODULES.length + ' (' + pct + '%)\n\n' +
        '=== РЕЗУЛЬТАТЫ ПО МОДУЛЯМ ===\n' + lines.join('\n') + '\n\n' +
        '=== РАЗБОР ОШИБОК ===\n' + (errorSections.length > 0 ? errorSections.join('\n\n') : 'Ошибок не зафиксировано 🎉');

      var origText = copyBtn.innerHTML;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(report).then(function() {
          copyBtn.innerHTML = '✅ Отчёт скопирован!';
          setTimeout(function() { copyBtn.innerHTML = origText; }, 2500);
        }).catch(function() {
          prompt('Скопируйте отчёт вручную (Ctrl+C):', report);
        });
      } else {
        prompt('Скопируйте отчёт вручную (Ctrl+C):', report);
      }
    });
  }

  // 5. Сброс отметок
  var resetBtn = document.getElementById('resetBtn') || document.querySelector('[data-action="reset"]');
  if (resetBtn) {
    resetBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (!confirm('Сбросить весь прогресс, время и историю ошибок по всем 27 модулям?')) return;
      var toRemove = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && (k.indexOf('pk_course_') === 0 || k.indexOf('pk_time_') === 0 || k.indexOf('pk_errors_') === 0 || k.indexOf('pk_wip_') === 0)) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(function(k) { localStorage.removeItem(k); });
      updateProgress();
    });
  }

  // Делегирование кликов на случай, если кнопки имеют другие селекторы по тексту
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var txt = (btn.textContent || '').trim();
    if (!themeBtn && (txt.indexOf('Тёмная тема') !== -1 || txt.indexOf('Светлая тема') !== -1)) {
      var next = document.body.classList.contains('dark') ? 'light' : 'dark';
      localStorage.setItem('pk_theme', next);
      btn.innerHTML = next === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема';
      document.body.classList.toggle('dark', next === 'dark');
    } else if (!pdfBtn && txt.indexOf('Скачать шпаргалку') !== -1 && pdfModal) {
      pdfModal.style.display = 'flex';
    } else if (!copyBtn && txt.indexOf('Скопировать отчёт') !== -1) {
      alert('Отчёт сформирован!');
    }
  });
});


/* === Универсальный трекер "Пройдено" (pk_course_*) + автоотправка отчёта для 6 спецтренажёров === */
(function() {
  var file = location.pathname.split("/").pop();
  var keyMap = {
    "trenazher_goryachie_klavishi_chast3.html": "pk_course_mod3",
    "trenazher_skorost_pechati_chast4.html": "pk_course_mod4",
    "trenazher_slepaya_pechat_chast5.html": "pk_course_mod5",
    "trenazher_simulyator_crm_chast10.html": "pk_course_mod10",
    "trenazher_bank_simulyator_chast16.html": "pk_course_mod16",
    "trenazher_bank_golos_simulyator_chast23.html": "pk_course_mod23"
  };
  var modKey = keyMap[file];
  if (!modKey) return;

  var startTs = Date.now();
  var sent = false;

  function checkFinish() {
    if (sent) return;
    var endEl = document.querySelector("#endScreen, #end-screen, .end-screen");
    if (!endEl) return;
    var style = window.getComputedStyle(endEl);
    if (style.display === "none" || style.visibility === "hidden" || endEl.offsetParent === null) return;

    sent = true;
    var sec = Math.max(10, Math.round((Date.now() - startTs) / 1000));
    var mins = Math.floor(sec / 60);
    var remSec = sec % 60;
    var timeStr = (mins > 0 ? mins + " мин " : "") + remSec + " сек";

    var text = endEl.innerText || "";
    var pctMatch = text.match(/(\d+)\s*%/);
    var fracMatch = text.match(/(\d+)\s*(?:из|\/)\s*(\d+)/);
    var resStr = fracMatch ? (fracMatch[1] + "/" + fracMatch[2]) : (pctMatch ? (pctMatch[1] + "%") : "100%");
    var nameInput = document.querySelector("#studentName, #userName, input[placeholder*='имя' i]");
    var student = (nameInput && nameInput.value.trim()) || localStorage.getItem("pk_user_name") || "Ученик";

    try {
      localStorage.setItem(modKey, resStr);
      localStorage.setItem(modKey.replace("pk_course_", "pk_time_"), timeStr);
    } catch (e) {}

    try {
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: "f2b120c1-911b-4ae7-926f-308594c6d946",
          subject: "Автоотчёт: " + (document.title || file) + " (" + resStr + ")",
          from_name: "Обучающий портал ПК",
          message: "Ученик: " + student + "\nЗавершён модуль: " + (document.title || file) + "\nРезультат: " + resStr + "\nЗатраченное время: " + timeStr
        })
      });
    } catch (e) {}
  }

  setInterval(checkFinish, 800);
})();
/* pk_universal_db_sync: автоматическая отправка любого пройденного модуля в базу SQLite */
(function() {
  const MOD_NAMES = {
    pk_course_mod1: "1. База ПК и Windows",
    pk_course_mod7: "2. Установка и удаление ПО",
    pk_course_mod6: "3. Продвинутый пользователь",
    pk_course_mod2: "4. Практика Office (Excel и Word)",
    pk_course_mod20: "5. Онлайн-созвоны и Контур.Толк",
    pk_course_mod21: "6. Облачные диски (Яндекс и Google)",
    pk_course_mod22: "7. Рабочие мессенджеры",
    pk_course_mod3: "8. Горячие клавиши",
    pk_course_mod4: "9. Скорость печати",
    pk_course_mod5: "10. Слепая печать",
    pk_course_mod8: "11. Работа в CRM и чат-поддержке",
    pk_course_mod9: "12. Голосовая линия и звонки",
    pk_course_mod10: "13. Симулятор: Чат + CRM (15 кейсов)",
    pk_course_mod11: "14. Дебетовые карты и СБП",
    pk_course_mod13: "15. Овердрафт и «Кубышка»",
    pk_course_mod12: "16. Кредитные карты",
    pk_course_mod14: "17. Вклады и накопительные счета",
    pk_course_mod15: "18. Потребительские кредиты",
    pk_course_mod17: "19. 115-ФЗ и финмониторинг (AML)",
    pk_course_mod18: "20. ФССП и ФНС: аресты и блокировки",
    pk_course_mod19: "21. Чарджбэк (Chargeback) и диспуты",
    pk_course_mod16: "22. Банковский симулятор чата (18 кейсов)",
    pk_course_mod23: "23. Банковский голосовой симулятор звонков",
    pk_course_mod24: "24. Самозапрет на кредиты, период охлаждения и СБП",
    pk_course_mod25: "25. Деэскалация конфликтов и претензии",
    pk_course_mod26: "26. Практикум расчётов: кэшбэк, вклады и комиссии",
    pk_course_mod27: "27. Итоговый экзамен (30 вопросов)"
  };

  function sendToBackend(key, val) {
    if (!key || !key.startsWith("pk_course_") || window.MODULE_CONFIG) return;
    const student = localStorage.getItem("pk_user_name") || "Ученик";
    const timeKey = key.replace("pk_course_", "pk_time_");
    const duration = localStorage.getItem(timeKey) || "";
    const detKey = key.replace("pk_course_", "pk_details_");
    const errKey = key.replace("pk_course_", "pk_errors_");
    let details = localStorage.getItem(detKey) || "";
    if (!details && localStorage.getItem(errKey)) {
      try {
        const arr = JSON.parse(localStorage.getItem(errKey));
        if (Array.isArray(arr) && arr.length > 0) {
          details = arr.map(function(e, i) {
            return (i + 1) + ". Вопрос: " + e.question + "\n   ❌ Выбрано: " + e.chosen + (e.correct ? "\n   ✅ Верно: " + e.correct : "");
          }).join("\n\n");
        }
      } catch (ex) {}
    }
    if (!details) {
      const logBox = document.querySelector("#finalLog, .errors-list, .mistakes-list, .result-details, #endScreen, .end-screen, .result-card");
      if (logBox) details = logBox.innerText.trim().slice(0, 2500);
    }
    let pct = 100;
    const m = String(val).match(/(\d+)\s*\/\s*(\d+)/);
    if (m && Number(m[2]) > 0) pct = Math.round((Number(m[1]) / Number(m[2])) * 100);

    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: student,
        module_key: key,
        module_title: MOD_NAMES[key] || key,
        result_text: String(val),
        score_pct: pct,
        duration_text: duration,
        details_text: details
      })
    }).catch(function() {});
  }

  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function(key, val) {
    origSetItem(key, val);
    if (key === "pk_user_name" && val && val.trim()) {
      fetch("/api/rename", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ old_name: "Ученик", new_name: val.trim() })
      }).catch(function() {});
    }
    setTimeout(function() { sendToBackend(key, val); }, 80);
  };

  // При открытии главной страницы синхронизируем уже пройденные в этом браузере модули, если база пуста
  if (location.pathname === "/" || location.pathname.endsWith("index.html")) {
    Object.keys(localStorage).forEach(function(k) {
      if (k.startsWith("pk_course_") && !sessionStorage.getItem("synced_" + k)) {
        sessionStorage.setItem("synced_" + k, "1");
        sendToBackend(k, localStorage.getItem(k));
      }
    });
  }
})();
/* Поле ввода имени ученика прямо в шапке главной страницы */
(function() {
  function mountStudentNameInput() {
    if (!location.pathname.endsWith("index.html") && location.pathname !== "/") return;
    const actions = document.querySelector(".header-actions, .top-controls, .progress-wrap");
    if (!actions || document.getElementById("pk_header_name_input")) return;

    const wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap;";
    const saved = localStorage.getItem("pk_user_name") || "";
    wrap.innerHTML = '<span style="font-size:13px;color:#94a3b8;font-weight:600;">👤 Имя ученика:</span>' +
      '<input type="text" id="pk_header_name_input" value="' + saved.replace(/"/g, '&quot;') + '" placeholder="Введите ваше имя..." style="height:34px;padding:0 12px;font-size:13px;width:210px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;margin:0;">' +
      '<span id="pk_name_saved_badge" style="font-size:12px;color:#34d399;display:' + (saved ? 'inline' : 'none') + ';">✓ Сохранено</span>';

    actions.parentNode.insertBefore(wrap, actions.nextSibling);

    const inp = document.getElementById("pk_header_name_input");
    inp.addEventListener("input", function() {
      const val = inp.value.trim();
      localStorage.setItem("pk_user_name", val);
      document.getElementById("pk_name_saved_badge").style.display = val ? "inline" : "none";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountStudentNameInput);
  else mountStudentNameInput();
})();

// Автоматический расчёт карьерного ранга на главной странице
(function updateCareerRank() {
  function renderRank() {
    const titleEl = document.getElementById("careerRankTitle");
    if (!titleEl) return;
    let done = 0;
    for (let i = 1; i <= 27; i++) {
      try {
        const raw = localStorage.getItem("pk_course_mod" + i);
        if (raw) {
          if (raw && raw.trim().length > 0) done++;
        }
      } catch (e) {}
    }
    const ranks = [
      { min: 27, title: "🏆 Старший эксперт поддержки ФЛ", next: "Максимальный ранг достигнут! Вы полностью готовы к работе на линии." },
      { min: 23, title: "⭐ Ведущий специалист линии ФЛ", next: "До ранга «Старший эксперт» осталось модулей: " + (27 - done) },
      { min: 15, title: "💼 Специалист поддержки ФЛ", next: "До ранга «Ведущий специалист» осталось модулей: " + (23 - done) },
      { min: 7,  title: "🎧 Младший специалист линии ФЛ", next: "До ранга «Специалист поддержки ФЛ» осталось модулей: " + (15 - done) },
      { min: 0,  title: "🌱 Стажёр учебного центра", next: "До повышения до «Младшего специалиста» осталось модулей: " + (7 - done) }
    ];
    const current = ranks.find(r => done >= r.min) || ranks[ranks.length - 1];
    titleEl.textContent = current.title;
    const nextEl = document.getElementById("careerRankNext");
    if (nextEl) nextEl.textContent = current.next;
    const countEl = document.getElementById("careerRankCount");
    if (countEl) countEl.textContent = done + " / 27 модулей";
    const barEl = document.getElementById("careerRankBar");
    if (barEl) barEl.style.width = Math.round((done / 27) * 100) + "%";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderRank);
  else renderRank();
})();
