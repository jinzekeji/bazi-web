/**
 * 八字计算核心算法
 * 包含天干地支、五行、神煞计算
 */

// 天干
const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
// 地支
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
// 五行
const WU_XING = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水',
  '子': '水', '丑': '土', '寅': '木', '卯': '木',
  '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水'
}
// 阴阳
const YIN_YANG = {
  '甲': '阳', '乙': '阴', '丙': '阳', '丁': '阴', '戊': '阳',
  '己': '阴', '庚': '阳', '辛': '阴', '壬': '阳', '癸': '阴',
  '子': '阳', '丑': '阴', '寅': '阳', '卯': '阴', '辰': '阳',
  '巳': '阴', '午': '阳', '未': '阴', '申': '阳', '酉': '阴',
  '戌': '阳', '亥': '阴'
}
// 生肖
const SHENG_XIAO = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']
// 纳音五行
const NA_YIN = [
  '海中金', '炉中火', '大林木', '路旁土', '剑锋金', '山头火',
  '涧下水', '城头土', '白蜡金', '杨柳木', '泉中水', '屋上土',
  '霹雳火', '松柏木', '长流水', '沙中金', '山下火', '平地木',
  '壁上土', '金箔金', '覆灯火', '天河水', '大驿土', '钗钏金',
  '桑柘木', '大溪水', '沙中土', '天上火', '石榴木', '大海水'
]

/**
 * 计算年柱
 */
function getYearZhu(year) {
  const ganIndex = (year - 4) % 10
  const zhiIndex = (year - 4) % 12
  return {
    gan: TIAN_GAN[ganIndex],
    zhi: DI_ZHI[zhiIndex],
    shengxiao: SHENG_XIAO[zhiIndex]
  }
}

/**
 * 计算月柱（简化版，基于节气）
 */
function getMonthZhu(year, month, day) {
  // 简化计算：以立春为界
  const yearGanIndex = (year - 4) % 10
  const monthZhi = getMonthZhi(month, day)
  const monthGan = getMonthGan(yearGanIndex, monthZhi)
  return {
    gan: monthGan,
    zhi: monthZhi
  }
}

/**
 * 获取月支
 */
function getMonthZhi(month, day) {
  // 简化：按农历月份
  const zhiMap = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1] // 寅月开始
  return DI_ZHI[zhiMap[month - 1]]
}

/**
 * 根据年干和月支计算月干
 */
function getMonthGan(yearGanIndex, monthZhi) {
  const startGan = [2, 14, 4, 16, 6, 8, 0, 10, 12, 4] // 年干对应的起始月干索引
  const zhiIndex = DI_ZHI.indexOf(monthZhi)
  const offset = (zhiIndex - 2 + 12) % 12 // 从寅月开始
  const ganIndex = (startGan[yearGanIndex] + offset) % 10
  return TIAN_GAN[ganIndex]
}

/**
 * 计算日柱（简化公式）
 */
function getDayZhu(year, month, day) {
  // 使用简化公式计算
  const baseDate = new Date(1900, 0, 31) // 1900年1月31日为甲辰日
  const targetDate = new Date(year, month - 1, day)
  const diffDays = Math.floor((targetDate - baseDate) / (1000 * 60 * 60 * 24))
  
  const ganIndex = (diffDays + 0) % 10 // 甲为0
  const zhiIndex = (diffDays + 4) % 12 // 辰为4
  
  return {
    gan: TIAN_GAN[(ganIndex + 10) % 10],
    zhi: DI_ZHI[(zhiIndex + 12) % 12]
  }
}

/**
 * 计算时柱
 */
function getHourZhu(dayGan, hour) {
  const zhiIndex = Math.floor((hour + 1) / 2) % 12
  const hourZhi = DI_ZHI[zhiIndex]
  
  // 根据日干推算时干
  const dayGanIndex = TIAN_GAN.indexOf(dayGan)
  const startGan = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8] // 甲己日起甲子
  const offset = zhiIndex
  const ganIndex = (startGan[dayGanIndex] + offset) % 10
  
  return {
    gan: TIAN_GAN[ganIndex],
    zhi: hourZhi
  }
}

/**
 * 计算五行统计
 */
function getWuXingStats(bazi) {
  const stats = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 }
  const chars = [bazi.year.gan, bazi.year.zhi, bazi.month.gan, bazi.month.zhi,
                 bazi.day.gan, bazi.day.zhi, bazi.hour.gan, bazi.hour.zhi]
  
  chars.forEach(char => {
    const wx = WU_XING[char]
    if (wx) stats[wx]++
  })
  
  return stats
}

/**
 * 判断日主强弱
 */
function getRiZhuStrength(dayGan, wuXingStats) {
  const dayWuXing = WU_XING[dayGan]
  const count = wuXingStats[dayWuXing]
  
  if (count >= 3) return '旺'
  if (count >= 2) return '中和'
  return '弱'
}

/**
 * 计算纳音
 */
