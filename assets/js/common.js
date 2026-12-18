/* ============================================================
   Noise & Hearing Protection Toolkit · Common Logic
   Shared across all pages: state, nav, dashboard
   ============================================================ */

// ----------------------------------------------------------
// STATE MANAGEMENT (localStorage - works across pages)
// ----------------------------------------------------------
let moduleStatus = {}; // { moduleId: 'done' }

function loadStatus() {
    try {
        const raw = localStorage.getItem('hearsafe_status');
        if (raw) moduleStatus = JSON.parse(raw);
    } catch (_) { moduleStatus = {}; }
}

function saveStatus() {
    try {
        localStorage.setItem('hearsafe_status', JSON.stringify(moduleStatus));
    } catch (_) {}
}

function markModuleDone(id) {
    moduleStatus[id] = 'done';
    saveStatus();
    updateDashboard();
    updateNavDots();
}

function isModuleDone(id) {
    return moduleStatus[id] === 'done';
}

function getModuleProgress() {
    const data = (typeof I18N !== 'undefined') ? I18N.modules() : MODULES_DATA;
    const total = data.length;
    const done = data.filter(m => isModuleDone(m.id)).length;
    return { total, done };
}

// ----------------------------------------------------------
// NAV BADGE DOTS
// Updates the small status dots on nav items across all pages
// ----------------------------------------------------------
function updateNavDots() {
    // 保持导航简洁，不显示进度点（首页仪表盘已提供完整进度反馈）
    return;
}

// ----------------------------------------------------------
// MOBILE NAV
// ----------------------------------------------------------
function toggleMobileNav() {
    const nav = document.getElementById('mobileNav');
    if (nav) nav.classList.toggle('active');
}

// ----------------------------------------------------------
// DASHBOARD (home page)
// Renders module cards and progress ring
// ----------------------------------------------------------
function updateDashboard() {
    const grid = document.getElementById('moduleGrid');
    if (!grid) return; // Not on home page

    grid.innerHTML = '';
    const data = (typeof I18N !== 'undefined') ? I18N.modules() : MODULES_DATA;
    data.forEach(mod => {
        const done = isModuleDone(mod.id);
        const card = document.createElement('a');
        card.className = 'mod-card';
        card.href = `${mod.id}.html`;
        const statusText = (typeof I18N !== 'undefined')
            ? I18N.t(done ? 'card.done' : 'card.todo')
            : (done ? '✓ 已完成' : '待学习');
        const svgIcon = (typeof window.iconFor === 'function' && window.iconFor(mod.id))
            ? window.iconFor(mod.id)
            : mod.icon;
        card.innerHTML = `
          <div class="mod-card-top">
            <div class="mod-icon">${svgIcon}</div>
            <span class="mod-arrow">→</span>
          </div>
          <div class="mod-title">${mod.title}</div>
          <div class="mod-desc">${mod.desc}</div>
          <div class="mod-status ${done ? 'done' : ''}">
            <span class="dot"></span> ${statusText}
          </div>
        `;
        grid.appendChild(card);
    });

    // Update progress ring
    const { done, total } = getModuleProgress();
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const pctEl = document.getElementById('progressPercent');
    const countEl = document.getElementById('progressCount');
    if (pctEl) pctEl.textContent = pct + '%';
    if (countEl) countEl.textContent = done;
    const labelWrap = document.getElementById('progressLabelText');
    if (labelWrap && typeof I18N !== 'undefined') {
        labelWrap.textContent = I18N.t('home.progress', { done: done, total: total });
    }

    const circle = document.getElementById('progressCircle');
    if (circle) {
        const circumference = 2 * Math.PI * 24;
        const offset = circumference - (pct / 100) * circumference;
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = offset;
    }
}

// ----------------------------------------------------------
// INIT
// Runs on every page load
// ----------------------------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    loadStatus();
    updateNavDots();

    // If on home page, render dashboard
    if (document.getElementById('moduleGrid')) {
        updateDashboard();
    }

    // Close mobile nav when clicking a link inside it
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
            });
        });
    }
});

// Re-render dashboard when language changes
window.onLanguageChanged = function () {
    updateDashboard();
    updateNavDots();
};

// Expose globally
window.toggleMobileNav = toggleMobileNav;
window.markModuleDone = markModuleDone;
window.isModuleDone = isModuleDone;
window.loadStatus = loadStatus;
window.updateNavDots = updateNavDots;
window.updateDashboard = updateDashboard;
