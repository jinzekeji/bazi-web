/* ===== 八字天机 · 页面逻辑 ===== */

/* ---------- 八字测算 ---------- */
function calcBazi() {
  var y = val('baziYear'), m = val('baziMonth'), d = val('baziDay');
  var h = val('baziHour'), g = $('baziGender').value;
  if (!y || !m || !d) { toast('请选择完整日期'); return; }

  var r = calculateBaZi({ year: y, month: m, day: d, hour: h, gender: g });
  window._lastBazi = r;

  $('baziResult').style.display = 'block';
  $('baziResult').scrollIntoView({ behavior: 'smooth' });

  // 四柱
  var pillars = [
    ['年柱', r.bazi.year.gan + r.bazi.year.zhi, r.naYin.year],
    ['月柱', r.bazi.month.gan + r.bazi.month.zhi, r.naYin.month],
    ['日柱', r.bazi.day.gan + r.bazi.day.zhi, r.naYin.day],
    ['时柱', r.bazi.hour.gan + r.bazi.hour.zhi, r.naYin.hour]
  ];
  $('baziGrid').innerHTML = pillars.map(function(p) {
    return '<div class="bazi-pillar"><span class="pillar-label">' + p[0] + '</span>' +
      '<span class="pillar-text">' + p[1] + '</span>' +
      '<span class="pillar-extra">' + p[2] + '</span></div>';
  }).join('');

  // 基本信息
  $('baziInfo').innerHTML =
    '<div class="info-row"><span class="info-label">生肖</span><span class="info-value">' + r.shengXiao + '</span></div>' +
    '<div class="info-row"><span class="info-label">性别</span><span class="info-value">' + (g === 'male' ? '男' : '女') + '</span></div>' +
    '<div class="info-row"><span class="info-label">日主</span><span class="info-value">' + r.riZhu + '（' + r.riZhuStrength + '）</span></div>';

  // 五行柱状图
  var wxMap = {金:'jin',木:'mu',水:'shui',火:'huo',土:'tu'};
  var maxVal = Math.max.apply(null, Object.keys(r.wuXing).map(function(k) { return r.wuXing[k]; }).concat([1]));
  $('wuxingBar').innerHTML = Object.keys(r.wuXing).map(function(n) {
    var c = r.wuXing[n];
    var pct = (c / maxVal) * 100;
    return '<div class="wx-item"><span class="wx-name">' + n + '</span><span class="wx-count">' + c + '</span>' +
      '<div class="wx-bar-bg"><div class="wx-bar-fill ' + wxMap[n] + '" style="height:' + pct + '%"></div></div></div>';
  }).join('');

  // 重置AI
  $('aiContent').textContent = '点击按钮获取 DeepSeek AI 命理解读';
  $('aiBtn').disabled = false;
  $('aiBtn').innerHTML = '获取AI解读';
  window._aiLoading = false;
  toast('排盘完成');
}

