/* ===== 八字天机 · 核心算法 ===== */
const TIAN_GAN = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const DI_ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const SHI_CHEN_LABEL = ['子时(23-01)','丑时(01-03)','寅时(03-05)','卯时(05-07)','辰时(07-09)','巳时(09-11)','午时(11-13)','未时(13-15)','申时(15-17)','酉时(17-19)','戌时(19-21)','亥时(21-23)'];
const SHENG_XIAO = ['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪'];
const WU_XING_DICT = { '甲乙':'木','丙丁':'火','戊己':'土','庚辛':'金','壬癸':'水','子亥':'水','寅卯':'木','巳午':'火','申酉':'金','辰戌丑未':'土' };

// 纳音
const NA_YIN = {};
'甲子海中金,乙丑海中金,丙寅炉中火,丁卯炉中火,戊辰大林木,己巳大林木,庚午路旁土,辛未路旁土,壬申剑锋金,癸酉剑锋金,甲戌山头火,乙亥山头火,丙子涧下水,丁丑涧下水,戊寅城头土,己卯城头土,庚辰白腊金,辛巳白腊金,壬午杨柳木,癸未杨柳木,甲申泉中水,乙酉泉中水,丙戌屋上土,丁亥屋上土,戊子霹雳火,己丑霹雳火,庚寅松柏木,辛卯松柏木,壬辰长流水,癸巳长流水,甲午沙中金,乙未沙中金,丙申山下火,丁酉山下火,戊戌平地木,己亥平地木,庚子壁上土,辛丑壁上土,壬寅金箔金,癸卯金箔金,甲辰覆灯火,乙巳覆灯火,丙午天河水,丁未天河水,戊申大驿土,己酉大驿土,庚戌钗钏金,辛亥钗钏金,壬子桑柘木,癸丑桑柘木,甲寅大溪水,乙卯大溪水,丙辰沙中土,丁巳沙中土,戊午天上火,己未天上火,庚申石榴木,辛酉石榴木,壬戌大海水,癸亥大海水'.split(',').forEach(function(k) {
  NA_YIN[k.slice(0,2)] = k.slice(2);
});

// 计算天干地支
function calcGanZhi(year, month, day, hour) {
  var gy = (year - 4) % 10;
  var zy = (year - 4) % 12;
  var yg = TIAN_GAN[gy >= 0 ? gy : gy + 10];
  var yz = DI_ZHI[zy >= 0 ? zy : zy + 12];

  var gi = (TIAN_GAN.indexOf(yg) % 5) * 2;
  var mg = TIAN_GAN[(gi + month - 1) % 10];
  var mz = DI_ZHI[(month + 1) % 12];

  var ref = new Date(2000, 0, 7);
  var dt = new Date(year, month - 1, day);
  var diff = Math.round((dt - ref) / 86400000);
  var dg = TIAN_GAN[(diff % 10 + 10) % 10];
  var dz = DI_ZHI[(diff % 12 + 12) % 12];

  var sg = (TIAN_GAN.indexOf(dg) % 5) * 2;
  var zi = Math.floor(hour / 2);
  var hg = TIAN_GAN[(sg + zi) % 10];
  var hz = DI_ZHI[zi];

  return {
    year: { gan: yg, zhi: yz },
    month: { gan: mg, zhi: mz },
    day: { gan: dg, zhi: dz },
    hour: { gan: hg, zhi: hz }
  };
}

// 五行统计
function calcWuXing(gz) {
  var c = {金:0, 木:0, 水:0, 火:0, 土:0};
  [gz.year, gz.month, gz.day, gz.hour].forEach(function(p) {
    Object.keys(WU_XING_DICT).forEach(function(k) {
      if (k.indexOf(p.gan) >= 0) c[WU_XING_DICT[k]]++;
      if (k.indexOf(p.zhi) >= 0) c[WU_XING_DICT[k]]++;
    });
  });
  return c;
}

// 日主旺衰
function calcRiZhuStrength(gz) {
  var dg = gz.day.gan;
  var mz = gz.month.zhi;
  var map = {寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水',子:'水',丑:'土'};
  var key = Object.keys(WU_XING_DICT).filter(function(k) { return k.indexOf(dg) >= 0; });
  var dw = key.length ? WU_XING_DICT[key[0]] : null;
  var mw = map[mz];
  if (!dw || !mw) return '中和';
  var s = {木:['火','土'],火:['土','金'],土:['金','水'],金:['水','木'],水:['木','火']};
  if (dw === mw) return '旺';
  if (s[dw] && (s[dw][0] === mw || s[dw][1] === mw)) return '偏旺';
  return '中和';
}

// 排盘
function calculateBaZi(params) {
  var gz = calcGanZhi(params.year, params.month, params.day, params.hour);
  return {
    bazi: gz,
    wuXing: calcWuXing(gz),
    shengXiao: SHENG_XIAO[(params.year - 4) % 12],
    riZhu: gz.day.gan,
    riZhuStrength: calcRiZhuStrength(gz),
    naYin: {
      year: NA_YIN[gz.year.gan + gz.year.zhi] || '',
      month: NA_YIN[gz.month.gan + gz.month.zhi] || '',
      day: NA_YIN[gz.day.gan + gz.day.zhi] || '',
      hour: NA_YIN[gz.hour.gan + gz.hour.zhi] || ''
    },
    gender: params.gender
  };
}
