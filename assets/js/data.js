/* ============================================================
   Noise & Hearing Protection Toolkit · Module Data (v3.3)
   最终上线版本
   修正：删除 hcp 噪声监测卡片中重复的基线测试条目
   ============================================================ */
const MODULES_DATA = [{
    id: 'noise',
    icon: '🩺',
    title: '噪声风险',
    badge: '不可逆',
    desc: '原理 · 危害 · 分贝等级',
    cards: [{
        title: '声音的物理本质',
        content: `
          <p>噪声是 <strong>不期望听到的声音</strong>，其强度用 <strong>分贝 (Decibel, dB)</strong> 衡量。人耳对频率的响应并非线性，因此职业卫生中普遍采用 <strong>A计权 (A-weighted, dBA)</strong> 来模拟人耳感知。</p>
          <div class="highlight-box" style="margin-top:12px;">
            <strong>💡 关键概念：</strong> 分贝是对数单位，每增加 10 dB，声强增加 10 倍；每增加 3 dB，声强翻倍。
          </div>
          <div class="highlight-box" style="margin-top:12px;">
            💡 脉冲噪声（如枪炮、爆炸）与稳态噪声的物理特性不同，其防护需选用具备脉冲噪声防护能力的专用护听器。本工具后续模块主要针对稳态噪声选型，脉冲噪声需参考专门标准。
          </div>
        `
    }, {
        title: '常见噪声级一览',
        content: `
          <div class="db-bar"><span class="label">耳语</span><div class="track"><div class="bar" style="width:10%;background:#9ca3af;"></div></div><span class="value">30 dB</span></div>
          <div class="db-bar"><span class="label">正常交谈</span><div class="track"><div class="bar" style="width:25%;background:#9ca3af;"></div></div><span class="value">60 dB</span></div>
          <div class="db-bar"><span class="label">闹市/嘈杂办公室</span><div class="track"><div class="bar" style="width:45%;background:#f59e0b;"></div></div><span class="value">80 dB</span></div>
          <div class="db-bar"><span class="label">重型卡车内部</span><div class="track"><div class="bar" style="width:55%;background:#e67e22;"></div></div><span class="value">85 dB</span></div>
          <div class="db-bar"><span class="label">电钻/摩托车</span><div class="track"><div class="bar" style="width:80%;background:#ef4444;"></div></div><span class="value">100 dB</span></div>
          <div class="db-bar"><span class="label">喷气式飞机起飞</span><div class="track"><div class="bar" style="width:100%;background:#991b1b;"></div></div><span class="value">120+ dB</span></div>
          <div class="highlight-box warn" style="margin-top:12px;">
            💡 长期暴露于 <strong>≥85 dB(A)</strong> 的环境，即存在永久性听力损伤风险。
          </div>
        `
    }, {
        title: '听力损伤机制',
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;">
            <div>
              <p>内耳中的<strong>毛细胞</strong>负责将声波振动转化为神经电信号。强噪声会使毛细胞<strong>过度弯曲、断裂</strong>，且无法再生。初期损伤发生在 <strong>高频 (3k–6kHz)</strong>，逐渐累及语言频率，导致沟通障碍。</p>
              <div class="highlight-box success" style="margin-top:12px;">
                <strong>⏳ 损伤不可逆，但完全可预防</strong> —— 正确使用护听器是最后一道防线。
              </div>
            </div>
            <div class="hair-cell-wrap">
              <div class="hair-cell">
                <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
                <div class="cell damaged"></div><div class="cell damaged"></div><div class="cell damaged"></div>
                <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
              </div>
              <p style="font-size:0.78rem;color:var(--text-muted);">健康（蓝色）vs 受损（红色）毛细胞</p>
            </div>
          </div>
          <div style="clear:both;"></div>
        `
    }, {
        title: '📝 自测 · 噪声风险',
        type: 'quiz',
        content: '',
        questions: [
            { q: '职业卫生中普遍采用哪种计权方式来模拟人耳感知？', opts: ['A计权 (dBA)', 'C计权 (dBC)', '线性 (dB)', 'Z计权'], ans: 0 },
            { q: '长期暴露于多少 dB(A) 以上即存在永久性听力损伤风险？', opts: ['75 dB', '80 dB', '85 dB', '90 dB'], ans: 2 },
            { q: '内耳中负责将声波转化为神经电信号的细胞是？', opts: ['感光细胞', '毛细胞', '神经元', '支持细胞'], ans: 1 }
        ]
    }]
}, {
    id: 'terms',
    icon: '📖',
    title: '术语词典',
    badge: '基础概念',
    desc: 'dBA · NRR · TWA · 交换率',
    cards: [{
        title: '📌 噪声评价指标',
        content: `
          <dl>
            <dt><strong>TWA</strong> (Time-Weighted Average, 时间加权平均)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">8小时工作日的等效连续A计权声级，是衡量噪声暴露的核心指标。中国 GB 对应术语为 <strong>L<sub>EX,8h</sub>（8h 等效声级）</strong>。</dd>
            <dt><strong>dBA</strong> (A-weighted Decibel, A计权分贝) / <strong>dBC</strong> (C-weighted Decibel, C计权分贝)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);"><strong>dBA</strong> 模拟人耳频率响应，用于日常监测；<strong>dBC</strong> 平坦响应，用于峰值/冲击噪声测量。</dd>
            <dt><strong>交换率 (Exchange Rate)</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">声级增加时允许暴露时间减半的速率。中国/国际采用 <strong>3dB</strong>（等能量原则），OSHA采用 5dB。</dd>
            <dt><strong>行动水平 (Action Level)</strong></dt>
            <dd style="color:var(--text-secondary);">当 TWA 达到此值即需启动听力保护计划。美国 OSHA 为 85 dBA；中国实践中常以 <strong>80 dBA</strong> 作为管理起点的参考值，强制佩戴门槛为 85 dBA。</dd>
          </dl>
        `
    }, {
        title: '📌 护听器相关：读懂产品标签',
        content: `
          <dl>
            <dt><strong>NRR</strong> (Noise Reduction Rating)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">美国 ANSI 实验室测试值，常见于美国品牌产品。OSHA 在实际执法中会用 <strong>(NRR−7)/2</strong> 做快速估算——但这是美国做法。</dd>
            <dt><strong>SNR</strong> (Single Number Rating)</dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">欧盟 EN 352 的标称值，常见于欧洲品牌。EU 现场估算通常用 <strong>SNR − 4 dB</strong>（84% 保护率）。GB 标准不直接套用这些简化公式。</dd>
            <dt><strong>那在中国怎么选？</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">GB 标准推荐用 <strong>SNR 需求值法、倍频带法或 HML 法</strong>，核心目标是让佩戴后耳内声级落在 <strong>70–80 dB(A)</strong>。</dd>
            <dt><strong>有效的 A 计权声压级 (L′<sub>p,AX</sub>)</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">佩戴护听器后耳内实际 A 计权声压级。行业公认的理想范围是 <strong>70~80 dB(A)</strong>。</dd>
            <dt><strong>适合性检验 (Fit Testing)</strong></dt>
            <dd style="margin-bottom:0.8rem;color:var(--text-secondary);">利用仪器验证护听器与个体耳道的密合程度，确保实际降噪达到预期。GB 23466-2025 将其列为必须步骤（附录 C）。</dd>
            <dt><strong>过度保护 (Over-protection)</strong></dt>
            <dd style="color:var(--text-secondary);">佩戴后耳内声级低于 <strong>70 dB(A)</strong>，可能阻碍警报和语言沟通，应避免。</dd>
          </dl>
        `
    }, {
        title: '💡 不同场景下，你会遇到哪些计算方法？',
        content: `
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇨🇳 在国内工厂选型时（GB 23466-2025）</h4>
          <ul>
            <li><strong>SNR 需求值法</strong>：测出现场的 C 计权声压级 L<sub>p,C</sub>，设定目标 L'<sub>p,AX</sub>（建议 75 dB），算出需要的 SNR 值，再去选产品。</li>
            <li><strong>倍频带法</strong>：如果测了各频率的噪声数据，可以更精确地计算佩戴后的耳内声级。</li>
            <li><strong>HML 法</strong>：根据噪声的高频/中频/低频特性，快速判断护听器是否适用。</li>
            <li><strong>双重防护</strong>：耳罩+耳塞时，在较高声衰减值基础上 <strong>+5 dB</strong>。</li>
            <li><strong>目标</strong>：L'<sub>p,AX</sub> 控制在 <strong>70–80 dB(A)</strong>。</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 如果你手头只有美国产品的 NRR 标称值，想快速估算（OSHA）</h4>
          <ul>
            <li>A 计权环境：有效降噪 ≈ <strong>(NRR − 7) / 2</strong></li>
            <li>C 计权环境：有效降噪 ≈ <strong>NRR / 2</strong>（C 计权无需 −7 转换修正）</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 NIOSH 推荐更保守的降额</h4>
          <ul>
            <li>耳罩：NRR 减 <strong>25%</strong></li>
            <li>可成型（泡沫）耳塞：NRR 减 <strong>50%</strong></li>
            <li>其他耳塞（预成型/定制）：NRR 减 <strong>70%</strong></li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇪🇺 如果你使用的是欧洲产品（EN 352）</h4>
          <ul>
            <li>通常按 <strong>SNR − 4 dB</strong>（84% 保护率）或 <strong>SNR − 5 dB</strong>（80% 保护率）估算现场效果。</li>
          </ul>
          <div class="highlight-box" style="margin-top:12px;">
            💡 实际选型时，应以 <strong>佩戴后耳内声级 70–80 dB(A)</strong> 为黄金目标，并配合 <strong>适合性检验</strong> 验证。各国简化法仅供初步筛选参考。
          </div>
        `
    }, {
        title: '📝 自测 · 术语词典',
        type: 'quiz',
        content: '',
        questions: [
            { q: 'TWA 代表什么含义？', opts: ['时间加权平均声级', '峰值声压级', '噪声衰减等级', '单值等级'], ans: 0 },
            { q: '你在仓库看到一批进口耳塞，标称 NRR = 33。如果按美国 OSHA 的简化法（A 计权环境）估算，有效降噪大约是多少？', opts: ['10 dB', '13 dB', '26 dB', '33 dB'], ans: 1 },
            { q: '佩戴后耳内声级低于多少 dB(A) 属于过度保护？', opts: ['60 dB', '65 dB', '70 dB', '75 dB'], ans: 2 }
        ]
    }]
}, {
    id: 'faq',
    icon: '❓',
    title: '常见疑问',
    badge: '易混淆',
    desc: '叠加计算 · 双护听器 · 换算',
    cards: [{
        title: '🔊 多台设备噪声叠加',
        content: `
          <p>多个<strong>不相关</strong>声源叠加，总声压级 = 10·log₁₀(Σ 10^(Lᵢ/10))。</p>
          <ul>
            <li><strong>两台 85 dB</strong> → 85 + 10·log₁₀(2) ≈ <strong>88 dB</strong> (+3 dB)</li>
            <li><strong>三台 85 dB</strong> → 85 + 10·log₁₀(3) ≈ <strong>89.8 dB</strong> (+4.8 dB)</li>
            <li><strong>十台 85 dB</strong> → 85 + 10 = <strong>95 dB</strong> (+10 dB)</li>
          </ul>
          <div class="highlight-box" style="margin-top:8px;">
            💡 声强每翻一倍，声压级增加 <strong>3 dB</strong>。
          </div>
        `
    }, {
        title: '🧐 NRR 和 SNR：读懂产品标签的差异',
        content: `
          <p>如果你拿到的产品说明书上写的是 <strong>NRR</strong>（常见于美国进口品牌），要知道这是实验室理想值。美国 OSHA 现场估算时会打折使用——A 计权环境用 <strong>(NRR−7)/2</strong>，C 计权环境用 <strong>NRR/2</strong>（C 计权无需 −7 转换修正）。但在中国，这不是我们的正式选型依据。</p>
          <p style="margin-top:10px;">如果你看到的是 <strong>SNR</strong>（常见于欧洲品牌），EU 现场通常按 <strong>SNR − 4 dB</strong> 估算（84% 保护率）。</p>
          <p style="margin-top:10px;">中国 GB 标准有自己的筛选逻辑：先测现场 C 计权声压级，算出需要多少 SNR，再去挑产品——详见本工具的「护耳器计算」模块。</p>
          <div class="highlight-box warn" style="margin-top:12px;">
           切勿直接将 NRR 或 SNR 标称值当作实际降噪效果！不同国家估算方法不同，在中国请遵循 GB 标准方法。
          </div>
        `
    }, {
        title: '🛡️ 双重防护 & 交换率',
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            <div>
              <h4 style="font-size:0.95rem;font-weight:600;margin-bottom:8px;">双重防护</h4>
              <p>佩戴耳罩+耳塞（双重防护）时，在<strong>两者中降额后降噪值较高</strong>的基础上，额外增加 <strong>5 dB</strong>。</p>
              <p style="margin-top:8px;font-size:0.9rem;color:var(--text-secondary);">示例：耳罩降噪 15 dB，耳塞降噪 13 dB → 总有效降噪 = 15 + 5 = <strong>20 dB</strong></p>
            </div>
            <div>
              <h4 style="font-size:0.95rem;font-weight:600;margin-bottom:8px;">交换率 3 dB vs 5 dB</h4>
              <ul>
                <li><strong>3 dB 交换率</strong>（GB/NIOSH/EU）：声级每增 3 dB，时间减半（等能量）</li>
                <li><strong>5 dB 交换率</strong>（OSHA 传统）：声级每增 5 dB，时间减半，较宽松</li>
                <li>中国标准采用 <strong>3 dB</strong>，物理上更严谨</li>
              </ul>
            </div>
          </div>
        `
    }, {
        title: '⏱️ 佩戴时间：为什么「戴了」不等于「护住了」',
        content: `
          <p>护听器的标称降噪值是<strong>全程佩戴</strong>下的实验室结果。现实中哪怕短暂摘下，保护效果也会断崖式下降。GB 23466‑2025 附录 D 给出了一组量化数据（以标称降噪 PNR = 30 dB 的护听器为例）：</p>
          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
              <thead>
                <tr style="background:var(--bg-subtle, #f1f5f9);">
                  <th style="text-align:left;padding:8px 10px;border-bottom:1px solid var(--border);">佩戴时间占比</th>
                  <th style="text-align:right;padding:8px 10px;border-bottom:1px solid var(--border);">实际有效衰减</th>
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
          <p style="margin-top:10px;font-size:0.88rem;color:var(--text-secondary);">摘下 10 分钟，一整天的防护就几乎归零——这就是标准要求「全程佩戴」的原因。</p>
          <div class="highlight-box warn" style="margin-top:12px;">
           只戴一半时间（50%），30 dB 的护听器实际只有约 <strong>3 dB</strong> 的效果。选对产品只是第一步，<strong>全程佩戴 + 密合性检查</strong>同样关键。
          </div>
          <p style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);">数据来源：GB 23466‑2025 附录 D（资料性）表 D.1。</p>
        `
    }, {
        title: '📝 自测 · 常见疑问',
        type: 'quiz',
        content: '',
        questions: [
            { q: '两台 85 dB 的设备同时运行，总声压级约为？', opts: ['85 dB', '86 dB', '88 dB', '90 dB'], ans: 2 },
            { q: '双重防护时，在较高降噪值基础上额外增加多少 dB？', opts: ['3 dB', '5 dB', '7 dB', '10 dB'], ans: 1 },
            { q: '中国 GB 标准采用的交换率是？', opts: ['2 dB', '3 dB', '4 dB', '5 dB'], ans: 1 }
        ]
    }]
}, {
    id: 'control',
    icon: '🛠️',
    title: '噪声控制',
    badge: '层级',
    desc: '工程 · 管理 · 个体防护',
    cards: [{
        title: '🏗️ 控制层级（金字塔）',
        content: `
          <div class="hierarchy">
            <div class="hierarchy-item hi-1"><span class="num">1</span>消除 / 替代 — 采用低噪设备、工艺</div>
            <div class="hierarchy-item hi-2"><span class="num">2</span>工程控制 — 隔音罩、消音器、减振、吸声</div>
            <div class="hierarchy-item hi-3"><span class="num">3</span>管理控制 — 缩短暴露时间、轮岗、安静区</div>
            <div class="hierarchy-item hi-4"><span class="num">4</span>个体防护 — 耳塞、耳罩（最后防线）</div>
            <div class="hierarchy-item hi-5"><span class="num">5</span>培训与听力监测 — 持续改进</div>
          </div>
          <div class="highlight-box" style="margin-top:8px;">
            🔺 优先顺序：消除 > 工程 > 管理 > 个体防护。个体防护是 <strong>最后一道防线</strong>。
          </div>
        `
    }, {
        title: '🔧 工程控制实例',
        content: `
          <ul>
            <li>安装隔音屏障或隔音房</li>
            <li>设备加装橡胶减振垫</li>
            <li>管道包裹隔声材料</li>
            <li>使用低噪声压缩空气喷嘴</li>
            <li>在墙壁/屋顶安装吸声材料</li>
            <li>设备维护保养，减少异常噪声</li>
          </ul>
          <div class="highlight-box success" style="margin-top:12px;">
            ✅ 工程控制是 <strong>最可靠</strong> 的降噪手段，应从源头减少噪声产生。
          </div>
        `
    }, {
        title: '📋 管理及个体防护',
        content: `
          <ul>
            <li>制定轮岗制度，减少每人暴露时间</li>
            <li>设立 <strong>安静区</strong> (&lt;80 dB) 供工间休息</li>
            <li><strong>应提供至少三种不同形式或规格的护听器</strong>供员工选择</li>
            <li>定期开展 <strong>护听器适合性检验</strong></li>
            <li>强化培训，确保正确佩戴</li>
          </ul>
          <div class="highlight-box warn" style="margin-top:12px;">
           个体防护的有效性高度依赖 <strong>正确佩戴</strong>，培训与监督不可忽视。
          </div>
        `
    }, {
        title: '📝 自测 · 噪声控制',
        type: 'quiz',
        content: '',
        questions: [
            { q: '噪声控制层级中，优先级最高的是？', opts: ['个体防护', '管理控制', '工程控制', '消除/替代'], ans: 3 },
            { q: '以下哪项属于工程控制措施？', opts: ['轮岗制度', '佩戴耳塞', '安装隔音罩', '设立安静区'], ans: 2 },
            { q: '个体防护在控制层级中属于第几道防线？', opts: ['第一道', '第二道', '第三道', '第四道'], ans: 3 }
        ]
    }]
}, {
    id: 'hcp',
    icon: '📋',
    title: '听力保护计划',
    badge: '要素',
    desc: 'HCP 要素与实施',
    cards: [{
        title: '📊 噪声监测',
        content: `
          <ul>
            <li>由专业人员绘制 <strong>噪声地图</strong>，标识高噪区 (&gt;85 dBA)</li>
            <li>噪声监测周期依企业风险评估与当地法规要求执行；<strong>工艺、设备或控制措施变更可能导致暴露增加时应重新监测</strong>（OSHA 未规定统一复测年限）</li>
            <li>工艺布局变更后立即重新评估</li>
            <li>监测结果应 <strong>公示</strong> 并告知所有员工</li>
          </ul>
        `
    }, {
        title: '🩺 听力测试',
        content: `
          <ul>
            <li><strong>基线测试</strong>：上岗前完成（美国 OSHA 要求首次暴露后 6 个月内、使用移动测听车可延至 12 个月；测听前至少 14 小时安静）</li>
            <li><strong>年度监测</strong>：每年一次，班前测试，对比基线</li>
            <li>若高频 (3k/4k/6kHz) 任一频点阈值改变 <strong>≥10 dB</strong>，需复查</li>
            <li>按 <strong>ISO 1999</strong> 进行年龄修正，排除自然衰老</li>
          </ul>
          <div class="highlight-box" style="margin-top:8px;">
            📌 听力测试是评估保护效果 <strong>最直接的客观指标</strong>。
          </div>
        `
    }, {
        title: '🛡️ 护听器管理',
        content: `
          <ul>
            <li>暴露 ≥85 dBA 的岗位 <strong>必须佩戴</strong></li>
            <li>暴露 ≥80 dBA 的岗位 <strong>提供并鼓励佩戴</strong></li>
            <li>提供多种类型（泡棉、预成型、耳罩），<strong>至少三种不同形式或规格</strong></li>
            <li>定期检查佩戴情况，即时纠正</li>
            <li>建立护听器 <strong>发放和更换记录</strong></li>
            <li>选完型号后，记得做 <strong>适合性检验</strong>，确认耳塞真的戴好了——这是确保保护效果的关键步骤。</li>
          </ul>
        `
    }, {
        title: '📚 培训与记录',
        content: `
          <ul>
            <li>新员工入职必训（正确佩戴方法）</li>
            <li>每年复训一次</li>
            <li>噪声检测记录、测听记录、护听器发放记录 <strong>按档案要求保存</strong>（中国按职业卫生档案管理规定；OSHA 测听记录需保存至雇佣期结束，实操常延至离职后 30 年）</li>
            <li>培训内容应包括：噪声危害、护听器使用、听力测试流程等</li>
          </ul>
          <div class="highlight-box success" style="margin-top:8px;">
            ✅ 完整的记录是 <strong>合规的基础</strong>，也是持续改进的依据。
          </div>
        `
    }, {
        title: '📝 自测 · 听力保护计划',
        type: 'quiz',
        content: '',
        questions: [
            { q: '按 OSHA 要求，基线测听应在首次噪声暴露后多久内完成？', opts: ['7 天', '1 个月', '6 个月', '2 年'], ans: 2 },
            { q: '按 OSHA 要求，测听前需保证多长时间的无噪声暴露？', opts: ['2 小时', '4 小时', '8 小时', '至少 14 小时'], ans: 3 },
            { q: 'OSHA 要求测听记录至少保存至？', opts: ['雇佣期结束', '离职后 1 年', '离职后 5 年', '无需保存'], ans: 0 }
        ]
    }]
}, {
    id: 'calc',
    icon: '🧮',
    title: '护耳器计算',
    badge: '交互',
    desc: 'NRR/SNR · 双重防护',
    cards: [{
        title: '🧮 护耳器降噪估算：各国方法对比',
        content: `
          <div class="highlight-box danger calc-note" style="background:#fef2f2;border-color:#ef4444;margin-bottom:16px;padding:16px 16px 16px 42px;">
            <strong>本计算器展示各国简化估算方法的差异，仅供教学理解。</strong><br>
            正式选型，请依据 GB 23466‑2025 附录 B 的 SNR 需求值法、倍频带法或 HML 法，并实测现场 C 计权声压级或倍频带数据。
          </div>
          <p style="font-weight:500;color:var(--text-secondary);margin-bottom:12px;">输入护听器标称值，对比不同国家/组织的估算差异。</p>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
            ※ 双重防护的 +5 dB 依据 GB 23466‑2025 第 6.3.3.2 条 b)：耳罩与耳塞组合的预计总衰减值，按两者中较高的声衰减值增加 5 dB 估算；此处各国方法统一套用该规则便于对比演示。
          </p>
          <div class="calc-grid">
            <div class="calc-field">
              <label>现场噪声 dB(A)</label>
              <input type="number" id="envNoise" value="88" min="50" max="140" step="1">
            </div>
            <div class="calc-field">
              <label>NRR（美国标称）</label>
              <input type="number" id="nrVal" value="33" min="0" max="40">
            </div>
            <div class="calc-field">
              <label>SNR（欧盟标称）</label>
              <input type="number" id="snrVal" value="31" min="0" max="40">
            </div>
            <div class="calc-field">
              <label>双重防护（GB 法：较高值 +5 dB）</label>
              <select id="doubleVal">
                <option value="0">否</option>
                <option value="1">是（+5 dB）</option>
              </select>
            </div>
          </div>
          <div class="calc-result-box" id="calcResultBox">
            <div class="grid-2col">
              <div><strong>🇺🇸 OSHA（A 计权）</strong> 降噪 = <span class="val" id="oshaA">13.0</span> dB</div>
              <div>耳内声级 ≈ <span class="val" id="oshaA_ear">75.0</span> dB(A)</div>
              <div><strong>🇺🇸 OSHA（C 计权）</strong> 降噪 = <span class="val" id="oshaC">16.5</span> dB</div>
              <div>耳内声级 ≈ <span class="val" id="oshaC_ear">71.5</span> dB(A)</div>
              <div><strong>🇺🇸 NIOSH 耳塞</strong> 降噪 = <span class="val" id="niosh">16.5</span> dB</div>
              <div>耳内声级 ≈ <span class="val" id="niosh_ear">71.5</span> dB(A)</div>
              <div><strong>🇪🇺 EU（SNR−4）</strong> 降噪 = <span class="val" id="euSnr">27.0</span> dB</div>
              <div>耳内声级 ≈ <span class="val" id="euSnr_ear">61.0</span> dB(A)</div>
            </div>
            <div style="padding-bottom:10px;border-bottom:1px solid var(--border);">
              <strong>🇨🇳 GB 需求值演示</strong>（假设 L<sub>p,C</sub> ≈ L<sub>p,A</sub> + 2 dB，目标 L'<sub>p,AX</sub> = 75 dB）<br>
              SNRₓ = (现场噪声 + 2) − 75 = <span class="val" id="gbDemand">15.0</span> dB
              <span style="font-size:0.75rem;color:var(--text-muted);"> — 筛选 SNR₈₄ 在需求值 ±5 dB 范围内的产品</span>
            </div>
            <div style="margin-top:10px;">
              <div style="font-weight:600;">📊 综合建议（基于 GB 23466‑2025 保护水平分级）</div>
              <div style="margin-top:4px;">采用最保守估算（OSHA A / NIOSH / EU 中最小衰减值）：
                佩戴后耳内声级 ≈ <span class="val" id="conservativeEar">75.0</span> dB(A)
                <span class="status-tag status-ok" id="statusTag">🟢 好 (75~80)</span>
              </div>
            </div>
          </div>
          <div class="highlight-box" style="margin-top:12px;">
            📌 优选目标：佩戴后耳内实际声级应落在 <strong>70–80 dB(A)</strong>。依据 GB 23466‑2025 表 2：≥85 为保护不足，80~85 可接受，70~75 可接受，＜70 为过度保护（影响沟通）。
          </div>
        `
    }, {
        title: '📋 各国速查卡',
        content: `
          <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:12px;">
            💡 实际选型时，一个产品只对应 NRR 或 SNR 之一，此处并列展示不同标称体系，方便跨国产品对比。
          </p>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇨🇳 按照GB标准（GB 23466-2025）</h4>
          <ul>
            <li>核心目标：佩戴后耳内声级 <strong>70–80 dB(A)</strong></li>
            <li>方法：SNR 需求值法 / 倍频带法 / HML 法</li>
            <li>双重防护：较高值 + 5 dB</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 如果你只有 NRR（OSHA 快速估算）</h4>
          <ul>
            <li>A 计权环境：有效降噪 ≈ <strong>(NRR − 7) / 2</strong></li>
            <li>C 计权环境：有效降噪 ≈ <strong>NRR / 2</strong>（C 计权无需 −7 转换修正）</li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇺🇸 NIOSH 更保守的降额</h4>
          <ul>
            <li>可成型（泡沫）耳塞：NRR 减 <strong>50%</strong></li>
            <li>其他耳塞：NRR 减 <strong>70%</strong></li>
            <li>耳罩：NRR 减 <strong>25%</strong></li>
          </ul>
          <h4 style="font-size:0.95rem;font-weight:600;margin:12px 0 8px;">🇪🇺 如果你只有 SNR（EU 快速估算）</h4>
          <ul>
            <li>有效降噪 ≈ <strong>SNR − 4 dB</strong>（84% 保护率）</li>
          </ul>
          <div class="highlight-box warn" style="margin-top:12px;">
           保护不足：≥85 dB(A) 仍有听力损伤风险<br>
           可接受：80~85 dB(A)、70~75 dB(A)<br>
           过度保护：＜70 dB(A) 影响沟通与警报信号识别<br>
            💡 实际效果受佩戴方式、密合度影响，建议做 <strong>适合性检验</strong> 验证。
          </div>
        `
    }, {
        title: '📝 自测 · 护耳器计算',
        type: 'quiz',
        content: '',
        questions: [
            { q: '一批进口耳塞标称 NRR = 33。按美国 OSHA 的 A 计权简化法，有效降噪约为多少？按照 GB 标准正式选型时，你应该怎么做？',
              opts: ['26 dB，直接按此值采购', '13 dB，应使用 GB 的 SNR 需求值法或倍频带法正式选型', '33 dB，直接使用标称值', '16.5 dB，按 NIOSH 降额法'],
              ans: 1 },
            { q: '双重防护时，在较高降噪值基础上额外增加多少 dB？', opts: ['3 dB', '5 dB', '7 dB', '10 dB'], ans: 1 },
            { q: '佩戴后耳内声级最佳控制范围是？', opts: ['60–70 dB', '70–80 dB', '80–90 dB', '85–95 dB'], ans: 1 }
        ]
    }]
}, {
    id: 'standards',
    icon: '📜',
    title: '标准与法规',
    badge: '全球对比',
    desc: 'GB · OSHA · NIOSH · EU',
    cards: [{
        title: '🌍 主要标准对比一览表',
        content: `
          <div class="table-wrap">
            <table>
              <thead><tr>
                <th>指标</th>
                <th><span class="tag tag-gb">GB 中国</span></th>
                <th><span class="tag tag-osha">OSHA 美国</span></th>
                <th><span class="tag tag-niosh">NIOSH 美国</span></th>
                <th><span class="tag tag-eu">EU 欧盟</span></th>
              </tr></thead>
              <tbody>
                <tr><td><strong>8h 限值</strong></td><td>85 dB(A)</td><td>90 dB(A) (PEL)</td><td>85 dB(A) (REL)</td><td>87 dB(A) (极限)</td></tr>
                <tr><td><strong>行动水平</strong></td><td>80 dB(A)</td><td>85 dB(A) (AL)</td><td>85 dB(A)</td><td>80 / 85 dB(A)</td></tr>
                <tr><td><strong>交换率</strong></td><td>3 dB</td><td>5 dB</td><td>3 dB</td><td>3 dB</td></tr>
                <tr><td><strong>峰值限值</strong></td><td>140 dB(C)</td><td>140 dB</td><td>140 dB(C)</td><td>137 dB(C)</td></tr>
                <tr><td><strong>护听器算法</strong></td><td>GB 附录 B 方法<br>（SNR需求/倍频带/HML）</td><td>NRR 降额法<br>(NRR−7)/2 或 NRR/2</td><td>频谱法或 NRR 降额<br>（耳罩−25%/耳塞−50%）</td><td>SNR −4 或 −5<br>HML 法</td></tr>
                <tr><td><strong>健康监护</strong></td><td>≥85 dB 每年</td><td>≥85 dB 每年</td><td>推荐每年</td><td>依成员国</td></tr>
              </tbody>
            </table>
          </div>
          <div class="highlight-box" style="margin-top:12px;">
            📌 表中“护听器算法”为中国 GB 标准明确规定的正式方法，非简化估算。
          </div>
        `
    }, {
        title: '📌 GB 23466‑2025 主要技术变化',
        content: `
          <div style="background:#dbeafe;border-radius:var(--radius-sm);padding:16px 20px;border:1px solid #bfdbfe;">
            <p style="font-weight:600;font-size:1rem;color:#1e40af;">已于2026年9月1日实施（强制性）</p>
            <p style="margin-top:6px;font-size:0.9rem;">与旧版 GB/T 23466‑2009 相比，主要变化包括：</p>
            <ul style="margin-top:8px;list-style-type:disc;padding-left:20px;">
              <li>更改了“耳罩”“耳塞”“保护率”等术语定义</li>
              <li>增加了“8h等效声级”和“每周40h等效声级”</li>
              <li>增加了听力防护装备按功能的分类（基础/带电声通信）</li>
              <li>明确选型应基于实际噪声频谱，避免过度保护</li>
              <li>新增“使用培训、注意事项和反馈”章节（第7章）</li>
              <li>新增“保养和维护”章节（第8章）</li>
              <li>强制要求提供至少3种护听器并开展适合性检验</li>
            </ul>
          </div>
          <div class="highlight-box warn" style="margin-top:12px;">
           新标准已于2026年9月1日正式实施，企业应 <strong>对照新要求核查</strong>，确保合规。
          </div>
        `
    }, {
        title: '📝 自测 · 标准与法规',
        type: 'quiz',
        content: '',
        questions: [
            { q: '中国 GB 标准的 8 小时限值是多少？', opts: ['80 dB(A)', '85 dB(A)', '87 dB(A)', '90 dB(A)'], ans: 1 },
            { q: 'GB 23466-2025 要求企业至少提供几种护听器供选择？', opts: ['1 种', '2 种', '3 种', '4 种'], ans: 2 },
            { q: 'OSHA 采用的交换率是？', opts: ['3 dB', '4 dB', '5 dB', '6 dB'], ans: 2 }
        ]
    }]
}];

// 全局暴露
window.MODULES_DATA = MODULES_DATA;