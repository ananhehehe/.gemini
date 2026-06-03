/**
 * ==========================================================================
 * 命運之鏡 - 占卜網站核心邏輯與動畫
 * 
 * 【自訂指南】
 * 如果您想修改占卜的主題或結果，只需調整下方 `fortuneDatabase` 陣列中的內容。
 * 每個項目代表一種運勢，包含：
 * - id: 唯一識別碼
 * - name: 運勢名稱與顯示稱號 (支援 emoji)
 * - emoji: 主要代表圖示
 * - summary: 簡短運勢說明
 * - closing: 趣味鼓勵結語
 * - details: 包含工作(work)、學業(academy)、愛情(love)、金錢(money)的詳細解析
 * ==========================================================================
 */

// 1. 占卜結果資料庫
const fortuneDatabase = [
  {
    id: "da-ji",
    name: "🌟 大吉 (Superb Fortune)",
    emoji: "🎉",
    summary: "命運女神今日對你展露最燦爛的微笑，萬事皆宜，心想事成！",
    closing: "今天你就是整個宇宙的焦點，帶著無畏的信心大膽前進吧！",
    details: {
      work: "事業運爆棚！思維如閃電般敏捷，提出的點子極易被採納，適合主導新專案或談判。",
      academy: "學業運極佳！專注力與理解力達到巔峰，難題迎刃而解，複習的考點都會考出來。",
      love: "桃花盛開！單身者有機會在轉角遇到令你心動的人；有伴侶者感情溫馨，默契十足。",
      money: "財神敲門！投資理財有望傳出捷報，隨手買張發票或刮刮樂都有意想不到的小驚喜。"
    }
  },
  {
    id: "ji",
    name: "✨ 吉 (Good Fortune)",
    emoji: "🌙",
    summary: "平穩中帶著驚喜，微風拂面般的順遂之日。",
    closing: "好運藏在日常的微笑裡，保持愉悅的心情，好事自然會發生！",
    details: {
      work: "工作進展順暢，任務皆能按時且高品質完成，與主管和同事的溝通愉快融洽。",
      academy: "讀書效率頗高，適合用來複習舊有知識或整理筆記，基礎將變得更加穩固。",
      love: "感情世界溫馨踏實。簡單的關心與問候就能拉近彼此距離，適合溫暖的日常約會。",
      money: "財務狀況穩定健康。購物時能展現精明眼光，以極佳的性價比買到心儀物品。"
    }
  },
  {
    id: "zhong-ji",
    name: "🍀 中吉 (Moderate Fortune)",
    emoji: "🍀",
    summary: "辛勤付出將迎來實實在在的收穫，是一分耕耘一分收穫的吉日。",
    closing: "命運偏愛腳踏實地的人，你的每一步都在為未來的輝煌鋪路！",
    details: {
      work: "踏實的工作態度得到肯定，先前的努力開始看見成效，有機會迎來新的合作契機。",
      academy: "學習狀態穩定，理解力上升。只要靜下心按部就班複習，就能取得理想進度。",
      love: "人際關係和諧，有伴侶者互相支持、感情穩定；單身者多參與社交會有不錯的相遇。",
      money: "正財運佳，適合規劃中長期的財務目標，避免衝動購物即可守住財庫。"
    }
  },
  {
    id: "xiao-ji",
    name: "🌱 小吉 (Small Fortune)",
    emoji: "🌱",
    summary: "生活中隨處可見溫馨的微小確幸，是適合感受生活美好的一天。",
    closing: "把小小的快樂累積起來，就是大大的幸福，享受今天的悠閒吧！",
    details: {
      work: "今天工作氣氛輕鬆，沒有太大壓力，能順利解決累積的繁雜瑣事，讓心情放假。",
      academy: "課業壓力減輕，適合閱讀課外書籍或培養新興趣，這將激發你不同的靈感。",
      love: "與身邊的人互動自然愉快，或許會收到老朋友突如其來的問候，令人心頭一暖。",
      money: "有些微的偏財運，可能會在口袋找到遺忘的零錢，或是被請客喝杯美味的咖啡。"
    }
  },
  {
    id: "mo-ji",
    name: "🍂 末吉 (Future Fortune)",
    emoji: "🍂",
    summary: "曙光初露，雖然早晨有些許迷霧，但隨時間推移將漸入佳境。",
    closing: "好運常在後頭。拍拍身上的灰塵，美好的事物值得你耐心等待！",
    details: {
      work: "前半天可能面臨一些繁雜的溝通，但只要保持耐心，到了下午事情就會迎刃而解。",
      academy: "剛開始看書時可能有點難以集中，建議從簡單的科目著手，會慢慢找回學習狀態。",
      love: "感情上需要多一點傾聽與體貼，暫時放低身段，誤會冰釋後感情反而更深厚。",
      money: "上午不宜進行大筆支出，晚些時候會出現合適的折扣或省錢機會，守財為上。"
    }
  },
  {
    id: "ping-ji",
    name: "☯️ 平吉 (Balanced Fortune)",
    emoji: "☯️",
    summary: "波瀾不驚，陰陽調和。今天是最適合放慢腳步、調整身心的平靜之日。",
    closing: "沒有消息就是好消息，平淡的幸福才是最真實的奢華。今天就好好寵愛自己吧！",
    details: {
      work: "工作量適作，適合做些整理性的工作，將辦公桌或電腦檔案分類，能提升後續效率。",
      academy: "不宜給自己施加過大壓力，適度放鬆，睡飽、吃好才是提升學習力的長久之計。",
      love: "細水長流的感情狀態，彼此給予溫暖的空間。單身者適合留點時間給自己，享受獨處。",
      money: "收支平衡，沒有太大波動。今天不適合投資冒險，保持儲蓄的良好習慣即可。"
    }
  },
  {
    id: "neko-ji",
    name: "🐱 貓吉 (Neko Fortune)",
    emoji: "🐾",
    summary: "獲得神秘貓神的慵懶祝福！今天你將擁有貓咪般的身手與驚人的直覺。",
    closing: "像貓咪一樣伸個懶腰，今天就用最舒服、最任性的節奏去迎接好運吧！喵～",
    details: {
      work: "靈感如貓咪抓線球般跳躍！雖然看起來有點漫不經心，但總能在關鍵時刻提出妙招。",
      academy: "直覺特別敏銳，遇到不會寫的難題，憑第一直覺猜測往往能拿到分數。",
      love: "散發著貓咪般神秘又傲嬌的魅力，對方會被你獨特的氣質與忽冷忽熱吸引。",
      money: "有著「貓叼金幣」般的奇妙偏財運，可能無意間獲得大額折價券或抽中小獎。"
    }
  },
  {
    id: "tiao-zhan-ji",
    name: "⚡ 挑戰吉 (Growth Fortune)",
    emoji: "🔥",
    summary: "風起雲湧，挑戰即是轉機。突破重重關卡後將迎來巨大的成長！",
    closing: "狂風才能展現飛鷹的翅膀，勇敢迎接挑戰，命運會為你的勇氣獻上冠冕！",
    details: {
      work: "可能面臨緊急任務或臨時考驗，但只要沉著應對，這將是你展現實力的絕佳舞台。",
      academy: "會遇到頗有難度的課業關卡，不要退縮，主動請教或努力研鑽，實力將大幅躍升。",
      love: "感情上可能有些微意見摩擦，但透過誠實的深度溝通，能讓彼此關係邁向新階段。",
      money: "市場有些許波動，需冷靜分析。不隨波逐流，在危機中往往能發現轉折的財富寶藏。"
    }
  },
  {
    id: "xiao-xiong",
    name: "⚠️ 小凶 (Minor Caution)",
    emoji: "🔮",
    summary: "星象略微逆行，做事需多一分細心，以守為攻即可化險為夷。",
    closing: "短暫的陰雨天只是為了襯托晴空的美麗，今天就低調行事，晚上早點休息吧！",
    details: {
      work: "寄出郵件或報告前務必再三檢查收件人與內容，小心粗心大意造成的小紕漏。",
      academy: "學習時容易分心，建議讀書時將手機關機或隔絕干擾，專注一小時勝過浮躁一整天。",
      love: "說話前先在腦中過濾三秒鐘，避免因一時口快而說出讓對方受傷的話，包容是關鍵。",
      money: "小心看緊錢包，出門注意隨身物品。網購多看評價，避免買到不實用的地雷商品。"
    }
  },
  {
    id: "da-xiong-reverse",
    name: "🦅 大凶翻轉 (Phoenix Fortune)",
    emoji: "☀️",
    summary: "極限翻轉！看似低迷的開局，卻是破繭而出、否極泰來的奇蹟起點！",
    closing: "最深沉的黑夜背後就是黎明，你的堅韌將點燃逆轉命運的熊熊烈火！",
    details: {
      work: "原本陷入膠著的難題，會突然出現關鍵救兵或轉折點，讓你能以驚人姿態扭轉乾坤。",
      academy: "面臨瓶頸的學習狀況將迎來頓悟時刻，卡關已久的觀念會在瞬間豁然開朗。",
      love: "冰凍的情感關係迎來融化的契機，主動伸出友善的手，關係將發生戲劇性好轉。",
      money: "財務上的壓力即將得到緩解，可能有延遲的款項入帳，或找到解決問題的妙計。"
    }
  }
];

