// ---------- 遊戲資料 ----------

var soulValues = {
  taiguang: 50,
  shuangling: 50,
  youjing: 50
};

var foundClues = {
  window: false,
  bed: false,
  letter: false
};

var clueStories = {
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

// ---------- 找到頁面元素 ----------

var scenes = document.querySelectorAll(".scene");
var startButton = document.querySelector("#startButton");
var resetButton = document.querySelector("#resetButton");
var backToHallButton = document.querySelector("#backToHallButton");
var playAgainButton = document.querySelector("#playAgainButton");
var soulLamps = document.querySelectorAll(".soul-lamp");
var clueButtons = document.querySelectorAll(".clue");
var choiceButtons = document.querySelectorAll(".choice-button");

var hallMessage = document.querySelector("#hallMessage");
var clueCount = document.querySelector("#clueCount");
var clueText = document.querySelector("#clueText");
var dogShadow = document.querySelector("#dogShadow");

// ---------- 場景切換 ----------

function showScene(sceneId) {
  var index;

  for (index = 0; index < scenes.length; index += 1) {
    scenes[index].classList.remove("active");
  }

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
  var count = 0;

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
  var story = clueStories[clueName];

  foundClues[clueName] = true;
  button.classList.add("found");
  clueCount.textContent = countFoundClues();

  clueText.innerHTML =
    '<p class="card-kicker">' + story.title + "</p>" +
    "<p>" + story.text + "</p>";

  if (countFoundClues() === 3) {
    revealDogShadow();
  }
}

function revealDogShadow() {
  dogShadow.classList.add("visible");
  clueText.innerHTML =
    '<p class="card-kicker">魄影出現</p>' +
    "<p>床後的黑影抬起耳朵。它沒有撲來，只是守在門前，像已經守了很多年。</p>";

  window.setTimeout(function () {
    showScene("choiceScene");
  }, 2200);
}

// ---------- 心理選擇與結局 ----------

function makeChoice(choiceName) {
  var endingText = document.querySelector("#endingText");

  if (choiceName === "protect") {
    soulValues.taiguang += 15;
    soulValues.shuangling += 5;
    soulValues.youjing += 10;
    endingText.textContent =
      "你坐在尸狗身旁，承認警戒曾讓主人活過最漫長的一夜。紅線鬆開時，它終於第一次閉上眼睛。";
  } else {
    soulValues.taiguang += 10;
    soulValues.shuangling += 15;
    soulValues.youjing += 5;
    endingText.textContent =
      "你沒有命令尸狗離去，只把門上的紅線一圈圈解開。門外仍是黑夜，但它第一次有了選擇。";
  }

  updateSoulDisplay();
  updateEndingDisplay();
  showScene("endingScene");
}

// ---------- 重新開始 ----------

function resetGame() {
  var index;

  soulValues.taiguang = 50;
  soulValues.shuangling = 50;
  soulValues.youjing = 50;

  foundClues.window = false;
  foundClues.bed = false;
  foundClues.letter = false;

  for (index = 0; index < clueButtons.length; index += 1) {
    clueButtons[index].classList.remove("found");
  }

  clueCount.textContent = "0";
  dogShadow.classList.remove("visible");
  clueText.innerHTML =
    '<p class="card-kicker">調查房間</p>' +
    "<p>點擊窗戶、床底或舊信，找出這個房間為何不肯入睡。</p>";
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

document.querySelector(".brand").addEventListener("click", function (event) {
  event.preventDefault();
  resetGame();
});

soulLamps.forEach(function (lamp) {
  lamp.addEventListener("click", function () {
    var roomName = lamp.getAttribute("data-room");

    if (roomName === "taiguang") {
      showScene("roomScene");
    } else {
      hallMessage.textContent = "這盞魂燈尚未甦醒。只有胎光仍留著通往深處的微光。";
    }
  });
});

clueButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var clueName = button.getAttribute("data-clue");
    inspectClue(clueName, button);
  });
});

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var choiceName = button.getAttribute("data-choice");
    makeChoice(choiceName);
  });
});

updateSoulDisplay();
