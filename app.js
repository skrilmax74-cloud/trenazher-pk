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
    { key: 'pk_course_mod23', title: '23. Банковский голосовой симулятор звонков' }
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
    var cards = document.querySelectorAll('.card, .module-card');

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
        card.classList.add('done', 'completed');
        if (!badge) {
          badge = document.createElement('div');
          badge.className = 'status-badge';
          badge.style.cssText = 'margin-top:8px;font-size:12px;font-weight:600;color:#16a34a;';
          card.appendChild(badge);
        }
        var extra = (val !== 'done' && val !== 'true') ? ' (' + val + ')' : '';
        var timeStr = timeVal ? ' • ⏱ ' + timeVal : '';
        badge.textContent = '✅ Пройдено' + extra + timeStr;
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
          var info = (val !== 'done' && val !== 'true') ? ' — ' + val : '';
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
      if (!confirm('Сбросить весь прогресс, время и историю ошибок по всем 23 модулям?')) return;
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

/* === Универсальный трекер "Пройдено" + автоотправка отчёта для 6 спецтренажёров === */
(function() {
  var file = location.pathname.split("/").pop();
  var specialFiles = [
    "trenazher_goryachie_klavishi_chast3.html",
    "trenazher_skorost_pechati_chast4.html",
    "trenazher_slepaya_pechat_chast5.html",
    "trenazher_simulyator_crm_chast10.html",
    "trenazher_bank_simulyator_chast16.html",
    "trenazher_bank_golos_simulyator_chast23.html"
  ];
  if (specialFiles.indexOf(file) === -1) return;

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
    var text = endEl.innerText || "";
    var pctMatch = text.match(/(\d+)\s*%/);
    var fracMatch = text.match(/(\d+)\s*(?:из|\/)\s*(\d+)/);
    var pct = pctMatch ? parseInt(pctMatch[1], 10) : (fracMatch ? Math.round((+fracMatch[1] / +fracMatch[2]) * 100) : 100);
    var nameInput = document.querySelector("#studentName, #userName, input[placeholder*='имя' i]");
    var student = (nameInput && nameInput.value.trim()) || localStorage.getItem("pk_student_name") || "Ученик";

    try {
      var st = JSON.parse(localStorage.getItem("pk_theme") || "{}");
      st[file] = {
        title: document.title || file,
        pct: pct,
        score: fracMatch ? +fracMatch[1] : pct,
        total: fracMatch ? +fracMatch[2] : 100,
        timeSec: sec,
        passed: true,
        date: new Date().toLocaleDateString("ru-RU")
      };
      localStorage.setItem("pk_theme", JSON.stringify(st));
    } catch (e) {}

    if ("") {
      try {
        fetch("", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: "Отчёт: " + (document.title || file) + " (" + pct + "%)",
            Ученик: student,
            Модуль: document.title || file,
            Результат: pct + "%",
            Время_сек: sec,
            Детали: text.replace(/\s+/g, " ").trim().slice(0, 500)
          })
        });
      } catch (e) {}
    }
  }

  setInterval(checkFinish, 800);
})();

/* === Универсальный трекер "Пройдено" (pk_course_*) + автоотправка отчёта для 6 спецтренажёров === */
(function() {
  var file = location.pathname.split("/").pop();
  var keyMap = {
    "trenazher_goryachie_klavishi_chast3.html": "pk_course_hotkeys",
    "trenazher_skorost_pechati_chast4.html": "pk_course_speed",
    "trenazher_slepaya_pechat_chast5.html": "pk_course_blind",
    "trenazher_simulyator_crm_chast10.html": "pk_course_sim_crm",
    "trenazher_bank_simulyator_chast16.html": "pk_course_bank_sim",
    "trenazher_bank_golos_simulyator_chast23.html": "pk_course_bank_voice"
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
      fetch("https://web3forms.com", {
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