// 2. 初始化全域變數與 DOM 元素
const starfieldCanvas = document.getElementById('starfield');
const starfieldCtx = starfieldCanvas.getContext('2d');

const ballCanvas = document.getElementById('crystal-ball');
const ballCtx = ballCanvas.getContext('2d');

const divinationStage = document.getElementById('divination-stage');
const resultStage = document.getElementById('result-stage');
const chargeBar = document.getElementById('charge-bar');
const chargeStatus = document.getElementById('charge-status');
const retryBtn = document.getElementById('retry-btn');

// 占卜狀態控制
let isCharging = false;
let chargeProgress = 0;
const chargeDuration = 1500; // 充能所需毫秒數 (1.5秒)
let chargeStartTime = null;
let lastProgress = 0;

// Canvas 尺寸設定
function resizeStarfield() {
  starfieldCanvas.width = window.innerWidth;
  starfieldCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeStarfield);
resizeStarfield();

// ==========================================================================
// 粒子類別定義 (Particles)
// ==========================================================================

// 星空背景星星
class Star {
  constructor() {
    this.reset();
    this.y = Math.random() * starfieldCanvas.height; // 初次隨機分佈於全螢幕
  }

  reset() {
    this.x = Math.random() * starfieldCanvas.width;
    this.y = 0;
    this.size = Math.random() * 1.5 + 0.5;
    this.maxAlpha = Math.random() * 0.8 + 0.2;
    this.alpha = Math.random() * this.maxAlpha;
    this.twinkleSpeed = Math.random() * 0.02 + 0.005;
    this.twinkleDirection = Math.random() > 0.5 ? 1 : -1;
  }

