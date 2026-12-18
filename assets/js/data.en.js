/* ============================================================
   Noise & Hearing Protection Toolkit · Module Data — English (v3.3-EN)
   Bilingual companion to data.js (Chinese).
   Content focus adapted for an international audience:
   OSHA / NIOSH / EU (EN 352) are presented as the primary
   references; China GB standards are included for reference.
   ============================================================ */
const MODULES_DATA_EN = [{
    id: 'noise',
    icon: '🩺',
    title: 'Noise Risks',
    badge: 'Irreversible',
    desc: 'Physics · Hazards · Decibel levels',
    cards: [{
        title: 'The physics of sound',
        content: `
          <p>Noise is <strong>unwanted sound</strong>; its intensity is measured in <strong>decibels (dB)</strong>. Because human hearing does not respond linearly across frequencies, occupational hygiene practice uses <strong>A-weighting (dBA)</strong> to approximate human perception.</p>
          <div class="highlight-box" style="margin-top:12px;">
            <strong>💡 Key concept:</strong> The decibel scale is logarithmic — every +10 dB means 10× the sound intensity; every +3 dB doubles it.
          </div>
          <div class="highlight-box" style="margin-top:12px;">
            💡 Impulse noise (e.g. gunfire, explosions) behaves differently from steady-state noise and requires protectors specifically rated for impulse noise. The selection methods in the later modules address steady-state noise; impulse noise requires dedicated standards.
          </div>
        `
    }, {
        title: 'Common noise levels',
        content: `
          <div class="db-bar"><span class="label">Whisper</span><div class="track"><div class="bar" style="width:10%;background:#9ca3af;"></div></div><span class="value">30 dB</span></div>
          <div class="db-bar"><span class="label">Normal conversation</span><div class="track"><div class="bar" style="width:25%;background:#9ca3af;"></div></div><span class="value">60 dB</span></div>
          <div class="db-bar"><span class="label">Busy street / office</span><div class="track"><div class="bar" style="width:45%;background:#f59e0b;"></div></div><span class="value">80 dB</span></div>
          <div class="db-bar"><span class="label">Inside a heavy truck</span><div class="track"><div class="bar" style="width:55%;background:#e67e22;"></div></div><span class="value">85 dB</span></div>
          <div class="db-bar"><span class="label">Power drill / motorcycle</span><div class="track"><div class="bar" style="width:80%;background:#ef4444;"></div></div><span class="value">100 dB</span></div>
          <div class="db-bar"><span class="label">Jet aircraft take-off</span><div class="track"><div class="bar" style="width:100%;background:#991b1b;"></div></div><span class="value">120+ dB</span></div>
          <div class="highlight-box warn" style="margin-top:12px;">
            💡 Prolonged exposure at <strong>≥85 dB(A)</strong> carries a risk of permanent hearing damage. (NIOSH REL = 85 dBA; OSHA PEL = 90 dBA over 8 hours.)
          </div>
        `
    }, {
        title: 'How noise damages hearing',
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;">
            <div>
              <p><strong>Hair cells</strong> in the inner ear convert sound vibrations into electrical signals for the brain. Loud noise can <strong>overbend, damage or destroy</strong> these cells, and they do not regenerate. Damage typically begins in the <strong>high-frequency range (3k–6kHz)</strong> and gradually extends into speech frequencies, making communication difficult.</p>
              <div class="highlight-box success" style="margin-top:12px;">
                <strong>⏳ The damage is irreversible — but entirely preventable.</strong> Correct use of hearing protectors is the last line of defence.
              </div>
            </div>
            <div class="hair-cell-wrap">
              <div class="hair-cell">
                <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
                <div class="cell damaged"></div><div class="cell damaged"></div><div class="cell damaged"></div>
                <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
              </div>
              <p style="font-size:0.78rem;color:var(--text-muted);">Healthy (blue) vs damaged (red) hair cells</p>
            </div>
          </div>
          <div style="clear:both;"></div>
        `
    }, {
        title: '📝 Self-check · Noise Risks',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'Which weighting is commonly used in occupational hygiene to approximate human hearing?', opts: ['A-weighting (dBA)', 'C-weighting (dBC)', 'Linear (dB)', 'Z-weighting'], ans: 0 },
            { q: 'Prolonged exposure above what level (per NIOSH REL) carries a risk of permanent hearing damage?', opts: ['75 dB', '80 dB', '85 dB', '90 dB'], ans: 2 },
            { q: 'Which cells in the inner ear convert sound into neural signals?', opts: ['Photoreceptors', 'Hair cells', 'Neurons', 'Supporting cells'], ans: 1 }
        ]
    }]
}, {
    id: 'terms',
    icon: '📖',
    title: 'Key Terms',
    badge: 'Fundamentals',
    desc: 'dBA · NRR · TWA · Exchange rate',
    cards: [{
        title: '📌 Noise exposure metrics',
        content: `
          <dl>
            <dt><strong>TWA</strong> (Time-Weighted Average)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">The equivalent continuous A-weighted sound level over an 8-hour work shift — the core metric for noise exposure in OSHA and international practice. (China GB uses L<sub>EX,8h</sub>.)</dd>
            <dt><strong>dBA</strong> (A-weighted Decibel) / <strong>dBC</strong> (C-weighted Decibel)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);"><strong>dBA</strong> follows human frequency response and is used for routine monitoring; <strong>dBC</strong> has a flat response and is used for peak/impact noise measurement.</dd>
            <dt><strong>Exchange rate</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">The increase in sound level that halves the allowed exposure time. NIOSH and most international standards use <strong>3 dB</strong> (equal-energy principle); OSHA uses 5 dB.</dd>
            <dt><strong>Action level</strong></dt>
            <dd style="color:var(--text-secondary);">The TWA at which a hearing conservation program must be triggered. OSHA sets it at <strong>85 dBA</strong>; NIOSH REL is 85 dBA. (For reference: China commonly uses 80 dBA as a management starting point, with 85 dBA as the mandatory protection threshold.)</dd>
          </dl>
        `
    }, {
        title: '📌 Reading protector labels',
        content: `
          <dl>
            <dt><strong>NRR</strong> (Noise Reduction Rating)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">The US ANSI laboratory rating, common on American products. OSHA enforcement uses <strong>(NRR−7)/2</strong> for a quick A-weighted estimate; NIOSH applies more conservative derating.</dd>
            <dt><strong>SNR</strong> (Single Number Rating)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">The EU EN 352 rating, common on European products. Field estimates typically use <strong>SNR − 4 dB</strong> (84% protection) or SNR − 5 dB (80%).</dd>
            <dt><strong>Which should I use on the job?</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">Under OSHA/NIOSH practice, derate the label value and verify with fit testing. The goal is for the protected in-ear level to fall in the <strong>70–80 dB(A)</strong> range. (For reference: China GB standards use the SNR-requirement, octave-band or HML methods — see the calculator module.)</dd>
            <dt><strong>Effective A-weighted level (L′<sub>p,AX</sub>)</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">The actual A-weighted sound pressure level in the ear canal while wearing protection. The widely accepted target range is <strong>70–80 dB(A)</strong>.</dd>
            <dt><strong>Fit testing</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">Instrument-based verification of how well a protector seals to an individual's ear canal, so the expected attenuation is actually achieved. OSHA treats fit testing as a key element of an effective hearing conservation program. (Also mandatory under China GB 23466-2025, Appendix C.)</dd>
            <dt><strong>Over-protection</strong></dt>
            <dd style="color:var(--text-secondary);">When the in-ear level falls below <strong>70 dB(A)</strong>, alarms and speech may become inaudible — this should be avoided.</dd>
          </dl>
        `
    }, {
        title: '💡 Which calculation method applies?',
        content: `
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 NRR-based estimation (OSHA / NIOSH)</h4>
          <ul>
            <li><strong>OSHA, A-weighted</strong>: effective attenuation ≈ <strong>(NRR − 7) / 2</strong></li>
            <li><strong>OSHA, C-weighted</strong>: effective attenuation ≈ <strong>NRR / 2</strong> (no −7 conversion needed for C-weighting)</li>
            <li><strong>NIOSH derating</strong>: earmuffs −<strong>25%</strong>, formable (foam) plugs −<strong>50%</strong>, other (pre-moulded/custom) plugs −<strong>70%</strong></li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇪🇺 If you have an SNR rating (EN 352)</h4>
          <ul>
            <li>Field estimate ≈ <strong>SNR − 4 dB</strong> (84% protection) or <strong>SNR − 5 dB</strong> (80% protection)</li>
            <li><strong>HML method</strong>: matches protector performance to the high/mid/low-frequency character of the noise</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇨🇳 For reference — China GB 23466-2025</h4>
          <ul>
            <li><strong>SNR-requirement method</strong>: measure the C-weighted level, set a target of 75 dB, derive the required SNR, then select a product</li>
            <li><strong>Octave-band method</strong> for greater accuracy; <strong>HML method</strong> for quick screening</li>
            <li><strong>Double protection</strong>: add <strong>+5 dB</strong> to the higher of the two derated values</li>
          </ul>
          <div class="highlight-box" style="margin-top:12px;">
            💡 Whatever the method, aim for an in-ear level of <strong>70–80 dB(A)</strong> and verify with <strong>fit testing</strong>. Simplified formulas are for initial screening only.
          </div>
        `
    }, {
        title: '📝 Self-check · Key Terms',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'What does TWA stand for?', opts: ['Time-Weighted Average', 'Total Weighted Amplitude', 'Tested Wave Attenuation', 'Time-Weighted Amplitude'], ans: 0 },
            { q: 'An imported plug is labelled NRR = 33. Using the OSHA A-weighted shortcut, the effective attenuation is about:', opts: ['10 dB', '13 dB', '26 dB', '33 dB'], ans: 1 },
            { q: 'Below what in-ear level is generally considered over-protection?', opts: ['60 dB', '65 dB', '70 dB', '75 dB'], ans: 2 }
        ]
    }]
}, {
    id: 'faq',
    icon: '❓',
    title: 'Common Questions',
    badge: 'Frequently confused',
    desc: 'Adding sources · Double protection · Conversions',
    cards: [{
        title: '🔊 Combining noise from multiple machines',
        content: `
          <p>For multiple <strong>uncorrelated</strong> sources, total level = 10·log₁₀(Σ 10^(Lᵢ/10)).</p>
          <ul>
            <li><strong>Two 85 dB sources</strong> → 85 + 10·log₁₀(2) ≈ <strong>88 dB</strong> (+3 dB)</li>
            <li><strong>Three 85 dB sources</strong> → ≈ <strong>89.8 dB</strong> (+4.8 dB)</li>
            <li><strong>Ten 85 dB sources</strong> → <strong>95 dB</strong> (+10 dB)</li>
          </ul>
          <div class="highlight-box" style="margin-top:8px;">
            💡 Each doubling of sound intensity adds <strong>3 dB</strong> to the sound level.
          </div>
        `
    }, {
        title: '🧐 NRR vs SNR: reading the label',
        content: `
          <p><strong>NRR</strong> (common on US brands) is an idealised laboratory value. OSHA derates it in the field — <strong>(NRR−7)/2</strong> for A-weighted environments, <strong>NRR/2</strong> for C-weighted (no −7 conversion needed). NIOSH is even more conservative.</p>
          <p style="margin-top:10px;"><strong>SNR</strong> (common on European brands) is typically estimated in the field as <strong>SNR − 4 dB</strong> in EU practice.</p>
          <p style="margin-top:10px;">In all cases, the real goal is an in-ear level of 70–80 dB(A), verified by fit testing.</p>
          <div class="highlight-box warn" style="margin-top:12px;">
           Never treat the NRR or SNR label value as the actual attenuation on the job. Derating methods differ by country — follow your applicable standard.
          </div>
        `
    }, {
        title: '🛡️ Double protection & exchange rate',
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            <div>
              <h4 style="font-size:0.95rem;font-weight:600;margin-bottom:8px;">Double protection</h4>
              <p>When wearing earmuffs <em>and</em> earplugs, take the <strong>higher of the two derated values</strong> and add <strong>5 dB</strong>.</p>
              <p style="margin-top:8px;font-size:0.9rem;color:var(--text-secondary);">Example: muffs 15 dB, plugs 13 dB → total ≈ 15 + 5 = <strong>20 dB</strong></p>
            </div>
            <div>
              <h4 style="font-size:0.95rem;font-weight:600;margin-bottom:8px;">3 dB vs 5 dB exchange rate</h4>
              <ul>
                <li><strong>3 dB</strong> (NIOSH / EU / most international): level +3 dB → time halved (equal energy)</li>
                <li><strong>5 dB</strong> (OSHA traditional): level +5 dB → time halved, less protective</li>
                <li>NIOSH's 3 dB rule is physically more rigorous</li>
              </ul>
            </div>
          </div>
        `
    }, {
        title: '⏱️ Wear time: why "worn" is not the same as "protected"',
        content: `
          <p>A protector's labelled attenuation assumes it is worn <strong>the entire time</strong>. In reality, even briefly removing it causes protection to collapse. GB 23466-2025 Annex D gives quantified data (for a protector with a labelled PNR of 30 dB):</p>
          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
              <thead>
                <tr style="background:var(--bg-subtle, #f1f5f9);">
                  <th style="text-align:left;padding:8px 10px;border-bottom:1px solid var(--border);">Wear time</th>
                  <th style="text-align:right;padding:8px 10px;border-bottom:1px solid var(--border);">Effective attenuation</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style="padding:6px 10px;border-bottom:1px solid var(--border);">50%</td><td style="text-align:right;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>3 dB</strong></td></tr>
                <tr><td style="padding:6px 10px;border-bottom:1px solid var(--border);">70%</td><td style="text-align:right;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>5 dB</strong></td></tr>
                <tr><td style="padding:6px 10px;border-bottom:1px solid var(--border);">90%</td><td style="text-align:right;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>10 dB</strong></td></tr>
                <tr><td style="padding:6px 10px;border-bottom:1px solid var(--border);">95%</td><td style="text-align:right;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>13 dB</strong></td></tr>
                <tr><td style="padding:6px 10px;border-bottom:1px solid var(--border);">99%</td><td style="text-align:right;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>20 dB</strong></td></tr>
                <tr><td style="padding:6px 10px;">99.9%</td><td style="text-align:right;padding:6px 10px;"><strong>30 dB</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p style="margin-top:10px;font-size:0.88rem;color:var(--text-secondary);">Take them off for 10 minutes and a full day's protection is nearly wiped out — this is why the standard requires continuous wear.</p>
          <div class="highlight-box warn" style="margin-top:12px;">
           Worn only half the time (50%), a 30 dB protector delivers just about <strong>3 dB</strong> of real protection. Choosing the right product is only step one — <strong>continuous wear and a seal check</strong> matter just as much.
          </div>
          <p style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);">Source: GB 23466-2025 Annex D (informative), Table D.1.</p>
        `
    }, {
        title: '📝 Self-check · Common Questions',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'Two 85 dB machines running together produce a level of about:', opts: ['85 dB', '86 dB', '88 dB', '90 dB'], ans: 2 },
            { q: 'For double protection, how many dB are added to the higher derated value?', opts: ['3 dB', '5 dB', '7 dB', '10 dB'], ans: 1 },
            { q: 'Which exchange rate does NIOSH recommend?', opts: ['2 dB', '3 dB', '4 dB', '5 dB'], ans: 1 }
        ]
    }]
}, {
    id: 'control',
    icon: '🛠️',
    title: 'Noise Control',
    badge: 'Hierarchy',
    desc: 'Engineering · Administrative · PPE',
    cards: [{
        title: '🏗️ The hierarchy of controls',
        content: `
          <div class="hierarchy">
            <div class="hierarchy-item hi-1"><span class="num">1</span>Elimination — remove the hazard entirely</div>
            <div class="hierarchy-item hi-2"><span class="num">2</span>Substitution — use quieter equipment / processes</div>
            <div class="hierarchy-item hi-3"><span class="num">3</span>Engineering controls — enclosures, silencers, damping, absorption</div>
            <div class="hierarchy-item hi-4"><span class="num">4</span>Administrative controls — reduce exposure time, rotation, quiet areas</div>
            <div class="hierarchy-item hi-5"><span class="num">5</span>PPE — earplugs, earmuffs (last line of defence)</div>
          </div>
          <div class="highlight-box" style="margin-top:8px;">
            🔺 Priority: Elimination &gt; Engineering &gt; Administrative &gt; PPE. Personal protection is the <strong>last line of defence</strong>.
          </div>
        `
    }, {
        title: '🔧 Engineering control examples',
        content: `
          <ul>
            <li>Install acoustic barriers or enclosures</li>
            <li>Fit rubber vibration isolators to equipment</li>
            <li>Wrap pipes with sound-insulating material</li>
            <li>Use low-noise compressed-air nozzles</li>
            <li>Install sound-absorbing material on walls/ceilings</li>
            <li>Maintain equipment to prevent abnormal noise</li>
          </ul>
          <div class="highlight-box success" style="margin-top:12px;">
            ✅ Engineering controls are the <strong>most reliable</strong> way to reduce noise — address the source first.
          </div>
        `
    }, {
        title: '📋 Administrative controls & PPE',
        content: `
          <ul>
            <li>Rotate staff to reduce each person's exposure time</li>
            <li>Provide a <strong>quiet area</strong> (&lt;80 dB) for breaks</li>
            <li><strong>Offer at least three different types or sizes</strong> of hearing protector</li>
            <li>Conduct regular <strong>fit testing</strong></li>
            <li>Reinforce training to ensure correct use</li>
          </ul>
          <div class="highlight-box warn" style="margin-top:12px;">
           PPE effectiveness depends heavily on <strong>correct fit and wear time</strong> — training and supervision are essential.
          </div>
        `
    }, {
        title: '📝 Self-check · Noise Control',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'Which level has the highest priority in the hierarchy of controls?', opts: ['PPE', 'Administrative controls', 'Engineering controls', 'Elimination / substitution'], ans: 3 },
            { q: 'Which of the following is an engineering control?', opts: ['Job rotation', 'Wearing earplugs', 'Installing a noise enclosure', 'Setting up a quiet area'], ans: 2 },
            { q: 'PPE is considered which line of defence in the hierarchy?', opts: ['First', 'Second', 'Third', 'Last'], ans: 3 }
        ]
    }]
}, {
    id: 'hcp',
    icon: '📋',
    title: 'Hearing Program',
    badge: 'Elements',
    desc: 'HCP elements & implementation',
    cards: [{
        title: '📊 Noise monitoring',
        content: `
          <ul>
            <li>Have a competent professional draw a <strong>noise map</strong> identifying high-noise areas (&gt;85 dBA)</li>
            <li>Set the monitoring interval based on your risk assessment and local regulations; <strong>repeat monitoring when process, equipment or controls change in ways that may raise exposure</strong> (OSHA sets no fixed retest interval)</li>
            <li>Re-assess immediately after any process or layout change</li>
            <li><strong>Post the results</strong> and communicate them to all affected employees</li>
          </ul>
        `
    }, {
        title: '🩺 Audiometric testing',
        content: `
          <ul>
            <li><strong>Baseline test</strong>: before first exposure (OSHA: within <strong>6 months</strong> of first exposure; mobile test vans may extend to 12 months), preceded by at least 14 hours of quiet</li>
            <li><strong>Annual test</strong>: once a year, pre-shift, compared against the baseline</li>
            <li>If threshold at any high frequency (3k/4k/6kHz) shifts <strong>≥10 dB</strong>, retest</li>
            <li>Apply <strong>ISO 1999</strong> age correction to separate normal ageing from noise effects</li>
          </ul>
          <div class="highlight-box" style="margin-top:8px;">
            📌 Audiometry is the <strong>most direct objective measure</strong> of program effectiveness.
          </div>
        `
    }, {
        title: '🛡️ Protector management',
        content: `
          <ul>
            <li>Protectors are <strong>required</strong> where exposure ≥85 dBA</li>
            <li>Where exposure is ≥80 dBA, protectors should be <strong>offered and encouraged</strong></li>
            <li>Offer several types (foam, pre-formed, earmuffs) — <strong>at least three different types or sizes</strong></li>
            <li>Inspect use regularly and correct immediately</li>
            <li>Keep <strong>issuance and replacement records</strong></li>
            <li>After selection, perform <strong>fit testing</strong> to confirm a good seal</li>
          </ul>
        `
    }, {
        title: '📚 Training & records',
        content: `
          <ul>
            <li>Train every new employee on correct protector use</li>
            <li>Provide annual refresher training</li>
            <li>Retain noise surveys, audiometric records and protector issuance records <strong>per applicable requirements</strong> (China: occupational health archives; OSHA: audiometric records for the duration of employment — many employers keep them 30 years after leaving)</li>
            <li>Training should cover noise hazards, protector use and the audiometric testing process</li>
          </ul>
          <div class="highlight-box success" style="margin-top:8px;">
            ✅ Complete records are the <strong>foundation of compliance</strong> and of continuous improvement.
          </div>
        `
    }, {
        title: '📝 Self-check · Hearing Program',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'Under OSHA, the baseline audiogram must be completed within how long of first noise exposure?', opts: ['7 days', '1 month', '6 months', '2 years'], ans: 2 },
            { q: 'OSHA requires how much quiet time before an audiometric test?', opts: ['2 hours', '4 hours', '8 hours', 'At least 14 hours'], ans: 3 },
            { q: 'OSHA requires audiometric records to be kept at least until:', opts: ['End of employment', '1 year after leaving', '5 years after leaving', 'No retention required'], ans: 0 }
        ]
    }]
}, {
    id: 'calc',
    icon: '🧮',
    title: 'Protector Calculator',
    badge: 'Interactive',
    desc: 'NRR/SNR · Double protection',
    cards: [{
        title: '🧮 Attenuation estimates: methods compared',
        content: `
          <div class="highlight-box danger calc-note" style="background:#fef2f2;border-color:#ef4444;margin-bottom:16px;padding:16px 16px 16px 42px;">
            <strong>This calculator compares simplified estimation methods from different countries for teaching purposes only.</strong><br>
            For formal selection, measure the actual C-weighted level or octave-band data and use a recognised method (NRR derating / SNR requirement / octave-band / HML) under your applicable standard.
          </div>
          <p style="font-weight:500;color:var(--text-secondary);margin-bottom:12px;">Enter the labelled attenuation values to compare results across methods.</p>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
            ※ The +5 dB double-protection rule follows GB 23466-2025 clause 6.3.3.2 b): for combined earmuff and earplug use, the estimated total attenuation is the higher of the two values plus 5 dB. It is applied uniformly across methods here for comparison.
          </p>
          <div class="calc-grid">
            <div class="calc-field">
              <label>Workplace noise dB(A)</label>
              <input type="number" id="envNoise" value="88" min="50" max="140" step="1">
            </div>
            <div class="calc-field">
              <label>NRR (US label)</label>
              <input type="number" id="nrVal" value="33" min="0" max="40">
            </div>
            <div class="calc-field">
              <label>SNR (EU label)</label>
              <input type="number" id="snrVal" value="31" min="0" max="40">
            </div>
            <div class="calc-field">
              <label>Double protection (higher value +5 dB)</label>
              <select id="doubleVal">
                <option value="0">No</option>
                <option value="1">Yes (+5 dB)</option>
              </select>
            </div>
          </div>
          <div class="calc-result-box" id="calcResultBox">
            <div class="grid-2col">
              <div><strong>🇺🇸 OSHA (A-weighted)</strong> attenuation = <span class="val" id="oshaA">13.0</span> dB</div>
              <div>In-ear level ≈ <span class="val" id="oshaA_ear">75.0</span> dB(A)</div>
              <div><strong>🇺🇸 OSHA (C-weighted)</strong> attenuation = <span class="val" id="oshaC">16.5</span> dB</div>
              <div>In-ear level ≈ <span class="val" id="oshaC_ear">71.5</span> dB(A)</div>
              <div><strong>🇺🇸 NIOSH (plugs)</strong> attenuation = <span class="val" id="niosh">16.5</span> dB</div>
              <div>In-ear level ≈ <span class="val" id="niosh_ear">71.5</span> dB(A)</div>
              <div><strong>🇪🇺 EU (SNR−4)</strong> attenuation = <span class="val" id="euSnr">27.0</span> dB</div>
              <div>In-ear level ≈ <span class="val" id="euSnr_ear">61.0</span> dB(A)</div>
            </div>
            <div style="padding-bottom:10px;border-bottom:1px solid var(--border);">
              <strong>🇨🇳 GB requirement (reference)</strong> (assume L<sub>p,C</sub> ≈ L<sub>p,A</sub> + 2 dB, target L'<sub>p,AX</sub> = 75 dB)<br>
              SNR<sub>x</sub> = (workplace noise + 2) − 75 = <span class="val" id="gbDemand">15.0</span> dB
              <span style="font-size:0.75rem;color:var(--text-muted);"> — select products with SNR₈₄ within ±5 dB of the requirement</span>
            </div>
            <div style="margin-top:10px;">
              <div style="font-weight:600;">📊 Conservative conclusion (minimum of OSHA-A / NIOSH / EU)</div>
              <div style="margin-top:4px;">In-ear level ≈ <span class="val" id="conservativeEar">75.0</span> dB(A)
                <span class="status-tag status-ok" id="statusTag">🟢 Good (75–80)</span>
              </div>
            </div>
          </div>
          <div class="highlight-box" style="margin-top:12px;">
            📌 Preferred target: in-ear level within <strong>70–80 dB(A)</strong>. Per GB 23466-2025 Table 2: ≥85 inadequate, 80–85 acceptable, 70–75 acceptable, &lt;70 over-protection (blocks communication).
          </div>
        `
    }, {
        title: '📋 Quick reference card',
        content: `
          <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:12px;">
            💡 A given product carries either an NRR or an SNR label; both systems are shown side by side here for comparison.
          </p>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 If you have NRR (OSHA shortcut)</h4>
          <ul>
            <li>A-weighted: effective attenuation ≈ <strong>(NRR − 7) / 2</strong></li>
            <li>C-weighted: effective attenuation ≈ <strong>NRR / 2</strong> (no −7 conversion needed)</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 NIOSH — more conservative derating</h4>
          <ul>
            <li>Earmuffs: NRR − <strong>25%</strong>; formable/foam plugs: NRR − <strong>50%</strong>; other plugs: NRR − <strong>70%</strong></li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇪🇺 If you have SNR (EU shortcut)</h4>
          <ul>
            <li>Effective attenuation ≈ <strong>SNR − 4 dB</strong> (84% protection) or SNR − 5 dB (80%)</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇨🇳 China GB 23466-2025 (reference)</h4>
          <ul>
            <li>Target in-ear level <strong>70–80 dB(A)</strong>; methods: SNR-requirement / octave-band / HML; double protection: higher value + 5 dB</li>
          </ul>
          <div class="highlight-box warn" style="margin-top:12px;">
           Inadequate: ≥85 dB(A) still risks hearing damage<br>
           Acceptable: 80–85 dB(A) and 70–75 dB(A)<br>
           Over-protection: &lt;70 dB(A) impairs speech and alarm recognition<br>
            💡 Real-world performance depends on fit — verify with <strong>fit testing</strong>.
          </div>
        `
    }, {
        title: '📝 Self-check · Calculator',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'An imported plug is labelled NRR = 33. Under the OSHA A-weighted shortcut, what is the approximate effective attenuation? And how should you select a protector formally under GB standards?', opts: ['26 dB — buy directly', '13 dB — use a formal selection method (derating, SNR requirement or octave-band) with measured site data', '33 dB — use the label value', '16.5 dB — apply NIOSH derating'], ans: 1 },
            { q: 'For double protection, how many dB are added to the higher derated value?', opts: ['3 dB', '5 dB', '7 dB', '10 dB'], ans: 1 },
            { q: 'What is the ideal in-ear level range?', opts: ['60–70 dB', '70–80 dB', '80–90 dB', '85–95 dB'], ans: 1 }
        ]
    }]
}, {
    id: 'standards',
    icon: '📜',
    title: 'Standards',
    badge: 'Global comparison',
    desc: 'OSHA · NIOSH · EU · GB',
    cards: [{
        title: '🌍 Major standards at a glance',
        content: `
          <div class="table-wrap">
            <table>
              <thead><tr>
                <th>Metric</th>
                <th><span class="tag tag-osha">OSHA (US)</span></th>
                <th><span class="tag tag-niosh">NIOSH (US)</span></th>
                <th><span class="tag tag-eu">EU</span></th>
                <th><span class="tag tag-gb">GB (China, ref.)</span></th>
              </tr></thead>
              <tbody>
                <tr><td><strong>8-hour limit</strong></td><td>90 dB(A) (PEL)</td><td>85 dB(A) (REL)</td><td>87 dB(A) (limit)</td><td>85 dB(A)</td></tr>
                <tr><td><strong>Action level</strong></td><td>85 dB(A) (AL)</td><td>85 dB(A)</td><td>80 / 85 dB(A)</td><td>80 dB(A)</td></tr>
                <tr><td><strong>Exchange rate</strong></td><td>5 dB</td><td>3 dB</td><td>3 dB</td><td>3 dB</td></tr>
                <tr><td><strong>Peak limit</strong></td><td>140 dB</td><td>140 dB(C)</td><td>137 dB(C)</td><td>140 dB(C)</td></tr>
                <tr><td><strong>Protector method</strong></td><td>NRR derating (NRR−7)/2 or NRR/2</td><td>Spectral or NRR derating (muffs −25% / plugs −50%)</td><td>SNR −4/−5; HML</td><td>GB Annex B (SNR-req / octave-band / HML)</td></tr>
                <tr><td><strong>Health surveillance</strong></td><td>≥85 dB annually</td><td>Recommended annually</td><td>Per member state</td><td>≥85 dB annually</td></tr>
              </tbody>
            </table>
          </div>
          <div class="highlight-box" style="margin-top:12px;">
            📌 China GB standards are included here for reference; check the requirements that apply in your jurisdiction.
          </div>
        `
    }, {
        title: '📌 China GB 23466-2025 (for reference)',
        content: `
          <div style="background:#dbeafe;border-radius:var(--radius-sm);padding:16px 20px;border:1px solid #bfdbfe;">
            <p style="font-weight:600;font-size:1rem;color:#1e40af;">In force since 1 September 2026 (mandatory in China)</p>
            <p style="margin-top:6px;font-size:0.9rem;">Key changes versus the previous GB/T 23466-2009:</p>
            <ul style="margin-top:8px;list-style-type:disc;padding-left:20px;">
              <li>Revised definitions of "earmuff", "earplug" and "protection rate"</li>
              <li>Added 8h equivalent level and 40h-per-week equivalent level</li>
              <li>Added functional classification of hearing protectors (basic / with communication)</li>
              <li>Selection should be based on the actual noise spectrum to avoid over-protection</li>
              <li>New Chapter 7: use training, precautions and feedback</li>
              <li>New Chapter 8: maintenance and care</li>
              <li>Mandates at least 3 protectors and fit testing</li>
            </ul>
          </div>
          <div class="highlight-box warn" style="margin-top:12px;">
           This mandatory standard is already in force in China — check your practices against the new requirements to ensure compliance.
          </div>
        `
    }, {
        title: '📝 Self-check · Standards',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'The OSHA 8-hour permissible exposure limit (PEL) is:', opts: ['80 dB(A)', '85 dB(A)', '87 dB(A)', '90 dB(A)'], ans: 3 },
            { q: 'For reference — GB 23466-2025 requires employers to offer at least how many protector options?', opts: ['1', '2', '3', '4'], ans: 2 },
            { q: 'Which exchange rate does OSHA use?', opts: ['3 dB', '4 dB', '5 dB', '6 dB'], ans: 2 }
        ]
    }]
}];

window.MODULES_DATA_EN = MODULES_DATA_EN;
