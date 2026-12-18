/* ============================================================
   Noise & Hearing Protection Toolkit · Completion Logic
   - Detects when every module is done
   - Generates a downloadable bilingual certificate (PNG)
   - Lets learners reset progress and start over
   ============================================================ */
(function () {
    'use strict';

    var STATUS_KEY = 'hearsafe_status';
    var COMPLETED_AT_KEY = 'hearsafe_completed_at';
    var NAME_KEY = 'hearsafe_cert_name';

    var FONT = '"Inter", "Microsoft YaHei", "PingFang SC", "Segoe UI", sans-serif';

    function tr(key, vars) {
        return (typeof I18N !== 'undefined') ? I18N.t(key, vars) : key;
    }
    function lang() {
        return (typeof I18N !== 'undefined') ? I18N.getLang() : 'zh';
    }
    function pad(n) { return String(n).padStart(2, '0'); }

    // ---------- persisted completion facts ----------
    function getCompletedAt() {
        var raw = localStorage.getItem(COMPLETED_AT_KEY);
        var ts = Number(raw);
        return raw && isFinite(ts) && ts > 0 ? ts : null;
    }
    function setCompletedAt(ts) {
        try { localStorage.setItem(COMPLETED_AT_KEY, String(ts)); } catch (_) {}
    }
    function getCertName() {
        try { return localStorage.getItem(NAME_KEY) || ''; } catch (_) { return ''; }
    }
    function setCertName(name) {
        try { localStorage.setItem(NAME_KEY, name); } catch (_) {}
    }

    function progress() {
        if (typeof window.getModuleProgress === 'function') return window.getModuleProgress();
        var data = (typeof I18N !== 'undefined') ? I18N.modules() : (window.MODULES_DATA || []);
        return { total: data.length, done: data.filter(function (m) { return window.isModuleDone && window.isModuleDone(m.id); }).length };
    }

    function formatDate(ts) {
        var d = new Date(ts);
        return lang() === 'zh'
            ? (d.getFullYear() + ' 年 ' + pad(d.getMonth() + 1) + ' 月 ' + pad(d.getDate()) + ' 日')
            : (d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()));
    }
    function certificateId(ts) {
        var d = new Date(ts);
        var ymd = String(d.getFullYear()) + pad(d.getMonth() + 1) + pad(d.getDate());
        var suffix = (ts % 46656).toString(36).toUpperCase().padStart(3, '0');
        return 'NHP-' + ymd + '-' + suffix;
    }

    // ---------- panel rendering ----------
    function renderCompletion() {
        var card = document.getElementById('completionCard');
        if (!card) return;

        var p = progress();
        var complete = p.total > 0 && p.done >= p.total;

        // First time reaching 100%: freeze the completion date.
        if (complete && !getCompletedAt()) setCompletedAt(Date.now());
        if (!complete) {
            card.hidden = true;
            return;
        }

        card.hidden = false;
        var ts = getCompletedAt() || Date.now();
        var dateEl = document.getElementById('completionDate');
        var idEl = document.getElementById('completionId');
        if (dateEl) dateEl.textContent = formatDate(ts);
        if (idEl) idEl.textContent = certificateId(ts);

        var input = document.getElementById('certName');
        if (input && document.activeElement !== input) input.value = getCertName();
        syncPreviewName();
    }

    function syncPreviewName() {
        var input = document.getElementById('certName');
        var preview = document.getElementById('previewName');
        if (!input || !preview) return;
        preview.textContent = input.value.trim() || tr('complete.anonymous');
    }

    // ---------- canvas helpers ----------
    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }
    function fitText(ctx, text, maxWidth) {
        if (ctx.measureText(text).width <= maxWidth) return text;
        var s = text;
        while (s.length > 1 && ctx.measureText(s + '…').width > maxWidth) s = s.slice(0, -1);
        return s + '…';
    }
    function wrapText(ctx, text, maxWidth, maxLines) {
        var chars = Array.from(text);
        var lines = [];
        var cur = '';
        chars.forEach(function (ch) {
            var test = cur + ch;
            if (ctx.measureText(test).width <= maxWidth) cur = test;
            else { if (cur) lines.push(cur); cur = ch; }
        });
        if (cur) lines.push(cur);
        if (lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
            var last = lines[maxLines - 1];
            while (last.length > 1 && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
            lines[maxLines - 1] = last + '…';
        }
        return lines;
    }
    function drawWaveform(ctx, cx, cy, scale, color) {
        ctx.save();
        ctx.translate(cx - 45 * scale, cy - 45 * scale);
        ctx.scale(scale, scale);
        ctx.beginPath();
        ctx.moveTo(15, 45);
        ctx.lineTo(22, 45);
        ctx.lineTo(27, 32);
        ctx.lineTo(34, 58);
        ctx.lineTo(40, 22);
        ctx.lineTo(46, 52);
        ctx.lineTo(51, 40);
        ctx.lineTo(56, 45);
        ctx.lineTo(75, 45);
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    }
    function drawMedal(ctx, cx, cy, r) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#f0fdfa';
        ctx.fill();
        ctx.strokeStyle = '#0d9488';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
        ctx.setLineDash([5, 6]);
        ctx.strokeStyle = '#5eead4';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]);
        drawWaveform(ctx, cx, cy - 2, r / 50, '#0f766e');
        ctx.beginPath();
        ctx.moveTo(cx - 9, cy + 25);
        ctx.lineTo(cx - 2, cy + 32);
        ctx.lineTo(cx + 12, cy + 18);
        ctx.strokeStyle = '#14b8a6';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
    }

    // ---------- certificate (PNG) ----------
    function buildCertificateCanvas() {
        var W = 1400, H = 990;
        var canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        var ctx = canvas.getContext('2d');
        var p = progress();
        var ts = getCompletedAt() || Date.now();
        var id = certificateId(ts);
        var name = (document.getElementById('certName') && document.getElementById('certName').value.trim()) || tr('complete.anonymous');

        // background + glow
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);
        var glow = ctx.createRadialGradient(W * 0.92, -60, 0, W * 0.92, -60, H);
        glow.addColorStop(0, 'rgba(20,184,166,0.14)');
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(13,148,136,0.06)';
        for (var gx = 70; gx < 400; gx += 24) {
            for (var gy = 80; gy < 940; gy += 24) {
                ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
            }
        }

        // double frame
        ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 3;
        roundRect(ctx, 28, 28, W - 56, H - 56, 18); ctx.stroke();
        ctx.strokeStyle = '#c7f0e8'; ctx.lineWidth = 1.5;
        roundRect(ctx, 43, 43, W - 86, H - 86, 12); ctx.stroke();

        // header: brand / id / medal
        drawWaveform(ctx, 108, 92, 0.82, '#0d9488');
        ctx.textAlign = 'left';
        ctx.font = '700 26px ' + FONT;
        ctx.fillStyle = '#0f766e';
        ctx.fillText('OSHAService', 142, 101);
        ctx.textAlign = 'right';
        ctx.font = '500 18px ' + FONT;
        ctx.fillStyle = '#64748b';
        ctx.fillText(tr('complete.idLabel') + ': ' + id, W - 92, 100);
        drawMedal(ctx, W / 2, 152, 50);

        // title
        ctx.textAlign = 'center';
        ctx.font = '700 58px ' + FONT;
        ctx.fillStyle = '#0f172a';
        ctx.fillText(tr('complete.certTitle'), W / 2, 262);
        ctx.font = '500 23px ' + FONT;
        ctx.fillStyle = '#64748b';
        ctx.fillText(tr('complete.certSub'), W / 2, 302);
        ctx.strokeStyle = '#c7f0e8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(470, 324); ctx.lineTo(W - 470, 324); ctx.stroke();

        // recipient
        ctx.font = '400 24px ' + FONT;
        ctx.fillStyle = '#64748b';
        ctx.fillText(tr('complete.certLead'), W / 2, 388);
        ctx.font = '700 54px ' + FONT;
        ctx.fillStyle = '#0f766e';
        ctx.fillText(fitText(ctx, name, 900), W / 2, 462);
        ctx.strokeStyle = '#99f6e4'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(W / 2 - 300, 484); ctx.lineTo(W / 2 + 300, 484); ctx.stroke();

        ctx.font = '400 24px ' + FONT;
        ctx.fillStyle = '#475569';
        ctx.fillText(fitText(ctx, tr('complete.certBody', { total: p.total }), 1120), W / 2, 534);

        // module list
        var mods = (typeof I18N !== 'undefined') ? I18N.modules() : (window.MODULES_DATA || []);
        ctx.textAlign = 'left';
        ctx.font = '700 17px ' + FONT;
        ctx.fillStyle = '#0d9488';
        ctx.fillText(tr('complete.certModulesLabel').toUpperCase(), 180, 596);
        var colX = [180, 740];
        mods.forEach(function (mod, i) {
            var col = i < 4 ? 0 : 1;
            var row = i < 4 ? i : i - 4;
            var x = colX[col], y = 644 + row * 46;
            ctx.beginPath(); ctx.arc(x + 9, y - 7, 10, 0, Math.PI * 2);
            ctx.fillStyle = '#f0fdfa'; ctx.fill();
            ctx.strokeStyle = '#99f6e4'; ctx.lineWidth = 1.5; ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 4, y - 7); ctx.lineTo(x + 8, y - 3); ctx.lineTo(x + 15, y - 12);
            ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.font = '500 22px ' + FONT;
            ctx.fillStyle = '#334155';
            ctx.fillText(fitText(ctx, mod.title, 470), x + 30, y);
        });

        // footer
        ctx.textAlign = 'left';
        ctx.font = '600 19px ' + FONT;
        ctx.fillStyle = '#0f766e';
        ctx.fillText(tr('complete.dateLabel') + ': ' + formatDate(ts), 90, 858);
        ctx.fillText(tr('complete.idLabel') + ': ' + id, 90, 888);
        ctx.textAlign = 'center';
        ctx.font = '400 17px ' + FONT;
        ctx.fillStyle = '#94a3b8';
        wrapText(ctx, tr('complete.certFoot'), 900, 2).forEach(function (line, i) {
            ctx.fillText(line, W / 2, 920 + i * 23);
        });
        return canvas;
    }

    // ---------- downloads ----------
    function saveBlob(blob, filename) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
            if (a.parentNode) a.parentNode.removeChild(a);
            URL.revokeObjectURL(url);
        }, 1200);
    }
    function toast(message) {
        var el = document.getElementById('appToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'appToast';
            el.className = 'toast';
            document.body.appendChild(el);
        }
        el.textContent = message;
        el.classList.add('show');
        clearTimeout(toast.timer);
        toast.timer = setTimeout(function () { el.classList.remove('show'); }, 2600);
    }
    function escHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    // Currently displayed asset: { dataUrl, blob, filename, toastKey }
    var currentAsset = null;

    function openPreview(asset, titleKey) {
        currentAsset = asset;
        var dlg = document.getElementById('previewDialog');
        var img = document.getElementById('previewImage');
        var title = document.getElementById('previewDialogTitle');
        if (!dlg || !img) return;
        img.src = asset.dataUrl;
        if (title) title.textContent = tr(titleKey);
        dlg.hidden = false;
    }
    function closePreview() {
        var dlg = document.getElementById('previewDialog');
        if (dlg) dlg.hidden = true;
    }
    function downloadCurrent() {
        if (!currentAsset || !currentAsset.blob) return;
        saveBlob(currentAsset.blob, currentAsset.filename);
        toast(tr(currentAsset.toastKey));
    }
    function openCurrentInNewTab() {
        if (!currentAsset || !currentAsset.dataUrl) return;
        // NOTE: browsers block top-level navigation to data: URLs, so
        // window.open(dataUrl, '_blank') yields a blank tab. Instead, open a
        // same-origin blank page and write a small viewer that embeds the PNG
        // via <img src="data:..."> (which is allowed) plus a download link.
        var win = window.open('', '_blank');
        if (!win) {
            // Popup blocked: fall back to direct download with a hint.
            toast(tr('complete.toastCert'));
            downloadCurrent();
            return;
        }
        var title = escHtml(tr('complete.previewCertTitle'));
        var downloadText = escHtml(tr('complete.downloadFile'));
        var imgSrc = currentAsset.dataUrl;
        var dlHref = currentAsset.blob && (typeof URL !== 'undefined' && URL.createObjectURL)
            ? URL.createObjectURL(currentAsset.blob)
            : imgSrc;
        var html =
            '<!DOCTYPE html><html lang="' + escHtml(lang()) + '"><head><meta charset="utf-8">' +
            '<meta name="viewport" content="width=device-width, initial-scale=1">' +
            '<title>' + title + '</title><style>' +
            'html,body{margin:0;padding:0;background:#f3f4f6;color:#111827;' +
            'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Microsoft YaHei",sans-serif;}' +
            'body{min-height:100vh;display:flex;flex-direction:column;align-items:center;' +
            'justify-content:center;padding:24px;box-sizing:border-box;gap:16px;}' +
            'h1{font-size:1.1rem;margin:0;font-weight:600;}' +
            'img{max-width:100%;height:auto;background:#fff;border-radius:10px;' +
            'box-shadow:0 8px 30px rgba(0,0,0,.14);}' +
            'a{display:inline-block;padding:10px 18px;background:#0d9488;color:#fff;' +
            'border-radius:8px;text-decoration:none;font-weight:600;}' +
            '</style></head><body>' +
            '<h1>' + title + '</h1>' +
            '<img src="' + imgSrc + '" alt="' + title + '">' +
            '<a href="' + dlHref + '" download="' + escHtml(currentAsset.filename) + '">' + downloadText + '</a>' +
            '</body></html>';
        try {
            win.document.open();
            win.document.write(html);
            win.document.close();
        } catch (e) {
            // Fallback to direct download if writing to the new tab fails.
            win.close();
            toast(tr('complete.toastCert'));
            downloadCurrent();
        }
    }

    function prepareCertificate(callback) {
        var canvas = buildCertificateCanvas();
        var id = certificateId(getCompletedAt() || Date.now());
        var filename = 'OSHAService-Certificate-' + id + '.png';
        var dataUrl = canvas.toDataURL('image/png');
        if (canvas.toBlob) {
            canvas.toBlob(function (blob) {
                callback({ dataUrl: dataUrl, blob: blob, filename: filename, toastKey: 'complete.toastCert' });
            }, 'image/png');
        } else {
            callback({ dataUrl: dataUrl, blob: null, filename: filename, toastKey: 'complete.toastCert' });
        }
    }
    function showCertificatePreview() {
        prepareCertificate(function (asset) { openPreview(asset, 'complete.previewCertTitle'); });
    }

    // ---------- restart flow ----------
    function openDialog() {
        var dlg = document.getElementById('restartDialog');
        if (dlg) dlg.hidden = false;
    }
    function closeDialog() {
        var dlg = document.getElementById('restartDialog');
        if (dlg) dlg.hidden = true;
    }
    function resetProgress() {
        try {
            localStorage.removeItem(STATUS_KEY);
            localStorage.removeItem(COMPLETED_AT_KEY);
            localStorage.removeItem(NAME_KEY);
        } catch (_) {}
        try {
            if (typeof moduleStatus !== 'undefined' && moduleStatus) {
                Object.keys(moduleStatus).forEach(function (k) { delete moduleStatus[k]; });
            }
        } catch (_) {}
    }
    function restart() {
        resetProgress();
        window.location.reload();
    }

    // ---------- wiring ----------
    function bind() {
        var nameInput = document.getElementById('certName');
        if (nameInput) nameInput.addEventListener('input', function () {
            setCertName(nameInput.value);
            syncPreviewName();
        });

        var certBtn = document.getElementById('downloadCertBtn');
        if (certBtn) certBtn.addEventListener('click', showCertificatePreview);

        // Preview dialog actions
        var previewClose = document.getElementById('previewCloseBtn');
        if (previewClose) previewClose.addEventListener('click', closePreview);
        var newTabBtn = document.getElementById('previewNewTabBtn');
        if (newTabBtn) newTabBtn.addEventListener('click', openCurrentInNewTab);
        var downloadBtn = document.getElementById('previewDownloadBtn');
        if (downloadBtn) downloadBtn.addEventListener('click', downloadCurrent);
        var previewOverlay = document.getElementById('previewDialog');
        if (previewOverlay) previewOverlay.addEventListener('click', function (e) {
            if (e.target === previewOverlay) closePreview();
        });

        var restartBtn = document.getElementById('restartBtn');
        if (restartBtn) restartBtn.addEventListener('click', openDialog);
        var cancelBtn = document.getElementById('restartCancelBtn');
        if (cancelBtn) cancelBtn.addEventListener('click', closeDialog);
        var confirmBtn = document.getElementById('restartConfirmBtn');
        if (confirmBtn) confirmBtn.addEventListener('click', restart);
        var overlay = document.getElementById('restartDialog');
        if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeDialog(); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { closePreview(); closeDialog(); }
        });
    }

    // Keep the completion panel in sync with progress updates triggered by
    // common.js (module completion, dashboard re-render, language switch).
    var originalUpdateDashboard = window.updateDashboard;
    if (typeof originalUpdateDashboard === 'function') {
        window.updateDashboard = function () {
            var result = originalUpdateDashboard.apply(this, arguments);
            renderCompletion();
            return result;
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { bind(); renderCompletion(); });
    } else {
        bind();
        renderCompletion();
    }

    // Small public surface for diagnostics / manual verification.
    window.HearSafeCompletion = {
        render: renderCompletion,
        certificateDataUrl: function () { return buildCertificateCanvas().toDataURL('image/png'); },
        progress: progress,
        reset: resetProgress
    };
})();