  update() {
    // 星星閃爍效果
    this.alpha += this.twinkleSpeed * this.twinkleDirection;
    if (this.alpha >= this.maxAlpha) {
      this.alpha = this.maxAlpha;
      this.twinkleDirection = -1;
    } else if (this.alpha <= 0.1) {
      this.alpha = 0.1;
      this.twinkleDirection = 1;
    }
  }

  draw() {
    starfieldCtx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
    starfieldCtx.beginPath();
    starfieldCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    starfieldCtx.fill();
  }
}

// 水晶球內部的魔法粒子
class MagicParticle {
  constructor(cx, cy, maxRadius) {
    this.cx = cx;
    this.cy = cy;
    this.maxRadius = maxRadius;
    this.reset(true);
  }

  reset(initRandomDistance = false) {
    this.angle = Math.random() * Math.PI * 2;
    this.distance = initRandomDistance ? Math.random() * (this.maxRadius - 10) : this.maxRadius - 8;
    this.size = Math.random() * 2.5 + 1;
    this.speed = Math.random() * 0.02 + 0.005;
    this.alpha = Math.random() * 0.7 + 0.3;
    
    // 依據充能狀態，粒子顏色會動態調整
    const isGold = Math.random() > 0.5;
    if (isCharging) {
      this.color = isGold ? { h: 45, s: 100, l: 60 } : { h: 180, s: 100, l: 60 }; // 金黃與青綠
    } else {
      this.color = isGold ? { h: 280, s: 80, l: 60 } : { h: 230, s: 90, l: 60 };  // 紫色與深藍
    }
  }

