/* ===== 八字天机 · 工具函数 & 农历 & API ===== */

// --- 工具 ---
function $(id) { return document.getElementById(id); }
function val(id) { return parseInt($(id).value); }

var toastTimer;
function toast(msg) {
  var el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() { el.classList.remove('show'); }, 2500);
}

// --- API Key ---
var DS_KEY = "REMOVED";
function getApiKey() { return DS_KEY; }

function callDeepSeek(sys, user) {
  var key = getApiKey();
  if (!key) return Promise.reject('no_key');
  return fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: sys },
        { role: 'user', content: user }
      ],
      temperature: 0.8,
      max_tokens: 3000
    })
  }).then(function(r) { return r.json(); })
    .then(function(d) {
      if (d.choices && d.choices[0]) return d.choices[0].message.content;
      throw new Error('API response error: ' + (d.error ? d.error.message : 'unknown'));
    });
}

// --- 农历转换 (1900-2100) ---
var LUNAR_INFO = [
  0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,
  0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,
  0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,
  0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,
  0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,
  0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,
  0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,
  0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b6a0,0x195a6,
  0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,
  0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x05ac0,0x0ab60,0x096d5,0x092e0,
  0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,
  0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,
  0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,
  0x05aa0,0x076a3,0x096d0,0x04afb,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,
  0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0,
  0x14b63,0x09370,0x049f8,0x04970,0x064b0,0x168a6,0x0ea50,0x06aa0,0x1a6c4,0x0aae0,
  0x092e0,0x0d2e3,0x0c960,0x0d557,0x0d4a0,0x0da50,0x05d55,0x056a0,0x0a6d0,0x055d4,
  0x052d0,0x0a9b8,0x0a950,0x0b4a0,0x0b6a6,0x0ad50,0x055a0,0x0aba4,0x0a5b0,0x052b0,
  0x0b273,0x06930,0x07337,0x06aa0,0x0ad50,0x14b55,0x04b60,0x0a570,0x054e4,0x0d160,
  0x0e968,0x0d520,0x0daa0,0x16aa6,0x056d0,0x04ae0,0x0a9d4,0x0a4d0,0x0d150,0x0f252,
  0x0d520
];

function lunarToSolar(year, month, day) {
  var base = new Date(1900, 0, 31);
  var target = new Date(year, month - 1, day);
  var offset = Math.round((target - base) / 86400000);

  var i, ly, lm, ld, days = 0, hasLeap, leapMonth;
  for (i = 1900; i < 2100 && offset >= 0; i++) {
    days = 348;
    for (var b = 0x8000; b > 0x8; b >>= 1) days += (LUNAR_INFO[i - 1900] & b) ? 1 : 0;
    var lmVal = LUNAR_INFO[i - 1900] & 0xf;
    days += lmVal ? ((LUNAR_INFO[i - 1900] & 0x10000) ? 30 : 29) : 0;
    offset -= days;
  }
  if (offset < 0) { offset += days; i--; }
  ly = i;
  hasLeap = LUNAR_INFO[ly - 1900] & 0xf;
  leapMonth = hasLeap;
  for (i = 1; i <= 12 && offset >= 0; i++) {
    if (hasLeap > 0 && i === leapMonth + 1) {
      var leapDays = (LUNAR_INFO[ly - 1900] & 0x10000) ? 30 : 29;
      if (leapDays > 0) {
        if (offset < leapDays) { lm = i - 1; ld = offset + 1; break; }
        offset -= leapDays;
      }
    }
    var nonLeap = (LUNAR_INFO[ly - 1900] & (0x10000 >> i)) ? 30 : 29;
    if (offset < nonLeap) { lm = i; ld = offset + 1; break; }
    offset -= nonLeap;
  }
  return { year: ly, month: lm || 1, day: ld || 1 };
}

// --- 历法切换 ---
window._baziCal = 'solar';
window._nameCal = 'solar';
window._pairCal = { A: 'solar', B: 'solar' };

function showSolar(prefix) {
  $(prefix + 'CalSolar').className = 'btn btn-sm btn-primary';
  $(prefix + 'CalLunar').className = 'btn btn-sm btn-outline';
}
function showLunar(prefix) {
  $(prefix + 'CalSolar').className = 'btn btn-sm btn-outline';
  $(prefix + 'CalLunar').className = 'btn btn-sm btn-primary';
}

function setBaziCal(type) {
  window._baziCal = type;
  type === 'solar' ? showSolar('bazi') : showLunar('bazi');
}

function setNameCal(type) {
  window._nameCal = type;
  if (type === 'solar') {
    showSolar('name');
    $('nameDate').style.display = '';
    $('nameLunarGroup').style.display = 'none';
  } else {
    showLunar('name');
    $('nameDate').style.display = 'none';
    $('nameLunarGroup').style.display = '';
  }
}

function setPairCal(which, type) {
  window._pairCal[which] = type;
  if (type === 'solar') {
    showSolar('pair' + which);
    $('pair' + which + 'LunarGroup').style.display = 'none';
  } else {
    showLunar('pair' + which);
    $('pair' + which + 'LunarGroup').style.display = '';
  }
}

// --- QR 保存 ---
function saveQR() {
  var a = document.createElement('a');
  a.href = 'https://s41.ax1x.com/2026/04/27/pe4iM0P.jpg';
  a.download = 'bazi_donate.jpg';
  a.click();
  toast('已保存到相册');
}
