// fab.js — FAB товчнууд, Зээлийн тооцоолуур (Khan Bank style)

(function () {

  // ── 1. INJECT HTML INTO BODY ─────────────────────────────────

  function injectFAB() {
    if (document.getElementById('fabStack')) return;

    var s = document.createElement('style');
    s.textContent = [
      '.fab-stack{position:fixed;bottom:28px;right:24px;z-index:9998;display:flex;flex-direction:column;gap:12px;align-items:flex-end;}',
      '.fab-item{position:relative;display:flex;align-items:center;}',
      '.fab-tooltip{position:absolute;right:calc(100% + 12px);background:#1a1c1e;color:#fff;padding:6px 14px;border-radius:8px;font-size:13px;font-weight:600;font-family:\'Plus Jakarta Sans\',sans-serif;white-space:nowrap;pointer-events:none;opacity:0;transform:translateX(6px);transition:opacity .18s,transform .18s;}',
      'html.dark .fab-tooltip{background:#2a2a2a;}',
      '.fab-tooltip::after{content:\'\';position:absolute;left:100%;top:50%;transform:translateY(-50%);border:5px solid transparent;border-left-color:#1a1c1e;}',
      'html.dark .fab-tooltip::after{border-left-color:#2a2a2a;}',
      '.fab-item:hover .fab-tooltip{opacity:1;transform:translateX(0);}',
      '.fab-btn{width:48px;height:48px;border-radius:50%;background:var(--primary);color:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(0,94,38,.35);transition:transform .18s,box-shadow .18s;position:relative;}',
      'html.dark .fab-btn{color:#000;}',
      '.fab-btn:hover{transform:scale(1.08);}',
      '.fab-btn .material-symbols-outlined{font-size:22px;}',
      '.fab-btn::before{content:\'\';position:absolute;inset:0;border-radius:50%;background:var(--primary);opacity:.3;animation:fabPulse 2.2s ease-out infinite;}',
      '@keyframes fabPulse{0%{transform:scale(1);opacity:.3;}70%{transform:scale(1.75);opacity:0;}100%{transform:scale(1.75);opacity:0;}}',
      '.fab-scroll::before{display:none;}',

      '.fab-calc-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;}',
      '.fab-calc-overlay.open{display:flex;}',
      '.fab-calc-modal{background:var(--bg-surface);border:1px solid var(--border);border-radius:16px;width:min(680px,95vw);max-height:90vh;overflow-y:auto;box-shadow:0 24px 64px rgba(0,0,0,.22);animation:calcIn .24s ease;}',
      '@keyframes calcIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}',
      'html.dark .fab-calc-modal{box-shadow:0 24px 64px rgba(0,0,0,.55);}',
      '.calc-modal-hdr{display:flex;align-items:center;justify-content:space-between;padding:20px 24px 0;}',
      '.calc-modal-hdr h2{font-size:17px;font-weight:700;font-family:\'Inter\',\'Plus Jakarta Sans\',sans-serif;display:flex;align-items:center;gap:8px;}',
      '.calc-close-btn{width:32px;height:32px;border-radius:50%;background:var(--bg-container);border:1px solid var(--border);cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--text-muted);}',
      '.calc-close-btn:hover{background:var(--bg-low);}',
      '.calc-method-row{display:flex;gap:0;margin:16px 24px 0;border:1.5px solid var(--border);border-radius:8px;overflow:hidden;}',
      '.calc-method-btn{flex:1;padding:11px;font-size:13px;font-weight:600;font-family:\'Inter\',sans-serif;border:none;background:transparent;cursor:pointer;color:var(--text-muted);transition:all .15s;}',
      '.calc-method-btn.active{background:var(--primary);color:#fff;}',
      'html.dark .calc-method-btn.active{color:#000;}',
      '.calc-inputs{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 24px;}',
      '@media(max-width:480px){.calc-inputs{grid-template-columns:1fr;}}',
      '.calc-input-group{display:flex;flex-direction:column;gap:5px;}',
      '.calc-input-group label{font-size:12px;font-weight:700;color:var(--text-muted);font-family:\'JetBrains Mono\',monospace;letter-spacing:.04em;text-transform:uppercase;}',
      '.calc-stepper{display:flex;align-items:center;border:1.5px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg-surface);}',
      '.calc-step-btn{width:42px;height:42px;border:none;background:var(--bg-low);cursor:pointer;font-size:20px;font-weight:300;color:var(--text-muted);display:flex;align-items:center;justify-content:center;transition:background .15s;flex-shrink:0;}',
      '.calc-step-btn:hover{background:var(--bg-container);color:var(--primary);}',
      '.calc-step-input{flex:1;border:none;background:transparent;text-align:center;font-size:15px;font-weight:600;color:var(--text);font-family:\'Inter\',\'Plus Jakarta Sans\',sans-serif;outline:none;min-width:0;padding:0 8px;}',
      '.calc-date-input{width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:8px;background:var(--bg-surface);color:var(--text);font-size:14px;font-family:\'Plus Jakarta Sans\',sans-serif;outline:none;}',
      '.calc-date-input:focus{border-color:var(--primary);}',
      '.calc-summary{display:grid;grid-template-columns:1fr 1fr;gap:0;margin:0 24px;border:1px solid var(--border);border-radius:10px;overflow:hidden;}',
      '.calc-summary-item{padding:16px 20px;display:flex;flex-direction:column;gap:3px;}',
      '.calc-summary-item:first-child{border-right:1px solid var(--border);}',
      '.calc-summary-label{font-size:12px;color:var(--text-muted);font-family:\'Inter\',sans-serif;margin-bottom:4px;}',
      '.calc-summary-value{font-size:26px;font-weight:800;color:var(--text);font-family:\'Inter\',\'Plus Jakarta Sans\',sans-serif;letter-spacing:-.02em;}',
      '.calc-table-wrap{margin:16px 24px 24px;border:1px solid var(--border);border-radius:10px;overflow:auto;max-height:260px;}',
      '.calc-table{width:100%;border-collapse:collapse;min-width:560px;font-size:13px;}',
      '.calc-table th{background:var(--primary);color:#fff;padding:10px 14px;text-align:left;font-weight:600;font-family:\'Inter\',sans-serif;font-size:12px;letter-spacing:.02em;position:sticky;top:0;}',
      'html.dark .calc-table th{color:#000;}',
      '.calc-table td{padding:10px 14px;border-bottom:1px solid var(--border);font-family:\'Inter\',sans-serif;font-size:13px;}',
      '.calc-table tr:last-child td{border-bottom:none;}',
      '.calc-table tbody tr:hover{background:var(--bg-low);}',
      '.calc-table .total-row td{font-weight:800;color:var(--primary);border-top:2px solid var(--border);}',
      '.calc-section-title{font-size:14px;font-weight:700;font-family:\'Inter\',\'Plus Jakarta Sans\',sans-serif;padding:0 24px 10px;color:var(--text);}',
    ].join('');
    document.head.appendChild(s);

    // FAB buttons
    var fab = document.createElement('div');
    fab.id = 'fabStack';
    fab.className = 'fab-stack';
    fab.innerHTML = [
      '<div class="fab-item"><span class="fab-tooltip" id="fabTipChat" data-mn="Чат" data-en="Chat">Чат</span>',
      '<button class="fab-btn" id="fabBtnChat" aria-label="Chat"><span class="material-symbols-outlined">chat</span></button></div>',

      '<div class="fab-item"><span class="fab-tooltip" id="fabTipCalc" data-mn="Зээлийн тооцоолуур" data-en="Loan Calculator">Зээлийн тооцоолуур</span>',
      '<button class="fab-btn" id="fabBtnCalc" aria-label="Loan Calculator"><span class="material-symbols-outlined">calculate</span></button></div>',

      '<div class="fab-item"><span class="fab-tooltip" id="fabTipCurr" data-mn="Валютын ханш" data-en="Exchange Rate">Валютын ханш</span>',
      '<button class="fab-btn" id="fabBtnCurr" aria-label="Exchange Rate"><span class="material-symbols-outlined">currency_exchange</span></button></div>',

      '<div class="fab-item"><span class="fab-tooltip" id="fabTipTop" data-mn="Дээш" data-en="Top">Дээш</span>',
      '<button class="fab-btn fab-scroll" id="fabBtnTop" aria-label="Top" style="display:none"><span class="material-symbols-outlined">keyboard_arrow_up</span></button></div>',
    ].join('');
    document.body.appendChild(fab);

    // Loan calculator modal
    var today = new Date().toISOString().split('T')[0];
    var modal = document.createElement('div');
    modal.className = 'fab-calc-overlay';
    modal.id = 'fabCalcOverlay';
    modal.innerHTML = [
      '<div class="fab-calc-modal" id="fabCalcModal">',
      '  <div class="calc-modal-hdr">',
      '    <h2><span class="material-symbols-outlined" style="color:var(--primary);font-size:22px">calculate</span>',
      '      <span data-mn="Зээлийн тооцоолуур" data-en="Loan Calculator">Зээлийн тооцоолуур</span></h2>',
      '    <button class="calc-close-btn" id="fabCalcClose"><span class="material-symbols-outlined" style="font-size:17px">close</span></button>',
      '  </div>',
      '  <div style="padding:12px 24px 0;font-size:12px;color:var(--text-muted);font-family:\'JetBrains Mono\',monospace;font-weight:700;text-transform:uppercase;letter-spacing:.05em" data-mn="ТООЦООЛОХ АРГА" data-en="CALCULATION METHOD">ТООЦООЛОХ АРГА</div>',
      '  <div class="calc-method-row">',
      '    <button class="calc-method-btn active" id="fabMethodEqual" data-mn="Тэнцүү төлбөрийн аргачлал" data-en="Equal Payment Method">Тэнцүү төлбөрийн аргачлал</button>',
      '    <button class="calc-method-btn" id="fabMethodPrincipal" data-mn="Үндсэн зээл төлбөрийн аргачлал" data-en="Principal Reduction Method">Үндсэн зээл төлбөрийн аргачлал</button>',
      '  </div>',
      '  <div class="calc-inputs">',
      '    <div class="calc-input-group">',
      '      <label data-mn="ЗЭЭЛИЙН ХЭМЖЭЭ (₮)" data-en="LOAN AMOUNT (₮)">ЗЭЭЛИЙН ХЭМЖЭЭ (₮)</label>',
      '      <div class="calc-stepper"><button class="calc-step-btn" id="fabAmtMinus">−</button>',
      '        <input class="calc-step-input" id="fabAmount" type="number" value="1000000" min="100000" step="10000"/>',
      '        <button class="calc-step-btn" id="fabAmtPlus">+</button></div>',
      '    </div>',
      '    <div class="calc-input-group">',
      '      <label data-mn="ЗЭЭЛИЙН ХҮҮ (ЖИЛЭЭР) %" data-en="INTEREST RATE (ANNUAL) %">ЗЭЭЛИЙН ХҮҮ (ЖИЛЭЭР) %</label>',
      '      <div class="calc-stepper"><button class="calc-step-btn" id="fabRateMinus">−</button>',
      '        <input class="calc-step-input" id="fabRate" type="number" value="36" min="0.1" max="200" step="0.1"/>',
      '        <button class="calc-step-btn" id="fabRatePlus">+</button></div>',
      '    </div>',
      '    <div class="calc-input-group">',
      '      <label data-mn="ЗЭЭЛИЙН ХУГАЦАА (САР)" data-en="LOAN TERM (MONTHS)">ЗЭЭЛИЙН ХУГАЦАА (САР)</label>',
      '      <div class="calc-stepper"><button class="calc-step-btn" id="fabTermMinus">−</button>',
      '        <input class="calc-step-input" id="fabTerm" type="number" value="12" min="1" max="360" step="1"/>',
      '        <button class="calc-step-btn" id="fabTermPlus">+</button></div>',
      '    </div>',
      '    <div class="calc-input-group">',
      '      <label data-mn="ХӨНГӨЛӨЛТТЭЙ ХУГАЦАА (САР)" data-en="GRACE PERIOD (MONTHS)">ХӨНГӨЛӨЛТТЭЙ ХУГАЦАА (САР)</label>',
      '      <div class="calc-stepper"><button class="calc-step-btn" id="fabGraceMinus">−</button>',
      '        <input class="calc-step-input" id="fabGrace" type="number" value="0" min="0" max="24" step="1"/>',
      '        <button class="calc-step-btn" id="fabGracePlus">+</button></div>',
      '    </div>',
      '    <div class="calc-input-group">',
      '      <label data-mn="ЗЭЭЛ ТӨЛЖ ЭХЛЭХ ОГНОО" data-en="REPAYMENT START DATE">ЗЭЭЛ ТӨЛЖ ЭХЛЭХ ОГНОО</label>',
      '      <input class="calc-date-input" id="fabStartDate" type="date" value="' + today + '"/>',
      '    </div>',
      '  </div>',
      '  <div class="calc-summary">',
      '    <div class="calc-summary-item">',
      '      <span class="calc-summary-label" data-mn="Зээлийн сарын төлбөр" data-en="Monthly Payment">Зээлийн сарын төлбөр</span>',
      '      <span class="calc-summary-value" id="fabSumMonthly">—</span>',
      '    </div>',
      '    <div class="calc-summary-item">',
      '      <span class="calc-summary-label" data-mn="Төлбөл зохих нийт хэмжээ" data-en="Total Amount Due">Төлбөл зохих нийт хэмжээ</span>',
      '      <span class="calc-summary-value" id="fabSumTotal">—</span>',
      '    </div>',
      '  </div>',
      '  <div class="calc-section-title" style="padding-top:20px" data-mn="Эргэн төлөлтийн хуваарилалт" data-en="Repayment Schedule">Эргэн төлөлтийн хуваарилалт</div>',
      '  <div class="calc-table-wrap">',
      '    <table class="calc-table">',
      '      <thead><tr>',
      '        <th data-mn="Огноо" data-en="Date">Огноо</th>',
      '        <th data-mn="№" data-en="#">№</th>',
      '        <th data-mn="Хүү тооцсон хоног" data-en="Interest Days">Хүү тооцсон хоног</th>',
      '        <th data-mn="Зээлийн хүү" data-en="Interest">Зээлийн хүү</th>',
      '        <th data-mn="Үндсэн төлбөр" data-en="Principal">Үндсэн төлбөр</th>',
      '        <th data-mn="Нийт төлбөр" data-en="Total Payment">Нийт төлбөр</th>',
      '        <th data-mn="Зээлийн үлдэгдэл" data-en="Balance">Зээлийн үлдэгдэл</th>',
      '      </tr></thead>',
      '      <tbody id="fabScheduleBody"></tbody>',
      '    </table>',
      '  </div>',
      '</div>',
    ].join('');
    document.body.appendChild(modal);
  }

  // ── 2. EVENT WIRING ──────────────────────────────────────────

  function wireEvents() {
    // Calc open
    document.getElementById('fabBtnCalc').addEventListener('click', function() {
      document.getElementById('fabCalcOverlay').classList.add('open');
      recalc();
    });
    // Calc close
    document.getElementById('fabCalcClose').addEventListener('click', function() {
      document.getElementById('fabCalcOverlay').classList.remove('open');
    });
    document.getElementById('fabCalcOverlay').addEventListener('click', function(e) {
      if (e.target === this) this.classList.remove('open');
    });

    // Chat placeholder 
    document.getElementById('fabBtnChat').addEventListener('click', function() {
      console.log('[fab.js] Chatbot: wire your widget here (fabBtnChat)');
    });

    // Currency placeholder 
    document.getElementById('fabBtnCurr').addEventListener('click', function() {
      console.log('[fab.js] Currency: wire your widget here (fabBtnCurr)');
    });

    // Scroll top
    document.getElementById('fabBtnTop').addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Calc method toggle
    document.getElementById('fabMethodEqual').addEventListener('click', function() {
      this.classList.add('active');
      document.getElementById('fabMethodPrincipal').classList.remove('active');
      recalc();
    });
    document.getElementById('fabMethodPrincipal').addEventListener('click', function() {
      this.classList.add('active');
      document.getElementById('fabMethodEqual').classList.remove('active');
      recalc();
    });

    // Stepper ± buttons
    function stepper(minusId, plusId, inputId, step, min, max) {
      document.getElementById(minusId).addEventListener('click', function() {
        var el = document.getElementById(inputId);
        var v = parseFloat(el.value) - step;
        if (v < min) v = min;
        el.value = parseFloat(v.toFixed(4));
        recalc();
      });
      document.getElementById(plusId).addEventListener('click', function() {
        var el = document.getElementById(inputId);
        var v = parseFloat(el.value) + step;
        if (max !== undefined && v > max) v = max;
        el.value = parseFloat(v.toFixed(4));
        recalc();
      });
    }
    stepper('fabAmtMinus',   'fabAmtPlus',   'fabAmount', 10000, 100000);
    stepper('fabRateMinus',  'fabRatePlus',  'fabRate',   0.1,   0.1,  200);
    stepper('fabTermMinus',  'fabTermPlus',  'fabTerm',   1,     1,    360);
    stepper('fabGraceMinus', 'fabGracePlus', 'fabGrace',  1,     0,    24);

    // Live recalc on input change
    ['fabAmount','fabRate','fabTerm','fabGrace','fabStartDate'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', recalc);
    });

    // Scroll-to-top visibility
    window.addEventListener('scroll', function() {
      var btn = document.getElementById('fabBtnTop');
      if (btn) btn.style.display = window.scrollY > 300 ? 'flex' : 'none';
    }, { passive: true });
  }

  // ── 3. LOAN CALCULATOR ───────────────────────────────────────

  function recalc() {
    var P        = parseFloat(document.getElementById('fabAmount').value)    || 0;
    var annual   = parseFloat(document.getElementById('fabRate').value)      || 0;
    var n        = parseInt(document.getElementById('fabTerm').value)         || 0;
    var grace    = parseInt(document.getElementById('fabGrace').value)        || 0;
    var startVal = document.getElementById('fabStartDate').value;
    var isEqual  = document.getElementById('fabMethodEqual').classList.contains('active');

    if (P <= 0 || n <= 0 || annual <= 0) {
      document.getElementById('fabSumMonthly').textContent = '—';
      document.getElementById('fabSumTotal').textContent   = '—';
      document.getElementById('fabScheduleBody').innerHTML = '';
      return;
    }

    var dailyRate = annual / 100 / 365;
    var startDate = startVal ? new Date(startVal) : new Date();
    var rows = [];
    var balance = P;
    var totalPayment = 0;

    for (var i = 0; i <= n; i++) {
      var rowDate = new Date(startDate);
      rowDate.setMonth(rowDate.getMonth() + i);

      if (i === 0) {
        rows.push({ date: fmtDate(startDate), no: 0, days: 0, interest: 0, principal: 0, total: 0, balance: P });
        continue;
      }

      var prevDate = new Date(startDate);
      prevDate.setMonth(prevDate.getMonth() + i - 1);
      var days = Math.round((rowDate - prevDate) / 86400000);
      var interestAmt = balance * dailyRate * days;

      if (i <= grace) {
        rows.push({ date: fmtDate(rowDate), no: i, days: days, interest: interestAmt, principal: 0, total: interestAmt, balance: balance });
        totalPayment += interestAmt;
      } else {
        var activeI = i - grace;
        var principal, total;
        if (isEqual) {
          var r = dailyRate * days;
          var remaining = n - grace - (activeI - 1);
          var eqPayment = balance * r / (1 - Math.pow(1 + r, -remaining));
          principal = eqPayment - interestAmt;
          total = eqPayment;
        } else {
          principal = P / (n - grace);
          total = principal + interestAmt;
        }
        if (principal > balance) principal = balance;
        balance = Math.max(0, balance - principal);
        rows.push({ date: fmtDate(rowDate), no: i, days: days, interest: Math.round(interestAmt), principal: Math.round(principal), total: Math.round(total), balance: Math.round(balance) });
        totalPayment += total;
      }
    }

    var firstPay = rows.find(function(r) { return r.no > 0 && r.total > 0; });
    document.getElementById('fabSumMonthly').textContent = firstPay ? fmtMoney(firstPay.total) : '—';
    document.getElementById('fabSumTotal').textContent   = fmtMoney(Math.round(totalPayment));

    var totInt = 0, totPrin = 0, totTotal = 0;
    document.getElementById('fabScheduleBody').innerHTML = rows.map(function(r) {
      totInt += r.interest; totPrin += r.principal; totTotal += r.total;
      return '<tr><td>' + r.date + '</td><td>' + r.no + '</td><td>' + r.days +
             '</td><td>' + fmtMoney(r.interest) + '</td><td>' + fmtMoney(r.principal) +
             '</td><td>' + fmtMoney(r.total) + '</td><td>' + fmtMoney(r.balance) + '</td></tr>';
    }).join('') +
    '<tr class="total-row"><td></td><td></td><td data-mn="Нийт:" data-en="Total:">Нийт:</td>' +
    '<td>' + fmtMoney(Math.round(totInt)) + '</td><td>' + fmtMoney(Math.round(totPrin)) + '</td>' +
    '<td>' + fmtMoney(Math.round(totTotal)) + '</td><td></td></tr>';
  }

  function fmtMoney(v) {
    if (!v) return '0';
    return Math.round(v).toLocaleString('mn-MN');
  }
  function fmtDate(d) {
    return d.getFullYear() + '.' + String(d.getMonth()+1).padStart(2,'0') + '.' + String(d.getDate()).padStart(2,'0');
  }

  // ── 4. LANG ──────────────────────────────────────────────────

  function applyLang() {
    var isEn = window.getCurrentLang && window.getCurrentLang() === 'en';
    document.querySelectorAll('#fabStack [data-mn], #fabCalcOverlay [data-mn]').forEach(function(el) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
      el.textContent = isEn ? (el.getAttribute('data-en') || el.getAttribute('data-mn')) : el.getAttribute('data-mn');
    });
  }

  // ── 5. INIT ───────────────────────────────────────────────────

  function init() {
    injectFAB();
    wireEvents();
    recalc();
    setTimeout(function() {
      applyLang();
      var orig = window.setLanguage;
      window.setLanguage = function(l) {
        if (orig) orig(l);
        applyLang();
      };
    }, 700);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.fabToggleCalc = function() {
    document.getElementById('fabCalcOverlay').classList.toggle('open');
    recalc();
  };

})();