  update(chargeAmount) {
    // 角度增加（旋轉）
    const speedMultiplier = 1 + (chargeAmount / 100) * 4; // 充能時旋轉速度變快
    this.angle += this.speed * speedMultiplier;

    if (isCharging) {
      // 充能時：粒子向中心旋轉匯聚
      const pullSpeed = 0.8 + (chargeAmount / 100) * 2.5;
      this.distance -= pullSpeed;
      
      // 當粒子極度接近中心時重設到邊緣，形成持續匯聚的黑洞/漩渦感
      if (this.distance <= 2) {
        this.reset(false);
      }
    } else {
      // 未充能時：隨機在軌道上輕微飄浮
      this.distance += Math.sin(Date.now() * 0.002 + this.angle) * 0.15;
      // 確保粒子不超出水晶球邊緣
      if (this.distance >= this.maxRadius - 8) {
        this.distance = this.maxRadius - 8;
      }
    }
  }

  draw() {
    const x = this.cx + Math.cos(this.angle) * this.distance;
    const y = this.cy + Math.sin(this.angle) * this.distance;
    
    // 繪製粒子
    ballCtx.fillStyle = `hsla(${this.color.h}, ${this.color.s}%, ${this.color.l}%, ${this.alpha})`;
    ballCtx.shadowColor = `hsla(${this.color.h}, ${this.color.s}%, ${this.color.l}%, 0.8)`;
    ballCtx.shadowBlur = this.size * 2;
    
    ballCtx.beginPath();
    ballCtx.arc(x, y, this.size, 0, Math.PI * 2);
    ballCtx.fill();
    
    // 重設陰影，避免影響後續繪圖
    ballCtx.shadowBlur = 0;
  }
}

// 魔法能量波 (Shockwave)
class Shockwave {
  constructor(cx, cy) {
    this.cx = cx;
    this.cy = cy;
    this.radius = 10;
    this.maxRadius = 160;
    this.alpha = 1;
    this.active = false;
  }

  trigger() {
    this.radius = 10;
    this.alpha = 1;
    this.active = true;
  }

  update() {
    if (!this.active) return;
    this.radius += 8;
    this.alpha -= 0.04;
    if (this.alpha <= 0 || this.radius >= this.maxRadius) {
      this.active = false;
    }
  }

  draw() {
    if (!this.active) return;
    ballCtx.strokeStyle = `rgba(255, 215, 0, ${this.alpha})`;
    ballCtx.shadowColor = 'rgba(255, 215, 0, 0.8)';
    ballCtx.shadowBlur = 15;
    ballCtx.lineWidth = 4;
    
    ballCtx.beginPath();
    ballCtx.arc(this.cx, this.cy, this.radius, 0, Math.PI * 2);
    ballCtx.stroke();
    
    ballCtx.shadowBlur = 0;
  }
}

// ==========================================================================
// 初始化粒子群與物件
// ==========================================================================

const stars = Array.from({ length: 80 }, () => new Star());
const cx = ballCanvas.width / 2;
const cy = ballCanvas.height / 2;
const ballRadius = 110; // 水晶球主體半徑

const magicParticles = Array.from({ length: 90 }, () => new MagicParticle(cx, cy, ballRadius));
const shockwave = new Shockwave(cx, cy);

// ==========================================================================
// 繪製與動畫循環 (Animation Loop)
// ==========================================================================