function getNaYin(gan, zhi) {
  const ganIndex = TIAN_GAN.indexOf(gan)
  const zhiIndex = DI_ZHI.indexOf(zhi)
  const index = ((ganIndex % 2 === 0 ? ganIndex : ganIndex - 1) * 6 + Math.floor(zhiIndex / 2)) % 30
  return NA_YIN[index]
}

/**
 * 计算十神
 */
function getShiShen(dayGan, targetGan) {
  const dayIndex = TIAN_GAN.indexOf(dayGan)
  const targetIndex = TIAN_GAN.indexOf(targetGan)
  
  const diff = (targetIndex - dayIndex + 10) % 10
  const dayYinYang = YIN_YANG[dayGan]
  const targetYinYang = YIN_YANG[targetGan]
  const sameYinYang = dayYinYang === targetYinYang
  
  const shiShenMap = {
    0: '比肩', 1: '劫财', 2: '食神', 3: '伤官',
    4: '偏财', 5: '正财', 6: '七杀', 7: '正官',
    8: '偏印', 9: '正印'
  }
  
  // 同性为偏，异性为正
  if (sameYinYang) {
    const pianMap = { 1: '比肩', 3: '食神', 5: '偏财', 7: '七杀', 9: '偏印' }
    return pianMap[diff] || shiShenMap[diff]
  } else {
    const zhengMap = { 1: '劫财', 3: '伤官', 5: '正财', 7: '正官', 9: '正印' }
    return zhengMap[diff] || shiShenMap[diff]
  }
}

/**
 * 主计算函数
 */
function calculateBaZi(birthInfo) {
  const { year, month, day, hour, gender } = birthInfo
  
  // 计算四柱
  const yearZhu = getYearZhu(year)
  const monthZhu = getMonthZhu(year, month, day)
  const dayZhu = getDayZhu(year, month, day)
  const hourZhu = getHourZhu(dayZhu.gan, hour)
  
  const bazi = {
    year: yearZhu,
    month: monthZhu,
    day: dayZhu,
    hour: hourZhu
  }
  
  // 五行统计
  const wuXingStats = getWuXingStats(bazi)
  
  // 日主强弱
  const riZhuStrength = getRiZhuStrength(dayZhu.gan, wuXingStats)
  
  // 纳音
  const naYin = {
    year: getNaYin(yearZhu.gan, yearZhu.zhi),
    month: getNaYin(monthZhu.gan, monthZhu.zhi),
    day: getNaYin(dayZhu.gan, dayZhu.zhi),
    hour: getNaYin(hourZhu.gan, hourZhu.zhi)
  }
  
  // 十神
  const shiShen = {
    yearGan: getShiShen(dayZhu.gan, yearZhu.gan),
    yearZhi: '藏干', // 简化
    monthGan: getShiShen(dayZhu.gan, monthZhu.gan),
    hourGan: getShiShen(dayZhu.gan, hourZhu.gan)
  }
  
  return {
    bazi,
    wuXing: wuXingStats,
    riZhu: dayZhu.gan,
    riZhuStrength,
    naYin,
    shiShen,
    shengXiao: yearZhu.shengxiao,
    gender
  }
}

/**
 * 生成AI解读Prompt
 */
function generateAIPrompt(baziData) {
  const { bazi, wuXing, riZhu, riZhuStrength, naYin, shiShen, shengXiao, gender } = baziData
  
  return `你是一位精通八字命理的大师，请为以下八字进行详细解读：

【八字排盘】
年柱：${bazi.year.gan}${bazi.year.zhi} (${naYin.year})
月柱：${bazi.month.gan}${bazi.month.zhi} (${naYin.month})
日柱：${bazi.day.gan}${bazi.day.zhi} (${naYin.day}) ← 日主
时柱：${bazi.hour.gan}${bazi.hour.zhi} (${naYin.hour})

【基本信息】
生肖：${shengXiao}
性别：${gender === 'male' ? '男' : '女'}
日主：${riZhu}（${riZhuStrength}）

【五行统计】
金：${wuXing['金']}个 | 木：${wuXing['木']}个 | 水：${wuXing['水']}个 | 火：${wuXing['火']}个 | 土：${wuXing['土']}个

【十神】
年干：${shiShen.yearGan} | 月干：${shiShen.monthGan} | 时干：${shiShen.hourGan}

请从以下维度进行解读，语言通俗易懂，既有专业性又不失温度：
1. 命格总论（格局高低、人生基调）
2. 性格特点（基于日主和五行）
3. 事业财运（适合行业、财运走势）
4. 婚姻感情（配偶特征、婚姻时机）
5. 健康提醒（五行偏枯需注意）
6. 未来运势（大运流年简要提示）

请用中文回答，分点阐述，总字数控制在800-1200字。`
}

module.exports = {
  calculateBaZi,
  generateAIPrompt,
  TIAN_GAN,
  DI_ZHI,
  WU_XING,
  SHENG_XIAO
}
