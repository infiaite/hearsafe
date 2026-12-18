/* ============================================================
   Noise & Hearing Protection Toolkit · Module Page Logic (v3.0)
   设计变更文档 v1.0 实现
   计算器：多国方法对比 + GB 最终评判
   ============================================================ */

let currentModuleId = null;
let currentCardIndex = 0;

// Language-aware data accessor
function activeModules() {
    return (typeof I18N !== 'undefined') ? I18N.modules() : MODULES_DATA;
}
function tr(key, vars) {
    return (typeof I18N !== 'undefined') ? I18N.t(key, vars) : key;
}
function cardsVisible() {
    return !(window.matchMedia && window.matchMedia('print').matches);
}

// Keep the card-flow container sized to the active card so nothing is clipped.
function syncFlowHeight() {
    const track = document.getElementById('cardTrack');
    if (!track || !cardsVisible()) return;
    const flow = track.parentElement;
    const activeCard = track.children[currentCardIndex];
    if (flow && activeCard) {
        flow.style.height = 'auto';
        flow.style.height = activeCard.offsetHeight + 'px';
    }
}

window.addEventListener('resize', syncFlowHeight);
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncFlowHeight);
}

// ----------------------------------------------------------
// INIT MODULE PAGE
// ----------------------------------------------------------
function initModulePage(modId) {
    const mod = activeModules().find(m => m.id === modId);
    if (!mod) return;

    currentModuleId = modId;
    currentCardIndex = 0;

    const titleEl = document.getElementById('modTitle');
    if (titleEl) {
        const svgIcon = (typeof window.iconFor === 'function' && window.iconFor(modId))
            ? window.iconFor(modId)
            : mod.icon;
        titleEl.innerHTML = `<span class="mod-title-icon">${svgIcon}</span><span>${mod.title}</span> <span class="badge">${mod.badge}</span>`;
    }

    const track = document.getElementById('cardTrack');
    if (!track) return;
    track.innerHTML = '';

    mod.cards.forEach((card, idx) => {
        const div = document.createElement('div');
        div.className = 'flow-card';
        const isQuiz = card.type === 'quiz';
        div.innerHTML = `
          <div class="card-title">
            ${card.title}
            <span class="card-num">${idx + 1} / ${mod.cards.length}</span>
          </div>
          <div class="card-body">
            ${card.content}
            ${isQuiz ? renderQuiz(card.questions, mod.id) : ''}
          </div>
        `;
        track.appendChild(div);
    });

    const dots = document.getElementById('dotContainer');
    if (dots) {
        dots.innerHTML = '';
        mod.cards.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.dataset.index = idx;
            dot.addEventListener('click', () => goToCard(idx));
            dots.appendChild(dot);
        });
    }

    updateCardUI(mod);

    if (modId === 'calc') {
        ['envNoise', 'nrVal', 'snrVal', 'doubleVal'].forEach(fid => {
            const el = document.getElementById(fid);
            if (el) {
                el.addEventListener('input', updateCalculator);
                el.addEventListener('change', updateCalculator);
            }
        });
        updateCalculator();
    }
}

// ----------------------------------------------------------
// QUIZ RENDERING
// ----------------------------------------------------------
function renderQuiz(questions, modId) {
    let html = `<div class="quiz-container" data-mod="${modId}" style="margin-top:12px;">`;
    questions.forEach((q, qi) => {
        html += `
          <div class="quiz-question" data-q="${qi}">
            <div class="q-text">${qi + 1}. ${q.q}</div>
            <div class="q-options">
              ${q.opts.map((opt, oi) => `
                <label data-oi="${oi}">
                  <input type="radio" name="q_${modId}_${qi}" value="${oi}">
                  ${opt}
                </label>
              `).join('')}
            </div>
          </div>
        `;
    });
    html += `
        <button class="nav-btn primary-btn" onclick="submitQuiz('${modId}')" style="margin-top:12px;">${tr('quiz.submit')}</button>
        <div class="quiz-result" id="quizResult_${modId}"></div>
      `;
    return html;
}

