/* ============================================================
   Noise & Hearing Protection Toolkit · i18n (bilingual: zh / en)
   - Auto-detect browser language (zh => zh, others => en)
   - Manual switch persisted in localStorage
   - Applies all static UI text via data-i18n attributes
   ============================================================ */
(function (global) {
    'use strict';

    var STORAGE_KEY = 'hearsafe_lang';

    // UI dictionary. Keys map to data-i18n values used in HTML.
    var DICT = {
        zh: {
            // brand / nav
            'brand.suffix': '· 噪声与听力防护',
            'nav.home': '首页',
            'nav.noise': '噪声风险',
            'nav.terms': '术语词典',
            'nav.faq': '常见疑问',
            'nav.control': '噪声控制',
            'nav.hcp': '保护计划',
            'nav.calc': '护耳器计算',
            'nav.standards': '标准法规',
            'nav.disclaimer': '免责声明',
            'nav.menu': '菜单',
            'nav.close': '关闭菜单',
            // mobile nav (with icons)
            'mnav.home': '首页',
            'mnav.noise': '噪声风险',
            'mnav.terms': '术语词典',
            'mnav.faq': '常见疑问',
            'mnav.control': '噪声控制',
            'mnav.hcp': '保护计划',
            'mnav.calc': '护耳器计算',
            'mnav.standards': '标准法规',
            'mnav.disclaimer': '免责声明',
            // page titles & meta descriptions
            'doc.home': '噪声与听力防护 · 培训工具箱 | OSHAService',
            'desc.home': 'OSHAService（安全职场）旗下噪声与听力防护培训工具箱，涵盖 GB 23466-2025 等标准，助力企业打造安全的工作环境。',
            'doc.noise': '噪声风险 · 噪声与听力防护 | OSHAService',
            'desc.noise': '学习噪声的物理本质、分贝等级、听力损伤机制，掌握职业噪声风险核心知识。',
            'doc.terms': '术语词典 · 噪声与听力防护 | OSHAService',
            'desc.terms': '掌握 TWA、NRR、SNR、交换率等核心术语，理解中国与国际噪声标准差异。',
            'doc.faq': '常见疑问 · 噪声与听力防护 | OSHAService',
            'desc.faq': '解答多台设备噪声叠加、NRR与SNR区别、双重防护计算等常见疑问。',
            'doc.control': '噪声控制 · 噪声与听力防护 | OSHAService',
            'desc.control': '了解噪声控制的五级金字塔：消除、工程、管理、个体防护与培训监测。',
            'doc.hcp': '保护计划 · 噪声与听力防护 | OSHAService',
            'desc.hcp': '学习听力保护计划的四大要素：噪声监测、听力测试、护听器管理、培训与记录。',
            'doc.calc': '护耳器计算 · 噪声与听力防护 | OSHAService',
            'desc.calc': '在线计算护听器 NRR/SNR 有效降噪值与佩戴后耳内声级，辅助选型决策。',
            'doc.standards': '标准法规 · 噪声与听力防护 | OSHAService',
            'desc.standards': '对比中国 GB、美国 OSHA/NIOSH、欧盟 EN 等主要噪声职业卫生标准。',
            'doc.disclaimer': '免责声明 · 噪声与听力防护 | OSHAService',
            'desc.disclaimer': '阅读噪声与听力防护培训工具箱的免责声明与使用条款。',
            // home
            'home.eyebrow': 'NOISE & HEARING PROTECTION · 7 MODULES',
            'home.title': '噪声与听力防护 · 培训工具箱',
            'home.subtitle': '系统学习噪声防护核心知识，守护职业听力健康',
            'home.progress': '{done} / {total} 模块完成',
            'card.done': '✓ 已完成',
            'card.todo': '待学习',
            // module page
            'module.back': '← 返回',
            'module.placeholderTitle': '模块标题',
            'module.placeholderBadge': '标签',
            'module.step': '第 {cur} / {total} 张',
            'module.prev': '← 上一张',
            'module.next': '下一张 →',
            'module.quizDone': '📝 完成自测 →',
            'module.backHome': '🏠 返回首页',
            'module.finish': '✓ 完成',
            'module.complete': '完成',
            // quiz
            'quiz.submit': '提交答案',
            'quiz.retakeBtn': '重新作答',
            'quiz.resultPass': '🎉 全部答对！恭喜完成本模块！',
            'quiz.resultFail': '答对 {correct}/{total} 题，请复习后再试。',
            'quiz.retake': '重新作答',
            // completion / certificate
            'complete.eyebrow': 'ALL 7 MODULES COMPLETE',
            'complete.title': '课程已全部完成',
            'complete.desc': '你已完成全部 7 个模块的学习与自测。下载结业证书留存成果，或重新开始学习巩固知识。',
            'complete.dateLabel': '完成日期',
            'complete.idLabel': '证书编号',
            'complete.nameLabel': '证书姓名（可选）',
            'complete.namePlaceholder': '输入姓名或留空',
            'complete.downloadCert': '下载结业证书',
            'complete.restart': '重新学习',
            'complete.restartTitle': '重新开始学习？',
            'complete.restartDesc': '这将清除全部学习进度与证书姓名，所有模块会重置为「待学习」。此操作无法撤销。',
            'complete.cancel': '取消',
            'complete.restartConfirm': '确认清除并重新开始',
            'complete.certTitle': '结业证书',
            'complete.certSub': '噪声与听力防护 · 培训工具箱',
            'complete.certLead': '兹证明',
            'complete.certBody': '已完成本工具全部 {total} 个模块的学习，并通过各模块自测',
            'complete.certModulesLabel': '课程内容',
            'complete.certFoot': '本证书由 OSHAService 生成，仅供职业安全健康教育参考，不构成任何正式资质认证。',
            'complete.anonymous': '学习者',
            'complete.toastCert': '结业证书已开始下载',
            'complete.previewCertTitle': '结业证书预览',
            'complete.previewHint': '可长按或右键图片保存；也可在新标签页打开后下载。',
            'complete.openNewTab': '在新标签页打开',
            'complete.downloadFile': '下载文件',
            // footer
            'footer.brandSuffix': '· 噪声与听力防护培训工具箱',
            'footer.home': '首页',
            'footer.disclaimer': '免责声明',
            'footer.copy': '© 2026 OSHAService · 噪声与听力防护培训工具箱 · 内容由AI生成，仅供职业安全健康教育参考',
            // language switch
            'lang.label': '语言',
            'lang.zh': '中文',
            'lang.en': 'EN',
            'lang.switchTo': 'Switch to English',
            'lang.switchToZh': '切换到中文',
            // disclaimer page
            'disclaimer.title': '⚠️ 免责声明',
            'disclaimer.aiTitle': 'AI 生成内容声明',
            'disclaimer.aiBody': '本教学工具（噪声与听力防护培训工具箱）网页的全部内容，包括文字、案例分析、结构组织及界面设计，均由人工智能（AI）生成。内容基于公开可获取的职业卫生标准、学术文献及行业技术资料进行整理与再创作，旨在服务于职业安全健康教育培训目的。',
            'disclaimer.s1': '信息准确性',
            'disclaimer.s1p1': '尽管我们在生成过程中尽力引用权威来源（如 GB 国家标准、OSHA/NIOSH 官方指南、ISO 标准、学术期刊等），但 AI 系统可能存在对原始材料的理解偏差、信息遗漏或表述错误。',
            'disclaimer.s1p2': '本工具不应被用作职业卫生评价、法律诉讼、安全评价报告或工程设计的直接依据。 如需进行上述活动，请务必查阅原始标准原文，并咨询具备资质的职业卫生专业人员、安全工程师或法律顾问。',
            'disclaimer.s2': '安全操作警示',
            'disclaimer.s2p1': '本工具中提到的技术措施、整改建议和管理要求，仅供教学讨论参考。实际生产设施的安全管理必须遵循所在国家/地区的法律法规、强制性标准（如 GB、ISO、OSHA 等）以及企业自身的工艺安全分析（PHA/HAZOP）结论。任何涉及噪声暴露岗位的检维修、动火作业、受限空间作业，必须制定并执行正式的安全作业程序（SOP）和作业许可证制度。',
            'disclaimer.s3': '外部链接',
            'disclaimer.s3p1': '本工具提供的外部链接其内容由第三方拥有和控制。我们不对这些外部网站的可用性、准确性、完整性或时效性承担责任。访问这些链接时，请遵守相应网站的使用条款和隐私政策。',
            'disclaimer.s4': '知识产权',
            'disclaimer.s4p1': '本教学工具（噪声与听力防护培训工具箱）的网页代码与呈现结构由 AI 生成，可供个人学习、企业内部培训及非营利性教育目的自由使用。其中引用的第三方标准、论文及行业资料，其知识产权归原始作者或出版机构所有。',
            'disclaimer.agree': '使用本工具即表示您已阅读并理解上述免责声明。 如发现内容错误或有改进建议，请通过正规教育渠道反馈。'
        },
        en: {
            // brand / nav
            'brand.suffix': '· Noise & Hearing',
            'nav.home': 'Home',
            'nav.noise': 'Noise Risks',
            'nav.terms': 'Key Terms',
            'nav.faq': 'FAQs',
            'nav.control': 'Noise Control',
            'nav.hcp': 'Hearing',
            'nav.calc': 'Calculator',
            'nav.standards': 'Standards',
            'nav.disclaimer': 'Disclaimer',
            'nav.menu': 'Menu',
            'nav.close': 'Close menu',
            // mobile nav (with icons)
            'mnav.home': 'Home',
            'mnav.noise': 'Noise Risks',
            'mnav.terms': 'Key Terms',
            'mnav.faq': 'FAQs',
            'mnav.control': 'Noise Control',
            'mnav.hcp': 'Hearing Program',
            'mnav.calc': 'Calculator',
            'mnav.standards': 'Standards',
            'mnav.disclaimer': 'Disclaimer',
            // page titles & meta descriptions
            'doc.home': 'Noise & Hearing Protection · Training Toolkit | OSHAService',
            'desc.home': 'A noise and hearing protection training toolkit from OSHAService, covering OSHA, NIOSH and EU standards to help build safer workplaces.',
            'doc.noise': 'Noise Risks · Noise & Hearing Protection | OSHAService',
            'desc.noise': 'Learn the physics of sound, decibel levels and hearing damage mechanisms to master occupational noise risks.',
            'doc.terms': 'Key Terms · Noise & Hearing Protection | OSHAService',
            'desc.terms': 'Master TWA, NRR, SNR, exchange rate and other key terms; understand differences between US, EU and international standards.',
            'doc.faq': 'FAQs · Noise & Hearing Protection | OSHAService',
            'desc.faq': 'Answers to common questions on combining noise sources, NRR vs SNR, and double protection calculations.',
            'doc.control': 'Noise Control · Noise & Hearing Protection | OSHAService',
            'desc.control': 'Understand the five-tier hierarchy of controls: elimination, engineering, administrative, PPE, and training & monitoring.',
            'doc.hcp': 'Hearing Program · Noise & Hearing Protection | OSHAService',
            'desc.hcp': 'Learn the four elements of a hearing conservation program: noise monitoring, audiometry, protector management, training & records.',
            'doc.calc': 'Protector Calculator · Noise & Hearing Protection | OSHAService',
            'desc.calc': 'Calculate effective NRR/SNR attenuation and in-ear noise levels to support hearing protector selection.',
            'doc.standards': 'Standards · Noise & Hearing Protection | OSHAService',
            'desc.standards': 'Compare major occupational noise standards: US OSHA/NIOSH, EU EN, and China GB.',
            'doc.disclaimer': 'Disclaimer · Noise & Hearing Protection | OSHAService',
            'desc.disclaimer': 'Read the disclaimer and terms of use for the noise and hearing protection training toolkit.',
            // home
            'home.eyebrow': 'NOISE & HEARING PROTECTION · 7 MODULES',
            'home.title': 'Noise & Hearing Protection · Training Toolkit',
            'home.subtitle': 'Learn the essentials of noise protection and safeguard occupational hearing health',
            'home.progress': '{done} / {total} modules completed',
            'card.done': '✓ Completed',
            'card.todo': 'Not started',
            // module page
            'module.back': '← Back',
            'module.placeholderTitle': 'Module title',
            'module.placeholderBadge': 'Badge',
            'module.step': 'Card {cur} / {total}',
            'module.prev': '← Previous',
            'module.next': 'Next →',
            'module.quizDone': '📝 Take the quiz →',
            'module.backHome': '🏠 Back to Home',
            'module.finish': '✓ Done',
            'module.complete': 'Complete',
            // quiz
            'quiz.submit': 'Submit answers',
            'quiz.retakeBtn': 'Try again',
            'quiz.resultPass': '🎉 All correct! Congratulations on completing this module!',
            'quiz.resultFail': '{correct}/{total} correct. Please review and try again.',
            'quiz.retake': 'Try again',
            // completion / certificate
            'complete.eyebrow': 'ALL 7 MODULES COMPLETE',
            'complete.title': 'All modules completed',
            'complete.desc': 'You have finished every module and passed all self-assessments. Download your certificate, or start again to refresh your knowledge.',
            'complete.dateLabel': 'Completion date',
            'complete.idLabel': 'Certificate ID',
            'complete.nameLabel': 'Name on certificate (optional)',
            'complete.namePlaceholder': 'Enter a name or leave blank',
            'complete.downloadCert': 'Download certificate',
            'complete.restart': 'Start over',
            'complete.restartTitle': 'Start over?',
            'complete.restartDesc': 'This clears all learning progress and the certificate name. Every module will return to "Not started". This cannot be undone.',
            'complete.cancel': 'Cancel',
            'complete.restartConfirm': 'Clear and start over',
            'complete.certTitle': 'CERTIFICATE OF COMPLETION',
            'complete.certSub': 'Noise & Hearing Protection · Training Toolkit',
            'complete.certLead': 'This certificate is proudly presented to',
            'complete.certBody': 'for completing all {total} modules and passing every self-assessment',
            'complete.certModulesLabel': 'Course content',
            'complete.certFoot': 'Issued by OSHAService. For occupational safety education reference only; not a formal qualification.',
            'complete.anonymous': 'Learner',
            'complete.toastCert': 'Certificate download started',
            'complete.previewCertTitle': 'Certificate preview',
            'complete.previewHint': 'Long-press or right-click the image to save, or open it in a new tab to download.',
            'complete.openNewTab': 'Open in new tab',
            'complete.downloadFile': 'Download file',
            // footer
            'footer.brandSuffix': '· Noise & Hearing Protection Toolkit',
            'footer.home': 'Home',
            'footer.disclaimer': 'Disclaimer',
            'footer.copy': '© 2026 OSHAService · Noise & Hearing Protection Toolkit · AI-generated content, for occupational safety education reference only',
            // language switch
            'lang.label': 'Language',
            'lang.zh': '中文',
            'lang.en': 'EN',
            'lang.switchTo': 'Switch to English',
            'lang.switchToZh': '切换到中文',
            // disclaimer page
            'disclaimer.title': '⚠️ Disclaimer',
            'disclaimer.aiTitle': 'AI-Generated Content Statement',
            'disclaimer.aiBody': 'All content on this educational tool (Noise & Hearing Protection Toolkit) — including text, case analyses, structure and interface design — is generated by artificial intelligence (AI). The content is compiled and adapted from publicly available occupational health standards, academic literature and technical resources, for the purpose of occupational safety and health education and training.',
            'disclaimer.s1': 'Accuracy of Information',
            'disclaimer.s1p1': 'Although we strive to cite authoritative sources (such as GB national standards, OSHA/NIOSH official guidance, ISO standards and academic journals), AI systems may misinterpret source material, omit information or contain inaccurate statements.',
            'disclaimer.s1p2': 'This tool must not be used as a direct basis for occupational health assessments, legal proceedings, safety evaluation reports or engineering design. For such activities, always consult the original standards and qualified occupational health professionals, safety engineers or legal counsel.',
            'disclaimer.s2': 'Safety Warning',
            'disclaimer.s2p1': 'The technical measures, remediation recommendations and management requirements mentioned in this tool are for teaching discussion only. Actual safety management of production facilities must comply with the laws, regulations and mandatory standards (such as GB, ISO, OSHA) of the relevant jurisdiction, as well as the conclusions of the enterprise process hazard analysis (PHA/HAZOP). Any maintenance, hot work or confined-space work involving noise-exposed positions must follow formal safe work procedures (SOP) and permit-to-work systems.',
            'disclaimer.s3': 'External Links',
            'disclaimer.s3p1': 'Content of external links provided by this tool is owned and controlled by third parties. We are not responsible for the availability, accuracy, completeness or timeliness of these external websites. When visiting these links, please comply with their terms of use and privacy policies.',
            'disclaimer.s4': 'Intellectual Property',
            'disclaimer.s4p1': 'The web code and presentation structure of this educational tool (Noise & Hearing Protection Toolkit) are AI-generated and may be freely used for personal study, internal corporate training and non-profit educational purposes. The intellectual property rights of cited third-party standards, papers and industry materials belong to their original authors or publishers.',
            'disclaimer.agree': 'By using this tool you acknowledge that you have read and understood the above disclaimer. If you find any errors or have suggestions for improvement, please provide feedback through proper educational channels.'
        }
    };

    function detectLang() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'zh' || saved === 'en') return saved;
        } catch (_) {}
        var nav = (global.navigator && (navigator.language || navigator.userLanguage)) || 'en';
        return String(nav).toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
    }

    var currentLang = detectLang();

    function t(key, vars) {
        var str = (DICT[currentLang] && DICT[currentLang][key]) || (DICT.en[key]) || key;
        if (vars) {
            Object.keys(vars).forEach(function (k) {
                str = str.split('{' + k + '}').join(vars[k]);
            });
        }
        return str;
    }

    function getLang() { return currentLang; }

    // Return the module dataset for the active language.
    // Requires data.js and data.en.js to be loaded before this is called.
    function getModulesData() {
        if (currentLang === 'zh') return global.MODULES_DATA || [];
        return (global.MODULES_DATA_EN && global.MODULES_DATA_EN.length)
            ? global.MODULES_DATA_EN
            : (global.MODULES_DATA || []);
    }

    function setLang(lang) {
        currentLang = (lang === 'zh') ? 'zh' : 'en';
        try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
        document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
        applyStaticText();
    }

    function toggleLang() {
        setLang(currentLang === 'zh' ? 'en' : 'zh');
        // Re-render dynamic areas (dashboard / module page) via hooks
        if (typeof global.onLanguageChanged === 'function') global.onLanguageChanged();
    }

    // Apply translations to all elements carrying data-i18n / data-i18n-* attributes
    function applyStaticText() {
        // text content
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        // title attribute
        document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
        });
        // placeholder attribute
        document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
            el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
        });
        // document title & meta description
        var titleKey = document.body && document.body.getAttribute('data-i18n-doctitle');
        if (titleKey) document.title = t(titleKey);
        var descKey = document.body && document.body.getAttribute('data-i18n-desc');
        if (descKey) {
            var meta = document.querySelector('meta[name="description"]');
            if (meta) meta.setAttribute('content', t(descKey));
        }
        // language switch label
        var langBtn = document.getElementById('langSwitchText');
        if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
        var langBtnTitle = document.getElementById('langSwitch');
        if (langBtnTitle) langBtnTitle.setAttribute('title', currentLang === 'zh' ? 'Switch to English' : '切换到中文');
    }

    function init() {
        document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
        applyStaticText();
        var btn = document.getElementById('langSwitch');
        if (btn) btn.addEventListener('click', toggleLang);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ------------------------------------------------------------
    // ICON SYSTEM — crisp line SVG icons (replaces dated emoji)
    // Kept here so every page has access without a new script tag.
    // ------------------------------------------------------------
    var S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    var ICONS = {
        home:      '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
        noise:     '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 12h2l2-6 3.5 12 3.5-14 3 12 2-4h2"/></svg>',
        terms:     '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 6.5C10 5 7.5 4.5 4 5v13c3.5-.5 6 0 8 1.5 2-1.5 4.5-2 8-1.5V5c-3.5-.5-6 0-8 1.5Z"/><path d="M12 6.5v13"/></svg>',
        faq:       '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.8 2.3c-.9.5-1.3 1.1-1.3 2.1"/><path d="M12 17.2h.01"/></svg>',
        control:   '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
        hcp:       '<svg viewBox="0 0 24 24" ' + S + '><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5a3 3 0 0 1 6 0"/><path d="m9 13 2 2 4-4"/></svg>',
        calc:      '<svg viewBox="0 0 24 24" ' + S + '><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
        standards: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 4v16M5 20h14"/><path d="M12 6 5 9h14l-7-3Z"/><path d="M6 9l-2.5 6h5L6 9ZM18 9l-2.5 6h5L18 9Z"/></svg>',
        disclaimer:'<svg viewBox="0 0 24 24" ' + S + '><path d="M12 3.5 21 19H3L12 3.5Z"/><path d="M12 9v4.5"/><path d="M12 16.8h.01"/></svg>',
        brand:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h2.2l1.8-5 2.8 10 2.6-13 2.4 11 1.7-3H20"/></svg>',
        arrowLeft: '<svg viewBox="0 0 24 24" ' + S + '><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
        check:     '<svg viewBox="0 0 24 24" ' + S + '><path d="m5 12.5 4.5 4.5L19 7"/></svg>'
    };
    function icon(name) { return ICONS[name] || ''; }

    global.iconFor = icon;
    global.HEARSAFE_ICONS = ICONS;

    global.I18N = {
        t: t,
        getLang: getLang,
        setLang: setLang,
        toggle: toggleLang,
        apply: applyStaticText,
        modules: getModulesData,
        icon: icon
    };
})(window);
