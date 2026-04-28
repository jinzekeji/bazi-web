/* ===== 塔牌占卜 ===== */
var TAROT_CARDS = [{"name":"命运之轮","img":"🎡","meaning":"宇宙的运转如同轮盘，命运的转折点即将到来。你的生活正在进入新的循环。","advice":"顺应命运的指引，主动把握机遇。"},{"name":"星星","img":"⭐","meaning":"希望和灵感之星在照耀着你。此刻是信心重建的时期。","advice":"保持信念，相信美好即将到来。"},{"name":"月亮","img":"🌙","meaning":"潜意识中的恐惧和幻觉浮出水面。事情可能并非表面那么简单。","advice":"面对恐惧，不要被表象迷惑。"},{"name":"太阳","img":"☀️","meaning":"充满活力、成功和喜悦的牌。一切都在向好发展。","advice":"享受成功，分享快乐。"},{"name":"审判","img":"📯","meaning":"觉醒和重生的时刻。过去的经历让你有了新的觉悟。","advice":"宽恕过去，接受新的开始。"},{"name":"世界","img":"🌍","meaning":"完成和圆满的象征。一个周期即将结束。","advice":"庆祝成就，准备进入下一阶段。"},{"name":"愚者","img":"🥾","meaning":"新的开始，纯粹的冒险精神。充满可能性但也暗藏风险。","advice":"大胆迈出第一步，但留意脚下。"},{"name":"魔术师","img":"🪄","meaning":"拥有实现目标所需的全部资源和技能。","advice":"善用你的才能，一切皆有可能。"},{"name":"女祭司","img":"🧘","meaning":"内在的智慧和神秘的知识。","advice":"静心反思，答案在内心。"},{"name":"皇后","img":"👑","meaning":"丰收、丰饶和自然的恩赐。","advice":"善待自己，享受生活。"},{"name":"皇帝","img":"🤴","meaning":"权威、稳定和领导力。","advice":"建立规则，用理性领导局面。"},{"name":"教皇","img":"⛪","meaning":"传统价值观和精神指引。","advice":"请教有经验的人。"},{"name":"恋人","img":"💑","meaning":"选择、爱情和价值观的考验。","advice":"听从内心，真诚面对感情。"},{"name":"战车","img":"🏆","meaning":"意志力的胜利。克服障碍向前进发。","advice":"坚定方向，勇往直前。"},{"name":"力量","img":"🦁","meaning":"内在的勇气和坚韧不拔的精神。","advice":"温柔而坚定地面对挑战。"},{"name":"隐士","img":"🏮","meaning":"独自寻找真理和智慧。","advice":"给自己独处的时间。"},{"name":"正义","img":"⚖️","meaning":"公平、真相和因果报应。","advice":"诚实面对一切。"},{"name":"倒吊人","img":"🔄","meaning":"换位思考，牺牲和新的视角。","advice":"换个角度看问题。"},{"name":"死神","img":"💀","meaning":"结束与新的开始。蜕变是必经之路。","advice":"接受改变，放下不再需要的。"},{"name":"节制","img":"⚗️","meaning":"平衡、和谐和适度的艺术。","advice":"找到平衡点，不急不躁。"},{"name":"恶魔","img":"😈","meaning":"束缚、上瘾和物质主义的诱惑。","advice":"直面阴影，摆脱不健康依赖。"},{"name":"高塔","img":"🗼","meaning":"突如其来的剧变和崩塌。","advice":"接受改变，重建机会。"},{"name":"宝剑一","img":"⚔️","meaning":"清晰的思维和真理的突破。","advice":"用理智和诚实面对。"},{"name":"宝剑七","img":"🗡️","meaning":"策略、谋略和灵活应对。","advice":"运用智慧，保持警惕。"},{"name":"宝剑十","img":"💔","meaning":"痛苦的结束和低谷，但黎明就在前方。","advice":"最糟糕的已经过去。"},{"name":"圣杯一","img":"🏵️","meaning":"爱的开始和情感的满足。","advice":"敞开心扉接受爱。"},{"name":"圣杯十","img":"👨‍👩‍👧‍👦","meaning":"情感的圆满和家庭的幸福。","advice":"珍惜爱你的人。"},{"name":"钱币一","img":"💰","meaning":"新的财务机会和实际的开始。","advice":"抓住机会，脚踏实地。"},{"name":"钱币十","img":"🏦","meaning":"持久的财富和事业成就。","advice":"享受成果，考虑长远。"},{"name":"权杖一","img":"🔥","meaning":"新的冒险、创造力和灵感的火花。","advice":"抓住灵感立即行动。"},{"name":"权杖十","img":"💪","meaning":"肩负重任但成功在望。","advice":"坚持住，最后冲刺。"},{"name":"女皇","img":"👸","meaning":"美丽、优雅和自然的丰饶。","advice":"创造美，享受美。"}];

function drawTarot() {
  drawTarotWithAI();
}

function drawTarotWithAI() {
  var idx = Math.floor(Math.random() * TAROT_CARDS.length);
  var card = TAROT_CARDS[idx];
  var reversed = Math.random() > 0.75;
  var cardName = (reversed ? "逆位 " : "") + card.name;
  var img = card.img;
  document.getElementById("tarotResult").style.display = "block";
  document.getElementById("tarotCardInner").textContent = img;
  document.getElementById("tarotName").textContent = cardName;
  document.getElementById("tarotMeaning").textContent = reversed ? "逆位含义：能量受阻。" + card.meaning : card.meaning;
  document.getElementById("tarotAdvice").textContent = "💡 指引：" + card.advice;

  // AI deep analysis
  var aiDiv = document.getElementById("tarotAI");
  aiDiv.style.display = "block";
  aiDiv.innerHTML = '<div style="text-align:center;padding:10px;color:#999">🤔 AI 生成深度解读中...</div>';
  var questionText = document.getElementById("tarotQuestion") ? document.getElementById("tarotQuestion").value.trim() : "";
  var sysPrompt = "你是一位精通塔罗牌的占卜大师。请根据用户抽到的塔牌，结合正逆位，给出深度解读。用中文回答，语气温暖而有洞察力，200-300字。先解释牌的核心含义，再针对用户的具体问题给出建议。";
  var userPrompt = "抽到的牌：" + cardName + "。含义：" + (reversed ? "逆位-" : "") + card.meaning + "。用户的问题：" + (questionText || "未提供具体问题，请给出通用指引");
  callDeepSeek(sysPrompt, userPrompt).then(function(txt) {
    aiDiv.innerHTML = '<div class="card"><div class="card-title">🤖 AI 深度解读</div><div style="font-size:14px;color:#333;line-height:1.8;white-space:pre-wrap">' + txt + '</div></div>';
  }).catch(function() {
    aiDiv.innerHTML = "";
  });
  document.getElementById("tarotResult").scrollIntoView({behavior: "smooth"});
}
