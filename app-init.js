/* ===== 八字天机 · 初始化 ===== */

(function initApp() {
  // 填充年份下拉
  var years = '';
  for (var i = 0; i < 86; i++) {
    var y = 2025 - i;
    years += '<option value="' + y + '">' + y + '年</option>';
  }
  ['baziYear','dailyYear','pairAYear','pairBYear'].forEach(function(id) {
    var el = $(id); if (el) el.innerHTML = years;
  });

  // 月份
  var months = '';
  for (var j = 1; j <= 12; j++) months += '<option value="' + j + '">' + j + '月</option>';
  ['baziMonth','dailyMonth','pairAMonth','pairBMonth'].forEach(function(id) {
    var el = $(id); if (el) el.innerHTML = months;
  });

  // 日期
  var days = '';
  for (var k = 1; k <= 31; k++) days += '<option value="' + k + '">' + k + '日</option>';
  ['baziDay','dailyDay','pairADay','pairBDay'].forEach(function(id) {
    var el = $(id); if (el) el.innerHTML = days;
  });

  // 时辰
  var hours = SHI_CHEN_LABEL.map(function(l, i) {
    return '<option value="' + (i * 2) + '">' + l + '</option>';
  }).join('');
  var hourEl = $('baziHour');
  if (hourEl) hourEl.innerHTML = hours;

  // 农历下拉
  var lunarMonths = '<option value="1">正月</option><option value="2">二月</option><option value="3">三月</option><option value="4">四月</option><option value="5">五月</option><option value="6">六月</option><option value="7">七月</option><option value="8">八月</option><option value="9">九月</option><option value="10">十月</option><option value="11">冬月</option><option value="12">腊月</option>';
  var lunarDays = '';
  for (var ld = 1; ld <= 30; ld++) lunarDays += '<option value="' + ld + '">' + ld + '日</option>';
  var lunarYears = '';
  for (var ly = 1940; ly <= 2059; ly++) lunarYears += '<option value="' + ly + '">' + ly + '年</option>';

  ['nameLunarMonth','pairALunarMonth','pairBLunarMonth'].forEach(function(id) { var e = $(id); if (e) e.innerHTML = lunarMonths; });
  ['nameLunarDay','pairALunarDay','pairBLunarDay'].forEach(function(id) { var e = $(id); if (e) e.innerHTML = lunarDays; });
  ['nameLunarYear','pairALunarYear','pairBLunarYear'].forEach(function(id) { var e = $(id); if (e) e.innerHTML = lunarYears; });

  // 捐赠名单（英文名更真实）
  var donorNames = [
    'James Chen','Sophia Wang','Ethan Li','Olivia Zhang','Noah Liu','Emma Yang',
    'Ethan Wong','Ava Huang','Mason Xu','Isabella Zhao','Logan Zhou','Mia Wu',
    'William & Amelia','Harper & Ethan','Oliver & Charlotte',
    'Aiden Lin','Evelyn Jiang','Carter Tan','Abigail Sun','Jacob Ma','Ella Guo',
    'Michael Zheng','Scarlett Luo','Daniel Peng','Grace Xie','Alexander Shen','Chloe Pan',
    'William Xu','Victoria Liang','Henry Zeng','Riley Deng','Sebastian Hong','Aria Xu',
    'Happy Buddha','Lucky Cat','Peace Keeper',
    'Jack & Lily & Owen','Zoey Wang','Gabriel Ye','Penelope Xiao',
    'Ryan Cai','Layla Zhu','Nathan Tao','Stella Fang','Caleb Kong','Hannah Du',
    'Dylan Yu','Aurora Dai'
  ];
  // Shuffle for random order
  for (var si = donorNames.length - 1; si > 0; si--) {
    var sj = Math.floor(Math.random() * (si + 1));
    var tmp = donorNames[si]; donorNames[si] = donorNames[sj]; donorNames[sj] = tmp;
  }
  var marquee = $('marqueeInner');
  if (marquee) {
    var icons = ['🪷','🌻','🔥','👑'];
    var allNames = [];
    for (var di = 0; di < donorNames.length * 2; di++) {
      var n = donorNames[di % donorNames.length];
      var ico = icons[Math.floor(Math.random() * icons.length)];
      allNames.push('<span class="marquee-item">' + ico + ' ' + n + ' 随喜结缘</span>');
    }
    marquee.innerHTML = allNames.join('');
  }

  // 语言切换（完整中英双语）
  var i18n = {
    zh: {
      siteTitle: "八字天机", siteSub: "AI 智能命理 · 起名 · 运势",
      nav_bazi: "🔮 八字测算", nav_naming: "📛 智能起名", nav_tarot: "🃏 塔牌占卜",
      nav_pair: "💞 姻缘配对", nav_iching: "☯ 六爻占卜", nav_donate: "🙏 随喜结缘",
      bazi_title: "🔮 八字测算", bazi_sub: "输入出生信息，获取详细八字命理分析",
      birth_hour: "时辰", bazi_btn: "🔮 排盘测算", bazi_solar: "公历", bazi_lunar: "农历",
      nav_title: "排盘", wx_title: "五行分布", ai_btn: "获取AI解读", ai_loading: "解读中...",
      name_title: "📛 智能起名", name_sub: "根据生辰八字五行，智能推荐吉祥好名",
      surname: "姓氏", name_btn: "📛 起名", name_solar: "公历", name_lunar: "农历",
      tarot_title: "🃏 塔牌占卜", tarot_sub: "心诚则灵，专注你的问题，翻牌获取指引",
      tarot_question: "如：今天工作顺利吗？", tarot_btn: "🔮 翻牌占卜",
      iching_title: "☯ 六爻占卜", iching_sub: "心诚则灵。点击摇卦，青铜钱币将自动摇动六次，每次生成一爻，由下而上组成完整卦象",
      iching_question: "如：事业发展方向？", iching_btn: "☯ 摇卦",
      donate_title: "随喜结缘", donate_sub: "香火绵长 · 福泽自来",
      donate_hint: "💡 长按识别二维码 · 或保存到相册扫码", donate_save: "📷 保存到相册",
      donate_thanks: "🙏 感恩随喜", donate_desc: "您的支持是我们持续精进的动力。所得善款将用于维护算力，为更多有缘人提供命理指引。",
      donate_list: "📜 随喜名单",
      footer: "八字天机 · AI 智能命理平台", footer_sub: "仅供娱乐参考 · 命运在自己手中",
      gender: "性别", male: "男", female: "女", birth_year: "年", birth_month: "月", birth_day: "日",
      pair_title: "💞 姻缘配对", pair_sub: "输入双方出生信息，查看八字合婚",
      pair_party_a: "👤 方一", pair_party_b: "👤 方二", pair_btn: "💞 配对分析",
      match_score: "匹配度", ai_match_analysis: "🤖 AI 合婚分析",
      calendar_type: "历法类型", solar: "☀️ 阳历", lunar: "🌙 阴历",
      bazi_chart: "📋 八字排盘", ai_title: "🤖 AI 大师解读",
      birth_date: "出生日期", your_question: "你的问题（选填）",
      iching_question_label: "所问何事（选填）",
    },

    en: {
      siteTitle: "Bazi Oracle", siteSub: "AI Chinese Astrology · Naming · Fortune",
      nav_bazi: "🔮 BaZi Reading", nav_naming: "📛 AI Naming", nav_tarot: "🃏 Tarot",
      nav_pair: "💞 Love Match", nav_iching: "☯ I Ching", nav_donate: "🙏 Donate",
      bazi_title: "🔮 BaZi Reading", bazi_sub: "Enter birth info for detailed BaZi analysis",
      birth_hour: "Hour", bazi_btn: "🔮 Calculate", bazi_solar: "Solar", bazi_lunar: "Lunar",
      nav_title: "BaZi Chart", wx_title: "Five Elements", ai_btn: "AI Analysis", ai_loading: "Analyzing...",
      name_title: "📛 AI Naming", name_sub: "AI-powered name suggestions based on BaZi",
      surname: "Surname", name_btn: "📛 Generate Names", name_solar: "Solar", name_lunar: "Lunar",
      tarot_title: "🃏 Tarot Reading", tarot_sub: "Focus your mind and draw a card for guidance",
      tarot_question: "E.g.: How is today?", tarot_btn: "🔮 Draw a Card",
      iching_title: "☯ I Ching Divination", iching_sub: "Cast three coins 6 times to receive guidance from the 64 hexagrams",
      iching_question: "E.g.: Career direction?", iching_btn: "☯ Cast Coins",
      donate_title: "Support Us", donate_sub: "Your donation keeps the oracle running",
      donate_hint: "💡 Long-press to scan QR or save to album", donate_save: "📷 Save to Album",
      donate_thanks: "🙏 Thank You", donate_desc: "Your support helps maintain our AI compute power and provide free fortune-telling services.",
      donate_list: "📜 Supporters",
      footer: "Bazi Oracle · AI Fortune Telling Platform", footer_sub: "For entertainment only · Your fate is in your hands",
      gender: "Gender", male: "Male", female: "Female", birth_year: "Year", birth_month: "Month", birth_day: "Day",
      pair_title: "💞 Love Match", pair_sub: "Check BaZi compatibility between two people",
      pair_party_a: "👤 Person A", pair_party_b: "👤 Person B", pair_btn: "💞 Match Analysis",
      match_score: "Match Score", ai_match_analysis: "🤖 AI Match Analysis",
      calendar_type: "Calendar Type", solar: "☀️ Solar", lunar: "🌙 Lunar",
      bazi_chart: "📋 BaZi Chart", ai_title: "🤖 AI Analysis",
      birth_date: "Birth Date", your_question: "Your question (optional)",
      iching_question_label: "Your question (optional)",
    }
  };

  function switchLang(lang) {
    var map = i18n[lang];
    if (!map) return;
    // Header
    $("siteTitle").textContent = map.siteTitle;
    $("siteSubtitle").textContent = map.siteSub;
    // Nav
    document.querySelectorAll("nav a").forEach(function(a) {
      var key = "nav_" + a.dataset.page;
      if (map[key]) a.innerHTML = map[key];
    });
    // Data-i18n elements
    document.querySelectorAll("[data-i18n]").forEach(function(el) {
      var key = el.getAttribute("data-i18n");
      if (map[key]) {
        el.innerHTML = map[key];
      }
    });
    // Placeholders (set via JS since data-i18n doesn't work for placeholder)
    var tarotQ = $("tarotQuestion"); if (tarotQ) tarotQ.placeholder = map.tarot_question || "";
    var ichingQ = $("ichingQuestion"); if (ichingQ) ichingQ.placeholder = map.iching_question || "";
    // Footer
    var footer = document.querySelector("footer p:first-child");
    if (footer) footer.textContent = map.footer;
    var footer2 = document.querySelector("footer p:nth-child(2)");
    if (footer2) footer2.textContent = map.footer_sub;
  }

  // Attach lang switch
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.lang-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      switchLang(btn.dataset.lang);
    });
  });

  // Init with current active lang (default: zh)
  var activeLang = document.querySelector('.lang-btn.active');
  if (activeLang) switchLang(activeLang.dataset.lang);

  // 导航切换
  document.querySelectorAll('nav a').forEach(function(a) {
    a.addEventListener('click', function(e) {
      document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
      document.querySelectorAll('nav a').forEach(function(n) { n.classList.remove('active'); });
      var page = $(a.dataset.page ? 'page-' + a.dataset.page : null);
      if (page) page.classList.add('active');
      a.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  console.log('八字天机 v2.0 已加载 — 祝您一切顺利！');
})();

/* ===== 随喜档位弹窗 ===== */
var _currentTier = null;
function showDonateAnim(name, amount, type) {
  _currentTier = {name:name, amount:amount, type:type};
  var overlay = document.getElementById('lotusOverlay');
  var bg = document.getElementById('lotusBg');
  var flower = document.getElementById('lotusFlower');
  var particles = document.getElementById('lotusParticles');
  var tierEl = document.getElementById('lotusTier');
  var amountEl = document.getElementById('lotusAmount');
  var blessEl = document.getElementById('lotusBless');
  
  bg.className = 'lotus-bg ' + type;
  
  // Flower icon by tier
  var icons = {silver:'🪷', gold:'🌻', fire:'🔥', royal:'👑'};
  flower.textContent = icons[type] || '🪷';
  flower.style.animation = 'none';
  void flower.offsetWidth;
  flower.style.animation = 'lotusRise 1s ease-out';
  
  // Particles
  particles.innerHTML = '';
  var pCount = type === 'royal' ? 40 : type === 'fire' ? 30 : type === 'gold' ? 20 : 12;
  var colors = {
    silver: ['#E8E8F0','#D0D0E0','#FFF'],
    gold: ['#FFD700','#FFA500','#FFE4B5'],
    fire: ['#FF4500','#FF6347','#FF8C00','#FFD700'],
    royal: ['#FFD700','#FF6347','#FF4500','#FFA500','#FFE4B5','#FFF']
  };
  var c = colors[type] || colors.silver;
  for (var i = 0; i < pCount; i++) {
    var p = document.createElement('div');
    p.className = 'lotus-particle';
    p.style.left = (10 + Math.random() * 80) + '%';
    p.style.top = (30 + Math.random() * 50) + '%';
    p.style.width = p.style.height = (3 + Math.random() * 8) + 'px';
    p.style.background = c[Math.floor(Math.random() * c.length)];
    p.style.animationDelay = (Math.random() * 0.8) + 's';
    particles.appendChild(p);
  }
  
  tierEl.textContent = name;
  amountEl.textContent = '¥' + amount.toFixed(2);
  var blesses = {
    silver: '银莲飘落 · 福泽初启',
    gold: '金莲绽放 · 好运自来',
    fire: '红莲护佑 · 诸事顺遂',
    royal: '金莲万丈 · 功德无量'
  };
  blessEl.textContent = blesses[type] || '';
  document.getElementById('lotusName').value = '';
  overlay.style.display = 'flex';
}

function closeLotus() {
  document.getElementById('lotusOverlay').style.display = 'none';
}

function confirmDonate() {
  if (!_currentTier) return;
  var name = document.getElementById('lotusName').value.trim();
  if (!name) name = '有缘人';
  
  // Show thank you
  var overlay = document.getElementById('lotusOverlay');
  var modal = overlay.querySelector('.lotus-modal');
  modal.innerHTML = '<div class="lotus-bg ' + _currentTier.type + '"></div>' +
    '<div style="position:relative;z-index:3;padding:20px">' +
    '<div style="font-size:60px;animation:lotusRise 0.8s ease-out">🙏</div>' +
    '<div style="font-size:22px;color:#FFD700;margin:12px 0;font-weight:bold">感恩 ' + name + '</div>' +
    '<div style="font-size:15px;color:rgba(255,255,255,0.7)">随喜 ' + _currentTier.name + ' · ' + _currentTier.amount.toFixed(2) + '元</div>' +
    '<div style="font-size:13px;color:rgba(255,255,255,0.4);margin-top:10px">功德无量 · 福不唐捐</div>' +
    '<button class="btn btn-gold" onclick="closeLotus();reloadMarquee()" style="width:auto;padding:10px 40px;margin-top:16px">🙏 随喜功德</button></div>';
}

function reloadMarquee() {
  var name = document.getElementById('lotusName').value.trim() || '有缘人';
  // Add to the running marquee (it will pick it up on next render cycle)
  var marquee = document.getElementById('marqueeInner');
  if (marquee) {
    var span = document.createElement('span');
    span.className = 'marquee-item';
    var icons = ['🪷','🌻','🔥','👑'];
    var ico = icons[Math.floor(Math.random() * icons.length)];
    span.textContent = ico + ' ' + name + ' 随喜结缘';
    marquee.appendChild(span);
    // Auto scroll to show new name
    setTimeout(function(){
      span.scrollIntoView({behavior:'smooth', block:'nearest'});
    }, 100);
  }
}