// ----------------------------------------------------------
// QUIZ LOGIC
// ----------------------------------------------------------
function submitQuiz(modId) {
    const mod = activeModules().find(m => m.id === modId);
    if (!mod) return;

    const quizCardIdx = mod.cards.findIndex(c => c.type === 'quiz');
    if (quizCardIdx === -1) return;

    const questions = mod.cards[quizCardIdx].questions;
    let correct = 0;

    questions.forEach((q, qi) => {
        const radios = document.querySelectorAll(`input[name="q_${modId}_${qi}"]`);
        let selected = null;
        radios.forEach(r => { if (r.checked) selected = parseInt(r.value); });

        const container = document.querySelector(`.quiz-question[data-q="${qi}"]`);
        if (!container) return;
        const labels = container.querySelectorAll('.q-options label');

        labels.forEach((label, oi) => {
            label.classList.remove('correct', 'wrong', 'disabled');
            if (oi === q.ans) label.classList.add('correct');
            if (selected === oi && oi !== q.ans) label.classList.add('wrong');
            if (selected !== null) label.classList.add('disabled');
        });

        if (selected === q.ans) correct++;
    });

    const resultDiv = document.getElementById(`quizResult_${modId}`);
    if (!resultDiv) return;
    const total = questions.length;
    const passed = correct === total;

    resultDiv.className = `quiz-result show ${passed ? 'pass' : 'fail'}`;
    resultDiv.innerHTML = passed ?
        tr('quiz.resultPass') :
        tr('quiz.resultFail', { correct: correct, total: total });

    syncFlowHeight();

    if (passed) {
        markModuleDone(modId);
        updateNavDots();
        updateDashboard();
    }
}

// ----------------------------------------------------------
// CARD NAVIGATION
// ----------------------------------------------------------
function moveCard(direction) {
    const mod = activeModules().find(m => m.id === currentModuleId);
    if (!mod) return;
    const maxIdx = mod.cards.length - 1;
    const newIdx = Math.max(0, Math.min(maxIdx, currentCardIndex + direction));
    if (newIdx !== currentCardIndex) {
        currentCardIndex = newIdx;
        updateCardUI(mod);
    }
}

function goToCard(index) {
    const mod = activeModules().find(m => m.id === currentModuleId);
    if (!mod) return;
    if (index >= 0 && index < mod.cards.length) {
        currentCardIndex = index;
        updateCardUI(mod);
    }
}

function updateCardUI(mod) {
    const track = document.getElementById('cardTrack');
    if (!track) return;
    const total = mod.cards.length;
    const idx = currentCardIndex;

    track.style.transform = `translateX(-${idx * 100}%)`;

    // Resize to the active card's real height (no inherited blank space).
    syncFlowHeight();

    const stepEl = document.getElementById('stepIndicator');
    if (stepEl) stepEl.textContent = tr('module.step', { cur: idx + 1, total: total });

    const dots = document.querySelectorAll('#dotContainer span');
    dots.forEach((dot, i) => {
        dot.className = '';
        if (i === idx) dot.className = 'active-dot';
        else if (i < idx) dot.className = 'done-dot';
    });

    const prevBtn = document.getElementById('prevCard');
    const nextBtn = document.getElementById('nextCard');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (!nextBtn) return;

    const lastCard = mod.cards[total - 1];
    const isLastQuiz = idx === total - 1 && lastCard.type === 'quiz';

    if (isLastQuiz) {
        // 最后一张是自测卡：底部按钮变成真正可用的「返回首页」出口
        // （卡片内另有「提交答案」负责判分），避免原先那个禁用又无功能的「完成自测」按钮。
        nextBtn.disabled = false;
        nextBtn.textContent = tr('module.backHome');
        nextBtn.setAttribute('data-i18n', 'module.backHome');
        nextBtn.onclick = function () { window.location.href = 'index.html'; };
    } else {
        nextBtn.disabled = idx === total - 1;
        nextBtn.textContent = idx === total - 1 ? tr('module.finish') : tr('module.next');
        nextBtn.setAttribute('data-i18n', idx === total - 1 ? 'module.finish' : 'module.next');
        nextBtn.onclick = function () { moveCard(1); };
    }
}