function drawCrystalBall() {
  ballCtx.clearRect(0, 0, ballCanvas.width, ballCanvas.height);

  // 1. 水晶球遮罩 - 限制粒子只能在水晶球內繪製
  ballCtx.save();
  ballCtx.beginPath();
  ballCtx.arc(cx, cy, ballRadius, 0, Math.PI * 2);
  ballCtx.clip();

  // 2. 繪製水晶球球體底色 (深紫色漸層)
  const bgGrad = ballCtx.createRadialGradient(cx, cy, 0, cx, cy, ballRadius);
  bgGrad.addColorStop(0, '#1c0f3d');
  bgGrad.addColorStop(0.7, '#0c071d');
  bgGrad.addColorStop(1, '#05020c');
  ballCtx.fillStyle = bgGrad;
  ballCtx.fill();

  // 3. 更新與繪製魔法粒子
  magicParticles.forEach(p => {
    p.update(chargeProgress);
    p.draw();
  });

  // 4. 繪製核心魔法能量球 (在正中央)
  if (chargeProgress > 0) {
    const coreGrad = ballCtx.createRadialGradient(cx, cy, 0, cx, cy, 10 + (chargeProgress / 100) * 45);
    
    // 依據充能進度變色：紫 -> 藍 -> 金
    let colorStart = 'rgba(147, 51, 234, 0.8)';
    let colorEnd = 'rgba(147, 51, 234, 0)';
    if (chargeProgress > 60) {
      colorStart = 'rgba(255, 215, 0, 0.9)';
    } else if (chargeProgress > 30) {
      colorStart = 'rgba(6, 182, 212, 0.9)';
    }
    
    coreGrad.addColorStop(0, colorStart);
    coreGrad.addColorStop(0.3, colorStart);
    coreGrad.addColorStop(1, colorEnd);
    
    ballCtx.fillStyle = coreGrad;
    ballCtx.beginPath();
    ballCtx.arc(cx, cy, 10 + (chargeProgress / 100) * 45, 0, Math.PI * 2);
    ballCtx.fill();
  }

  // 結束遮罩
  ballCtx.restore();

  // 5. 繪製能量衝擊波 (在遮罩外，可以超出球體)
  shockwave.update();
  shockwave.draw();

  // 6. 繪製水晶球的外觀質感與反光 (Glass Reflection Overlay)
  // 外框亮環
  ballCtx.strokeStyle = isCharging 
    ? `rgba(255, 215, 0, ${0.4 + (chargeProgress/100)*0.4})` 
    : 'rgba(147, 51, 234, 0.35)';
  ballCtx.lineWidth = 2;
  ballCtx.beginPath();
  ballCtx.arc(cx, cy, ballRadius, 0, Math.PI * 2);
  ballCtx.stroke();

  // 頂部高光反光 (3D立體球體視覺)
  const glassGrad = ballCtx.createRadialGradient(cx - ballRadius * 0.3, cy - ballRadius * 0.3, 0, cx - ballRadius * 0.3, cy - ballRadius * 0.3, ballRadius * 1.2);
  glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
  glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
  glassGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ballCtx.fillStyle = glassGrad;
  ballCtx.beginPath();
  ballCtx.arc(cx, cy, ballRadius, 0, Math.PI * 2);
  ballCtx.fill();

  // 頂部弧形邊緣亮條
  ballCtx.save();
  ballCtx.beginPath();
  ballCtx.arc(cx, cy, ballRadius - 4, 0, Math.PI * 2);
  ballCtx.clip();

  ballCtx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ballCtx.lineWidth = 6;
  ballCtx.beginPath();
  ballCtx.arc(cx - 10, cy - 10, ballRadius - 10, 0, Math.PI * 2);
  ballCtx.stroke();
  ballCtx.restore();
}

function animate(timestamp) {
  // 1. 更新背景星空
  starfieldCtx.clearRect(0, 0, starfieldCanvas.width, starfieldCanvas.height);
  stars.forEach(star => {
    star.update();
    star.draw();
  });

  // 2. 處理魔力充能計時與進度
  if (isCharging) {
    if (!chargeStartTime) chargeStartTime = timestamp;
    const elapsed = timestamp - chargeStartTime;
    chargeProgress = Math.min(100, (elapsed / chargeDuration) * 100);
    
    updateChargeUI();

    // 充能達到 100% 觸發占卜結果
    if (chargeProgress >= 100) {
      triggerFortune();
    }
  } else {
    // 釋放按鈕後，如果未滿 100%，能量會快速衰退
    if (chargeProgress > 0) {
      chargeProgress = Math.max(0, chargeProgress - 2.5);
      updateChargeUI();
    }
    chargeStartTime = null;
  }

  // 3. 繪製水晶球動畫
  drawCrystalBall();

  requestAnimationFrame(animate);
}

// ==========================================================================
// 互動介面邏輯 (UI / Events)
// ==========================================================================

