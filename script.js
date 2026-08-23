// ---------- 遊戲資料 ----------

const soulValues = {
  taiguang: 50,
  shuangling: 50,
  youjing: 50
};

const foundClues = {
  window: false,
  bed: false,
  letter: false
};

let dogRevealed = false;
let revealTimer = null;

const clueStories = {
  window: {
    title: "關不緊的窗",
    text: "窗栓沒有壞。每當你把它扣好，夜風又會從裡面將窗推開，像有人堅持替房間留一條逃生的路。"
  },
  bed: {
    title: "床底的呼吸",
    text: "呼吸聲與你的心跳完全相同。你屏住呼吸，它也停下；你重新喘氣，它便跟著醒來。"
  },
  letter: {
    title: "反覆寫過的信",
    text: "紙上只有一句話：『不要睡著。』墨跡一層壓著一層，最後一筆卻寫成：『我已經很累了。』"
  }
};

const roomIntro = {
  title: "調查房間",
  text: "點擊窗戶、床底或舊信，找出這個房間為何不肯入睡。"
};

const dogAppears = {
  title: "魄影出現",
  text: "床後的黑影抬起耳朵。它沒有撲來，只是守在門前，像已經守了很多年。"
};

const endings = {
  protect: {
    title: "與它同坐",
    text: "你坐在尸狗身旁，承認警戒曾讓主人活過最漫長的一夜。紅線鬆開時，它終於第一次閉上眼睛。"
  },
  release: {
    title: "解開紅線",
    text: "你沒有命令尸狗離去，只把門上的紅線一圈圈解開。門外仍是黑夜，但它第一次有了選擇。"
  }
};

// ---------- 找到頁面元素 ----------

const scenes = document.querySelectorAll(".scene");
const startButton = document.querySelector("#startButton");
const resetButton = document.querySelector("#resetButton");
const backToHallButton = document.querySelector("#backToHallButton");
const playAgainButton = document.querySelector("#playAgainButton");
const soulLamps = document.querySelectorAll(".soul-lamp");
const clueButtons = document.querySelectorAll(".clue");
const choiceButtons = document.querySelectorAll(".choice-button");

const hallMessage = document.querySelector("#hallMessage");
const clueCount = document.querySelector("#clueCount");
const clueText = document.querySelector("#clueText");
const dogShadow = document.querySelector("#dogShadow");
const endingTitle = document.querySelector("#endingTitle");
const endingText = document.querySelector("#endingText");

// ---------- 故事卡片 ----------

function showStoryCard(card) {
  const kicker = clueText.querySelector(".card-kicker");
  const body = clueText.querySelector(".card-body");

  kicker.textContent = card.title;
  body.textContent = card.text;
}

// ---------- 場景切換 ----------

function showScene(sceneId) {
  window.clearTimeout(revealTimer);

  scenes.forEach(function (scene) {
    scene.classList.remove("active");
  });

  document.querySelector("#" + sceneId).classList.add("active");
  window.scrollTo(0, 0);
}

// ---------- 三魂數值 ----------

function updateSoulDisplay() {
  document.querySelector("#taiguangValue").textContent = soulValues.taiguang;
  document.querySelector("#shuanglingValue").textContent = soulValues.shuangling;
  document.querySelector("#youjingValue").textContent = soulValues.youjing;

  document.querySelector("#taiguangBar").style.width = soulValues.taiguang + "%";
  document.querySelector("#shuanglingBar").style.width = soulValues.shuangling + "%";
  document.querySelector("#youjingBar").style.width = soulValues.youjing + "%";
}

function updateEndingDisplay() {
  document.querySelector("#endingTaiguang").textContent = soulValues.taiguang;
  document.querySelector("#endingShuangling").textContent = soulValues.shuangling;
  document.querySelector("#endingYoujing").textContent = soulValues.youjing;
}

// ---------- 線索互動 ----------

function countFoundClues() {
  let count = 0;

  if (foundClues.window) {
    count += 1;
  }
  if (foundClues.bed) {
    count += 1;
  }
  if (foundClues.letter) {
    count += 1;
  }

  return count;
}

function inspectClue(clueName, button) {
  if (dogRevealed) {
    showStoryCard(clueStories[clueName]);
    return;
  }

  foundClues[clueName] = true;
  button.classList.add("found");

  const total = countFoundClues();
  clueCount.textContent = total;
  showStoryCard(clueStories[clueName]);

  if (total === 3) {
    revealDogShadow();
  }
}

function revealDogShadow() {
  dogRevealed = true;
  dogShadow.classList.add("visible");
  showStoryCard(dogAppears);

  revealTimer = window.setTimeout(function () {
    showScene("choiceScene");
  }, 2200);
}

// ---------- 心理選擇與結局 ----------

function makeChoice(choiceName) {
  if (choiceName === "protect") {
    soulValues.taiguang += 15;
    soulValues.shuangling += 5;
    soulValues.youjing += 10;
  } else {
    soulValues.taiguang += 10;
    soulValues.shuangling += 15;
    soulValues.youjing += 5;
  }

  endingTitle.textContent = endings[choiceName].title;
  endingText.textContent = endings[choiceName].text;

  updateSoulDisplay();
  updateEndingDisplay();
  showScene("endingScene");
}

// ---------- 重新開始 ----------

function resetGame() {
  soulValues.taiguang = 50;
  soulValues.shuangling = 50;
  soulValues.youjing = 50;

  foundClues.window = false;
  foundClues.bed = false;
  foundClues.letter = false;
  dogRevealed = false;

  clueButtons.forEach(function (button) {
    button.classList.remove("found");
  });

  clueCount.textContent = "0";
  dogShadow.classList.remove("visible");
  showStoryCard(roomIntro);
  hallMessage.textContent = "選一盞魂燈，沿著它的光前行。";

  updateSoulDisplay();
  showScene("coverScene");
}

// ---------- 按鈕事件 ----------

startButton.addEventListener("click", function () {
  showScene("hallScene");
});

resetButton.addEventListener("click", function () {
  resetGame();
});

backToHallButton.addEventListener("click", function () {
  showScene("hallScene");
});

playAgainButton.addEventListener("click", function () {
  resetGame();
});

soulLamps.forEach(function (lamp) {
  lamp.addEventListener("click", function () {
    const roomName = lamp.getAttribute("data-room");

    if (roomName === "taiguang") {
      showScene("roomScene");
    } else {
      hallMessage.textContent = "這盞魂燈尚未甦醒。只有胎光仍留著通往深處的微光。";
    }
  });
});

clueButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const clueName = button.getAttribute("data-clue");
    inspectClue(clueName, button);
  });
});

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const choiceName = button.getAttribute("data-choice");
    makeChoice(choiceName);
  });
});

updateSoulDisplay();