// ----------------------------------------------------------
// CALCULATOR (v3.0)
// 多国方法对比 + GB 最终评判
// 设计变更文档 v1.0 实现
// ----------------------------------------------------------
function updateCalculator() {
    const envEl = document.getElementById('envNoise');
    const nrEl = document.getElementById('nrVal');
    const snrEl = document.getElementById('snrVal');
    const doubleEl = document.getElementById('doubleVal');

    if (!envEl || !nrEl || !snrEl || !doubleEl) return;

    let env = parseFloat(envEl.value);
    if (isNaN(env) || env < 50) env = 50;
    if (env > 140) env = 140;

    let nr = parseFloat(nrEl.value);
    if (isNaN(nr) || nr < 0) nr = 0;
    if (nr > 40) nr = 40;

    let snr = parseFloat(snrEl.value);
    if (isNaN(snr) || snr < 0) snr = 0;
    if (snr > 40) snr = 40;

    const doubleVal = parseInt(doubleEl.value) || 0;
    const doubleBonus = doubleVal === 1 ? 5 : 0;

    // ----- 各国方法计算 -----
    // OSHA 现场估算法（含 50% 安全系数；依据 OSHA 29 CFR 1910.95 附录 B 及执法实践）
    // A 计权: (NRR - 7) / 2 —— 先做 C→A 计权修正(-7)，再按 50% 安全系数折半
    let oshaA = Math.max(0, (nr - 7) / 2) + doubleBonus;
    // C 计权: NRR / 2 —— C 计权无需 -7 计权转换修正，仅按 50% 安全系数折半
    // 注：旧版误用 NRR-7，那其实是 A 计权路径的中间值，并非 C 计权降噪值
    let oshaC = Math.max(0, nr / 2) + doubleBonus;
    // NIOSH 耳塞: NRR × 0.5
    let niosh = Math.max(0, nr * 0.5) + doubleBonus;
    // EU: SNR - 4
    let euSnr = Math.max(0, snr - 4) + doubleBonus;

    // GB 需求值演示: 假设 Lp,C = Lp,A + 2 dB，目标 75 dB
    let gbDemand = (env + 2) - 75;
    gbDemand = Math.max(0, gbDemand);

    // 保守估算：取 OSHA-A、NIOSH、EU 三者中的最小衰减值
    // 注意：OSHA/NIOSH 基于美国 NRR 标称体系，EU 基于欧盟 SNR 标称体系，
    // 两者是不同测试标准下的单值等级，严格来说不宜直接混算。此处仅作
    // 教学性的“最保守值”对比，正式选型须按 GB 23466-2025 附录 B 单一方法计算。
    let conservativeAtten = Math.min(oshaA, niosh, euSnr);

    let earLevel = env - conservativeAtten;
    earLevel = Math.max(0, earLevel);

    // ----- 更新显示 -----
    // OSHA A
    document.getElementById('oshaA').textContent = oshaA.toFixed(1);
    let earOshaA = env - oshaA;
    document.getElementById('oshaA_ear').textContent = earOshaA.toFixed(1);

    // OSHA C
    document.getElementById('oshaC').textContent = oshaC.toFixed(1);
    let earOshaC = env - oshaC;
    document.getElementById('oshaC_ear').textContent = earOshaC.toFixed(1);

    // NIOSH
    document.getElementById('niosh').textContent = niosh.toFixed(1);
    let earNiosh = env - niosh;
    document.getElementById('niosh_ear').textContent = earNiosh.toFixed(1);

    // EU
    document.getElementById('euSnr').textContent = euSnr.toFixed(1);
    let earEu = env - euSnr;
    document.getElementById('euSnr_ear').textContent = earEu.toFixed(1);

    // GB 需求值
    document.getElementById('gbDemand').textContent = gbDemand.toFixed(1);

    // 保守估算结论
    document.getElementById('conservativeEar').textContent = earLevel.toFixed(1);

    // 保护水平标签（按 GB 表 2 分级）
    const tag = document.getElementById('statusTag');
    const isEn = (typeof I18N !== 'undefined' && I18N.getLang() === 'en');
    if (earLevel >= 85) {
        tag.className = 'status-tag status-danger';
        tag.textContent = isEn ? '🔴 Inadequate (≥85)' : '🔴 保护不足 (≥85)';
    } else if (earLevel >= 80) {
        tag.className = 'status-tag status-warn';
        tag.textContent = isEn ? '🟡 Acceptable (80–85)' : '🟡 可接受 (80~85)';
    } else if (earLevel >= 75) {
        tag.className = 'status-tag status-ok';
        tag.textContent = isEn ? '🟢 Good (75–80)' : '🟢 好 (75~80)';
    } else if (earLevel >= 70) {
        // 70~75 与 80~85 同属 GB 表 2 的「可接受」，图标与底色须一致（warn 黄），
        // 不能用 status-ok（绿）——绿色专属于 75~80 的「好」。
        tag.className = 'status-tag status-warn';
        tag.textContent = isEn ? '🟡 Acceptable (70–75)' : '🟡 可接受 (70~75)';
    } else {
        tag.className = 'status-tag status-warn';
        tag.textContent = isEn ? '⚠️ Over-protection (<70)' : '⚠️ 过度保护 (<70)';
    }
}

// Re-render the current module page when the language changes.
// (common.js defines a dashboard hook; module.js overrides it on module pages.)
window.onLanguageChanged = function () {
    if (currentModuleId) {
        initModulePage(currentModuleId);
        goToCard(currentCardIndex);
        setTimeout(syncFlowHeight, 0);
    } else {
        if (typeof updateDashboard === 'function') updateDashboard();
    }
};

// 全局暴露
window.initModulePage = initModulePage;
window.moveCard = moveCard;
window.goToCard = goToCard;
window.submitQuiz = submitQuiz;
window.updateCalculator = updateCalculator;