// 更新充能進度的 UI 顯示
function updateChargeUI() {
  chargeBar.style.width = `${chargeProgress}%`;
  
  if (chargeProgress === 0) {
    chargeStatus.textContent = "等待魔力注入...";
  } else if (chargeProgress < 100) {
    chargeStatus.textContent = `魔力凝聚中... ${Math.floor(chargeProgress)}%`;
  } else {
    chargeStatus.textContent = "魔力爆發！解讀天命中...";
  }
}

// 開始注入魔力
function startCharging(e) {
  if (divinationStage.classList.contains('hidden')) return; // 若顯示結果中則不觸發
  
  // 防止移動端雙擊放大或瀏覽器預設滑動行為
  if (e.cancelable) e.preventDefault();
  
  isCharging = true;
  divinationStage.classList.add('charging');
  
  // 行動裝置震動回饋 (如果支援)
  if (navigator.vibrate) {
    navigator.vibrate(20);
  }
  
  // 當開始點擊時，將所有魔法粒子的顏色轉為金色/青綠色
  magicParticles.forEach(p => p.reset(true));
}

// 停止注入魔力
function stopCharging() {
  if (!isCharging) return;
  isCharging = false;
  divinationStage.classList.remove('charging');
}

// 綁定事件監聽器
const triggerElement = document.querySelector('.crystal-ball-wrapper');

// 滑鼠事件
triggerElement.addEventListener('mousedown', startCharging);
document.addEventListener('mouseup', stopCharging);

// 觸控事件
triggerElement.addEventListener('touchstart', startCharging, { passive: false });
document.addEventListener('touchend', stopCharging);
document.addEventListener('touchcancel', stopCharging);

// 滑鼠移出水晶球邊界（可選：是否取消充能，保留 document 監聽為佳，此處滑出亦停止）
triggerElement.addEventListener('mouseleave', stopCharging);

// ==========================================================================
// 占卜結果邏輯 (Fortune Logic)
// ==========================================================================

function triggerFortune() {
  isCharging = false;
  divinationStage.classList.remove('charging');
  
  // 1. 觸發爆發衝擊波
  shockwave.trigger();
  
  // 2. 手機震動特效
  if (navigator.vibrate) {
    navigator.vibrate([100, 50, 150]);
  }
  
  // 3. 隨機選取運勢結果
  const randomIndex = Math.floor(Math.random() * fortuneDatabase.length);
  const result = fortuneDatabase[randomIndex];
  
  // 4. 將結果填入 DOM 元素
  document.getElementById('result-emoji').textContent = result.emoji;
  document.getElementById('result-title').textContent = result.name;
  document.getElementById('result-summary').textContent = result.summary;
  document.getElementById('result-closing').textContent = `「 ${result.closing} 」`;
  
  document.getElementById('fortune-work').textContent = result.details.work;
  document.getElementById('fortune-academy').textContent = result.details.academy;
  document.getElementById('fortune-love').textContent = result.details.love;
  document.getElementById('fortune-money').textContent = result.details.money;
  
  // 5. 動態延遲切換場景（等衝擊波擴散一部分）
  setTimeout(() => {
    // 隱藏占卜介面
    divinationStage.classList.add('hidden');
    
    // 顯示結果介面
    resultStage.style.display = 'block';
    // 強制瀏覽器重繪，以觸發 CSS Transition 淡入效果
    resultStage.offsetHeight; 
    resultStage.classList.add('show');
  }, 350);
}

// 「再占卜一次」按鈕處理
retryBtn.addEventListener('click', () => {
  // 1. 淡出結果面板
  resultStage.classList.remove('show');
  
  setTimeout(() => {
    resultStage.style.display = 'none';
    
    // 2. 重設占卜變數
    chargeProgress = 0;
    chargeStartTime = null;
    updateChargeUI();
    
    // 重設粒子回平穩狀態
    magicParticles.forEach(p => p.reset(true));
    
    // 3. 顯示占卜介面
    divinationStage.classList.remove('hidden');
  }, 500); // 與 CSS transition 的過渡時間相呼應
});

// ==========================================================================
// 啟動動畫
// ==========================================================================
requestAnimationFrame(animate);