/* ---------- AI解盘 ---------- */
function getAI() {
  if (!window._lastBazi || window._aiLoading) return;
  var r = window._lastBazi;

  var prompt = '请为以下八字详细分析：\n\n' +
    '年柱：' + r.bazi.year.gan + r.bazi.year.zhi + '（' + r.naYin.year + '）\n' +
    '月柱：' + r.bazi.month.gan + r.bazi.month.zhi + '（' + r.naYin.month + '）\n' +
    '日柱：' + r.bazi.day.gan + r.bazi.day.zhi + '（' + r.naYin.day + '）\n' +
    '时柱：' + r.bazi.hour.gan + r.bazi.hour.zhi + '（' + r.naYin.hour + '）\n' +
    '性别：' + (r.gender === 'male' ? '男' : '女') + '\n' +
    '日主：' + r.riZhu + '（' + r.riZhuStrength + '）\n' +
    '五行：金' + r.wuXing.金 + ' 木' + r.wuXing.木 + ' 水' + r.wuXing.水 + ' 火' + r.wuXing.火 + ' 土' + r.wuXing.土 + '\n\n' +
    '请从6个维度详细分析：\n' +
    '1.【格局】整体命格\n2.【五行喜忌】日主旺衰、用神忌神\n3.【事业财运】适合行业、财运走势\n4.【感情婚姻】\n5.【健康】\n6.【大运提示】';

  window._aiLoading = true;
  var btn = $('aiBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>解读中...';
  $('aiContent').textContent = '正在用DeepSeek AI解读...（约15秒）';

  callDeepSeek('你精通子平八字，分析极其详尽专业，让用户感觉物超所值。', prompt)
    .then(function(text) { $('aiContent').textContent = text; })
    .catch(function(e) {
      if (e === 'no_key') {
        toast('请先输入API Key');
        $('aiContent').textContent = '未配置API Key，请刷新页面后输入';
      } else {
        $('aiContent').textContent = 'AI解读失败，请重试。错误：' + e.message;
      }
    })
    .finally(function() {
      window._aiLoading = false;
      btn.disabled = false;
      btn.innerHTML = '获取AI解读';
    });
}

/* ---------- 智能起名 ---------- */
function genNames() {
  var surname = $('nameSurname').value.trim();
  var gender = $('nameGender').value;
  var isBoy = gender === 'male';
  if (!surname) { toast('请输入姓氏'); return; }

  var y, m, d, hour = $('nameHour').value ? parseInt($('nameHour').value) : 12;

  if (window._nameCal === 'lunar') {
    y = val('nameLunarYear'); m = val('nameLunarMonth'); d = val('nameLunarDay');
    if (!y || !m || !d) { toast('请选择农历日期'); return; }
    var s = lunarToSolar(y, m, d); y = s.year; m = s.month; d = s.day;
  } else {
    var dt = $('nameDate').value;
    if (!dt) { toast('请选择日期'); return; }
    var parts = dt.split('-');
    y = parseInt(parts[0]); m = parseInt(parts[1]); d = parseInt(parts[2]);
  }

  var r = calculateBaZi({ year: y, month: m, day: d, hour: hour, gender: gender });

  // 找缺的五行
  var missing = [], weak = [];
  Object.keys(r.wuXing).forEach(function(wx) {
    if (r.wuXing[wx] === 0) missing.push(wx);
    else if (r.wuXing[wx] === 1) weak.push(wx);
  });
  var need = missing.length > 0 ? missing : (weak.length > 0 ? weak : [r.riZhu]);
  var lib = isBoy ? BOY_CHARS : GIRL_CHARS;

  // 生成5个名字
  var names = [], used = {};
  for (var attempt = 0; attempt < 60 && names.length < 5; attempt++) {
    var shuffled = need.slice().sort(function(){ return Math.random() - 0.5; });
    var wx1 = shuffled[0], wx2 = shuffled.length > 1 ? shuffled[1] : shuffled[0];
    var pool1 = (lib[wx1] || []).concat(UNISEX[wx1] || []).sort(function(){ return Math.random() - 0.5; });
    var pool2 = (lib[wx2] || []).concat(UNISEX[wx2] || []).sort(function(){ return Math.random() - 0.5; });
    if (!pool1.length) pool1 = [].concat.apply([], Object.values(lib));
    if (!pool2.length) pool2 = [].concat.apply([], Object.values(lib));
    var c1 = pool1[Math.floor(Math.random() * pool1.length)];
    var c2 = pool2[Math.floor(Math.random() * pool2.length)];
    if (!c1 || !c2) continue;
    var key = c1 + '-' + c2;
    if (used[key]) continue;
    used[key] = true;
    names.push({
      name: surname + c1 + c2,
      wx1: wx1, wx2: wx2,
      meaning: getMeaning(c1) + '，' + getMeaning(c2),
      score: Math.floor(85 + Math.random() * 13)
    });
  }

  var dv = $('nameResult');
  dv.style.display = 'block';
  dv.innerHTML =
    '<div class="card"><div class="card-title">推荐名字</div>' +
    '<div class="info-row"><span class="info-label">姓氏</span><span class="info-value">' + surname + '</span></div>' +
    '<div class="info-row"><span class="info-label">性别</span><span class="info-value">' + (isBoy ? '男' : '女') + '</span></div>' +
    '<div class="info-row"><span class="info-label">日主</span><span class="info-value">' + r.riZhu + '（' + r.riZhuStrength + '）</span></div>' +
    '<div class="info-row"><span class="info-label">五行</span><span class="info-value">金' + r.wuXing.金 + ' 木' + r.wuXing.木 + ' 水' + r.wuXing.水 + ' 火' + r.wuXing.火 + ' 土' + r.wuXing.土 + '</span></div>' +
    '<div class="info-row"><span class="info-label">建议</span><span class="info-value" style="color:#DAA520">补' + need.join('、') + '</span></div></div>' +
    '<div class="card">' +
    names.map(function(n) {
      return '<div class="name-card"><div class="name">' + n.name + '</div>' +
        '<div class="meta">五行：' + n.wx1 + '+' + n.wx2 + ' | 评分：<span class="score">' + n.score + '分</span></div>' +
        '<div class="meaning">' + n.meaning + '</div></div>';
    }).join('') +
    '</div>' +
    '<div class="card"><div class="card-title">AI 八字命名分析</div><div class="ai-content" id="nameAiContent">正在生成AI分析...</div></div>';

  dv.scrollIntoView({ behavior: 'smooth' });
  toast('起名完成');

  // 异步获取AI命名分析
  var aiPrompt = '请为以下八字做命名分析：\n\n' +
    '年柱：' + r.bazi.year.gan + r.bazi.year.zhi + '\n月柱：' + r.bazi.month.gan + r.bazi.month.zhi + '\n' +
    '日柱：' + r.bazi.day.gan + r.bazi.day.zhi + '\n时柱：' + r.bazi.hour.gan + r.bazi.hour.zhi + '\n' +
    '性别：' + (isBoy ? '男' : '女') + '\n日主：' + r.riZhu + '\n' +
    '五行：金' + r.wuXing.金 + ' 木' + r.wuXing.木 + ' 水' + r.wuXing.水 + ' 火' + r.wuXing.火 + ' 土' + r.wuXing.土 + '\n' +
    '姓氏：' + surname + '\n\n请分析：\n1.【八字格局】命格特点\n2.【喜用神】最适合的五行为方向\n3.【命名建议】如何根据八字选名\n4.【注意事项】';

  callDeepSeek('你精通八字姓名学，按以下维度分析。', aiPrompt)
    .then(function(t) {
      var el = $('nameAiContent');
      if (el) el.textContent = t;
    })
    .catch(function() {});
}

/* ---------- 今日运势 ---------- */
function showDaily() {
  var y = val('dailyYear'), m = val('dailyMonth'), d = val('dailyDay');
  var g = $('dailyGender').value;
  var r = calculateBaZi({ year: y, month: m, day: d, hour: 12, gender: g });
  var sx = r.shengXiao;

  var fortuneData = {
   鼠:{g:'今日思维活跃，适合处理复杂问题。财运平稳。',c:'工作上易得贵人相助。',l:'桃花运中等。',h:'注意饮食卫生。'},
   牛:{g:'稳扎稳打，按计划行事。财运渐入佳境。',c:'努力付出会得到认可。',l:'感情稳定。',h:'精力充沛。'},
   虎:{g:'充满活力，适合开拓新局面。财运上扬。',c:'领导力突出，团队认可。',l:'魅力四射。',h:'注意劳逸结合。'},
   兔:{g:'宜静不宜动，适合反省总结。财运平顺。',c:'耐心沟通化解问题。',l:'感情温馨。',h:'注意调节情绪。'},
   龙:{g:'气势如虹，适合大胆推进。财运亨通。',c:'事业运强劲，敢于担当。',l:'桃花旺盛。',h:'身体良好。'},
   蛇:{g:'思维缜密，适合分析规划。财运稳定。',c:'细节决定成败。',l:'感情细腻。',h:'注意颈椎。'},
   马:{g:'行动力强，想到就去做。财运上升。',c:'工作效率高。',l:'热情洋溢。',h:'避免过度劳累。'},
   羊:{g:'温和顺遂，适合合作共赢。',c:'团队合作愉快。',l:'感情和睦。',h:'注意肠胃。'},
   猴:{g:'灵活应变，机遇与挑战并存。',c:'创意十足。',l:'幽默风趣。',h:'注意消化。'},
   鸡:{g:'精力集中，做事效率高。财运畅通。',c:'表现欲强。',l:'感情稳定。',h:'注意咽喉。'},
   狗:{g:'忠诚可靠，朋友信任度高。',c:'踏实工作受赏识。',l:'感情真诚。',h:'适当运动。'},
   猪:{g:'福星高照，诸事顺利。财运旺盛。',c:'贵人运佳。',l:'人缘好。',h:'控制饮食。'}
  };
  var d2 = fortuneData[sx] || fortuneData['龙'];
  var today = new Date();
  var dateStr = today.getFullYear() + '年' + (today.getMonth() + 1) + '月' + today.getDate() + '日';

  var dv = $('dailyResult');
  dv.style.display = 'block';
  dv.innerHTML =
    '<div class="card"><div class="card-title">' + dateStr + ' 运势</div>' +
    '<div style="text-align:center;padding:10px 0"><span style="font-size:48px">' + SHENG_XIAO[((y - 4) % 12 + 12) % 12] + '</span>' +
    '<div style="font-size:22px;font-weight:bold;color:var(--primary);margin-top:4px">' + sx + '年出生</div></div></div>' +
    '<div class="card"><div class="card-title">总评</div>' +
    '<p style="font-size:14px;color:#333;line-height:1.8">' + d2.g + '</p></div>' +
    '<div class="card"><div class="card-title">分项运势</div>' +
    '<div class="fortune-card"><div style="font-weight:bold;color:var(--primary)">💼 事业</div><p>' + d2.c + '</p></div>' +
    '<div class="fortune-card"><div style="font-weight:bold;color:var(--primary)">❤️ 感情</div><p>' + d2.l + '</p></div>' +
    '<div class="fortune-card"><div style="font-weight:bold;color:var(--primary)">🏃 健康</div><p>' + d2.h + '</p></div></div>';
  dv.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- 姻缘配对 ---------- */
function calcPair() {
  var aY = val('pairAYear'), aM = val('pairAMonth'), aD = val('pairADay');
  var aG = $('pairAGender').value;
  var bY = val('pairBYear'), bM = val('pairBMonth'), bD = val('pairBDay');
  var bG = $('pairBGender').value;

  if (!aY || !aM || !aD || !bY || !bM || !bD) { toast('请选择完整日期'); return; }

  var rA = calculateBaZi({ year: aY, month: aM, day: aD, hour: 12, gender: aG });
  var rB = calculateBaZi({ year: bY, month: bM, day: bD, hour: 12, gender: bG });

  var score = 60;
  var details = [];

  // 生肖匹配
  var shengMatch = {
   鼠:{牛:8,龙:7,猴:7,马:-5,羊:-3,兔:5,鸡:5,狗:-2,蛇:3,猪:4,虎:2},
   牛:{鼠:8,蛇:7,鸡:7,羊:-5,马:-3,兔:3,狗:2,龙:5,虎:-2,猪:4,猴:5},
   虎:{猪:7,马:6,狗:6,猴:-5,蛇:-4,兔:3,牛:2,鸡:-2,鼠:3,羊:4,龙:3},
   兔:{狗:7,猪:6,羊:6,鸡:-5,龙:-4,牛:3,蛇:2,鼠:-2,虎:3,马:4,猴:3},
   龙:{鸡:8,鼠:7,猴:7,狗:-5,兔:-4,虎:3,蛇:2,牛:-2,马:3,羊:4,猪:2},
   蛇:{猴:8,鸡:7,牛:7,猪:-5,虎:-4,兔:2,羊:2,马:-2,龙:3,狗:4,鼠:2},
   马:{羊:7,虎:6,狗:6,鼠:-5,牛:-4,兔:3,蛇:3,鸡:-2,猴:3,龙:4,猪:2},
   羊:{马:7,猪:6,兔:6,牛:-5,鼠:-4,狗:2,蛇:3,虎:-2,龙:3,猴:4,鸡:1},
   猴:{蛇:8,鼠:7,龙:7,虎:-5,猪:-4,狗:2,马:3,牛:-2,兔:3,羊:4,鸡:2},
   鸡:{龙:8,蛇:7,牛:7,兔:-5,狗:-4,鼠:3,马:3,虎:-2,猪:3,猴:4,羊:2},
   狗:{兔:7,虎:6,马:6,鸡:-5,龙:-4,鼠:2,蛇:2,牛:-2,猴:3,羊:3,猪:3},
   猪:{虎:7,羊:6,兔:6,猴:-5,蛇:-4,牛:2,鸡:2,鼠:-2,龙:3,马:3,狗:2}
  };
  var m = (shengMatch[rA.shengXiao] || {})[rB.shengXiao];
  if (m !== undefined) { score += m * 1.5; details.push(m > 5 ? '生肖相合' : (m > 0 ? '生肖相合' : '生肖有冲')); }

  // 五行互补
  var sortedA = Object.keys(rA.wuXing).sort(function(a,b){return rA.wuXing[a]-rA.wuXing[b];});
  var sortedB = Object.keys(rB.wuXing).sort(function(a,b){return rB.wuXing[a]-rB.wuXing[b];});
  if (sortedA[0] && sortedB[sortedB.length-1]) {
    if (WU_XING_DICT[TIAN_GAN[TIAN_GAN.indexOf(rA.riZhu) ^ 1]] === WU_XING_DICT[TIAN_GAN[TIAN_GAN.indexOf(rB.riZhu) ^ 1]]) {
      score += 15; details.push('五行互补');
    } else { score += 8; details.push('五行协调'); }
  }

  // 日主关系
  if (rA.riZhu === rB.riZhu) { score -= 5; details.push('日主相同，略有冲'); }

  score = Math.max(20, Math.min(100, Math.round(score)));

  var resultText = '天作之合', color = '#4CAF50';
  if (score < 40) { resultText = '需磨合'; color = '#F44336'; }
  else if (score < 55) { resultText = '一般'; color = '#FF9800'; }
  else if (score < 70) { resultText = '不错'; color = '#DAA520'; }
  else if (score < 85) { resultText = '佳偶'; color = '#4CAF50'; }

  $('pairResult').style.display = 'block';
  $('pairScoreNum').textContent = score;
  $('pairScoreNum').style.color = color;
  $('pairScoreLabel').textContent = resultText;
  $('pairScoreLabel').style.color = color;
  $('pairHeads').innerHTML =
    '<div style="text-align:center"><div style="font-size:14px;font-weight:bold">' + (aG === 'male' ? '👨 男方' : '👩 女方') + '</div>' +
    '<div style="font-size:12px;color:#999">' + aY + '年 · ' + rA.shengXiao + '</div></div>' +
    '<div style="font-size:36px;color:' + color + '">❤</div>' +
    '<div style="text-align:center"><div style="font-size:14px;font-weight:bold">' + (bG === 'male' ? '👨 男方' : '👩 女方') + '</div>' +
    '<div style="font-size:12px;color:#999">' + bY + '年 · ' + rB.shengXiao + '</div></div>';

  $('pairAiCard').style.display = 'block';
  $('pairAiContent').textContent = '正在生成AI合婚分析...';

  // AI合婚
  var aiPrompt = '请为以下两人进行八字合婚分析：\n\n' +
    '方一：\n年柱：' + rA.bazi.year.gan + rA.bazi.year.zhi + '\n月柱：' + rA.bazi.month.gan + rA.bazi.month.zhi + '\n' +
    '日柱：' + rA.bazi.day.gan + rA.bazi.day.zhi + '\n时柱：' + rA.bazi.hour.gan + rA.bazi.hour.zhi + '\n' +
    '性别：' + (aG === 'male' ? '男' : '女') + '\n日主：' + rA.riZhu + '\n' +
    '五行：金' + rA.wuXing.金 + ' 木' + rA.wuXing.木 + ' 水' + rA.wuXing.水 + ' 火' + rA.wuXing.火 + ' 土' + rA.wuXing.土 + '\n\n' +
    '方二：\n年柱：' + rB.bazi.year.gan + rB.bazi.year.zhi + '\n月柱：' + rB.bazi.month.gan + rB.bazi.month.zhi + '\n' +
    '日柱：' + rB.bazi.day.gan + rB.bazi.day.zhi + '\n时柱：' + rB.bazi.hour.gan + rB.bazi.hour.zhi + '\n' +
    '性别：' + (bG === 'male' ? '男' : '女') + '\n日主：' + rB.riZhu + '\n' +
    '五行：金' + rB.wuXing.金 + ' 木' + rB.wuXing.木 + ' 水' + rB.wuXing.水 + ' 火' + rB.wuXing.火 + ' 土' + rB.wuXing.土 + '\n\n' +
    '综合评分：' + score + '分（' + resultText + '）\n\n请分析：' +
    '1.【生肖匹配】2.【五行互补】3.【日主生克】4.【合婚建议】优缺点和建议';

  callDeepSeek('你精通八字合婚，分析要详细专业。', aiPrompt)
    .then(function(t) { $('pairAiContent').textContent = t; })
    .catch(function() { $('pairAiContent').textContent = 'AI分析需先配置API Key（点右上或刷新页面输入）'; });

  $('pairResult').scrollIntoView({ behavior: 'smooth' });
}
