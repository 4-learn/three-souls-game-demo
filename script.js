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
let chosenChoice = null;
let unlockedRoom = null;
let aftermathCompleted = false;
let branchRoomFinished = false;
let branchConclusionRead = false;

const branchFoundClues = [false, false, false];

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

const branches = {
  protect: {
    unlockedRoom: "shuangling",
    routeClass: "protect-route",
    soulChanges: { taiguang: 10, shuangling: 15, youjing: 5 },
    aftermathTitle: "替守夜者正名",
    aftermathText: "尸狗不再撲咬，只低頭守在主人褪色的影子旁。牠頸上的名牌仍然背對著你。",
    aftermathActionTitle: "翻正牠的名牌",
    aftermathActionHint: "讓被恐懼遮住的名字重新出現。",
    aftermathResult: "鏽蝕的名牌上只刻著三個字：守門者。牠退入牆中，留下冷藍色的魂火。",
    hallMessage: "爽靈已甦醒。沿著冷藍色的光前往無字公堂。",
    roomEyebrow: "爽靈之間",
    roomTitle: "無字公堂",
    roomIntro: "冷燈照著一張空案桌；竹簡自行開合，等待一個不偏不倚的判斷。",
    roomCard: {
      title: "辨認兩面的真相",
      text: "調查木尺、供詞與判印，看看公道是否只有一種答案。"
    },
    clues: [
      {
        title: "裂開的木尺",
        text: "木尺曾用來判定誰對誰錯，中央卻被折斷。背面刻著：『規矩若只護一人，便不算公道。』"
      },
      {
        title: "兩面供詞",
        text: "同一件往事寫在紙的正反兩面：一面說主人負約，一面說主人為救家人而離開。兩邊都不像假話。"
      },
      {
        title: "未落下的判印",
        text: "判印懸在半空，遲遲沒有蓋下。印座旁寫著：『明白原因，不等於免去後果。』"
      }
    ],
    conclusion: {
      title: "三證俱明",
      text: "你沒有替任何一方抹去過錯，而是把兩面供詞一起收入竹簡。公堂後門無聲開啟。"
    },
    ending: {
      title: "留白之判",
      text: "爽靈點亮冷燈：『能分辨，也能容下未明之處。』主人取回一縷清明之魂。",
      quote: "判斷不是急著落印，而是看見每一頁尚未寫完的地方。"
    }
  },
  release: {
    unlockedRoom: "youjing",
    routeClass: "release-route",
    soulChanges: { taiguang: 5, shuangling: 5, youjing: 15 },
    aftermathTitle: "把紅線還給思念",
    aftermathText: "紅線離開門後沒有斷裂，反而纏上你的手腕。門邊那只空鈴，映出主人不願放下的身影。",
    aftermathActionTitle: "將線頭繫上空鈴",
    aftermathActionHint: "讓牽掛有地方停留，而不是繼續封住門。",
    aftermathResult: "鈴沒有響，只把一點暖意送回掌心。尸狗讓開門，暗紅色的魂火沿長廊亮起。",
    hallMessage: "幽精已甦醒。沿著暗紅色的光前往繫念長廊。",
    roomEyebrow: "幽精之間",
    roomTitle: "繫念長廊",
    roomIntro: "舊衣與紙花浮在月光裡；每件物品，都留著某人握過的溫度。",
    roomCard: {
      title: "辨認留下的牽掛",
      text: "調查紙花、家書與空碗，看看思念能否留下，而不把人困住。"
    },
    clues: [
      {
        title: "缺角的紙花",
        text: "紙花是主人幼時與姊姊一起摺的。缺角不是損壞，而是兩人約好相認的記號。"
      },
      {
        title: "沒有寄出的家書",
        text: "信中反覆寫著『等我回來』，末尾卻被淚痕暈開。主人不是忘記承諾，而是不敢面對遲到。"
      },
      {
        title: "盛著月光的空碗",
        text: "碗裡沒有供品，只盛著窗外月色。碗底刻著：『思念可以留下，人不必被留下。』"
      }
    ],
    conclusion: {
      title: "三念俱明",
      text: "你從紅線上解下一圈，仍保留一個小結。長廊盡頭亮起柔光，舊衣終於不再追著人影飄動。"
    },
    ending: {
      title: "鬆開一寸",
      text: "幽精收起紙花：『放下不是遺忘，只是不再拉住彼此。』主人取回一縷溫暖之魂。",
      quote: "你留下了記得，也留下了繼續向前的空間。"
    }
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
const choiceButtons = document.querySelectorAll(".choice-button[data-choice]");
const branchClueButtons = document.querySelectorAll(".branch-clue");

const hallMessage = document.querySelector("#hallMessage");
const clueCount = document.querySelector("#clueCount");
const clueText = document.querySelector("#clueText");
const dogShadow = document.querySelector("#dogShadow");
const aftermathMark = document.querySelector("#aftermathMark");
const aftermathTitle = document.querySelector("#aftermathTitle");
const aftermathText = document.querySelector("#aftermathText");
const aftermathActionButton = document.querySelector("#aftermathActionButton");
const aftermathActionTitle = document.querySelector("#aftermathActionTitle");
const aftermathActionHint = document.querySelector("#aftermathActionHint");
const aftermathResult = document.querySelector("#aftermathResult");
const aftermathContinueButton = document.querySelector("#aftermathContinueButton");
const branchRoomScene = document.querySelector("#branchRoomScene");
const branchBackButton = document.querySelector("#branchBackButton");
const branchClueCount = document.querySelector("#branchClueCount");
const branchRoomEyebrow = document.querySelector("#branchRoomEyebrow");
const branchRoomTitle = document.querySelector("#branchRoomTitle");
const branchRoomIntro = document.querySelector("#branchRoomIntro");
const branchStoryTitle = document.querySelector("#branchStoryTitle");
const branchStoryText = document.querySelector("#branchStoryText");
const finishBranchButton = document.querySelector("#finishBranchButton");
const endingTitle = document.querySelector("#endingTitle");
const endingText = document.querySelector("#endingText");
const endingQuote = document.querySelector("#endingQuote");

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
  revealTimer = null;

  scenes.forEach(function (scene) {
    scene.classList.remove("active");
  });

  const nextScene = document.querySelector("#" + sceneId);
  const sceneHeading = nextScene.querySelector("h1, h2");

  nextScene.classList.add("active");
  window.scrollTo(0, 0);

  if (sceneHeading) {
    sceneHeading.setAttribute("tabindex", "-1");
    sceneHeading.focus({ preventScroll: true });
  }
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

function updateLampStates() {
  soulLamps.forEach(function (lamp) {
    const roomName = lamp.getAttribute("data-room");
    const lampText = lamp.querySelector("small");

    lamp.classList.remove("awake", "sleeping", "completed");

    if (roomName === "taiguang" && chosenChoice === null) {
      lamp.classList.add("awake");
      lampText.textContent = "微光仍在";
    } else if (roomName === "taiguang") {
      lamp.classList.add("completed");
      lampText.textContent = "尸狗之章已完成";
    } else if (roomName === unlockedRoom && branchRoomFinished) {
      lamp.classList.add("completed");
      lampText.textContent = "此章已完成";
    } else if (roomName === unlockedRoom) {
      lamp.classList.add("awake");
      lampText.textContent = "魂燈已甦醒";
    } else {
      lamp.classList.add("sleeping");
      lampText.textContent = "尚未甦醒";
    }
  });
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

function openTaiguangRoom() {
  showScene("roomScene");

  if (dogRevealed) {
    showStoryCard(dogAppears);
    revealTimer = window.setTimeout(function () {
      showScene("choiceScene");
    }, 2200);
  }
}

// ---------- 尸狗選擇與餘波 ----------

function makeChoice(choiceName) {
  if (chosenChoice !== null) {
    return;
  }

  const branch = branches[choiceName];
  chosenChoice = choiceName;
  unlockedRoom = branch.unlockedRoom;

  soulValues.taiguang += branch.soulChanges.taiguang;
  soulValues.shuangling += branch.soulChanges.shuangling;
  soulValues.youjing += branch.soulChanges.youjing;

  aftermathMark.className = "aftermath-mark " + branch.routeClass;
  aftermathTitle.textContent = branch.aftermathTitle;
  aftermathText.textContent = branch.aftermathText;
  aftermathActionTitle.textContent = branch.aftermathActionTitle;
  aftermathActionHint.textContent = branch.aftermathActionHint;
  aftermathResult.textContent = "";
  aftermathActionButton.disabled = false;
  aftermathContinueButton.hidden = true;

  updateSoulDisplay();
  showScene("aftermathScene");
}

function completeAftermath() {
  if (aftermathCompleted) {
    return;
  }

  aftermathCompleted = true;
  aftermathActionButton.disabled = true;
  aftermathResult.textContent = branches[chosenChoice].aftermathResult;
  aftermathContinueButton.hidden = false;
  updateLampStates();
}

// ---------- 爽靈／幽精分支房間 ----------

function countBranchClues() {
  return branchFoundClues.filter(function (found) {
    return found;
  }).length;
}

function showBranchStory(story) {
  branchStoryTitle.textContent = story.title;
  branchStoryText.textContent = story.text;
}

function openBranchRoom() {
  const branch = branches[chosenChoice];

  branchRoomScene.classList.remove("protect-route", "release-route");
  branchRoomScene.classList.add(branch.routeClass);
  branchRoomEyebrow.textContent = branch.roomEyebrow;
  branchRoomTitle.textContent = branch.roomTitle;
  branchRoomIntro.textContent = branch.roomIntro;
  branchClueCount.textContent = countBranchClues();

  branchClueButtons.forEach(function (button, index) {
    button.querySelector(".clue-label").textContent = branch.clues[index].title;
    button.classList.toggle("found", branchFoundClues[index]);
  });

  if (branchRoomFinished) {
    if (branchConclusionRead) {
      showBranchStory(branch.conclusion);
      finishBranchButton.textContent = "收回魂光";
    } else {
      showBranchStory({
        title: "三條線索已齊",
        text: "三件物品都已開口。整理它們，再決定這個魂室留下了什麼。"
      });
      finishBranchButton.textContent = "整理三條線索";
    }
    finishBranchButton.hidden = false;
  } else {
    showBranchStory(branch.roomCard);
    finishBranchButton.hidden = true;
  }

  showScene("branchRoomScene");
}

function inspectBranchClue(clueIndex, button) {
  const branch = branches[chosenChoice];
  branchFoundClues[clueIndex] = true;
  button.classList.add("found");
  branchClueCount.textContent = countBranchClues();
  showBranchStory(branch.clues[clueIndex]);

  if (countBranchClues() === 3) {
    branchRoomFinished = true;
    finishBranchButton.textContent = "整理三條線索";
    finishBranchButton.hidden = false;
    updateLampStates();
  }
}

function finishBranch() {
  if (!branchRoomFinished) {
    return;
  }

  if (!branchConclusionRead) {
    branchConclusionRead = true;
    showBranchStory(branches[chosenChoice].conclusion);
    finishBranchButton.textContent = "收回魂光";
    return;
  }

  const ending = branches[chosenChoice].ending;
  endingTitle.textContent = ending.title;
  endingText.textContent = ending.text;
  endingQuote.textContent = ending.quote;
  updateEndingDisplay();
  showScene("endingScene");
}

// ---------- 重新開始 ----------

function resetGame() {
  window.clearTimeout(revealTimer);
  revealTimer = null;

  soulValues.taiguang = 50;
  soulValues.shuangling = 50;
  soulValues.youjing = 50;

  foundClues.window = false;
  foundClues.bed = false;
  foundClues.letter = false;
  dogRevealed = false;
  chosenChoice = null;
  unlockedRoom = null;
  aftermathCompleted = false;
  branchRoomFinished = false;
  branchConclusionRead = false;

  branchFoundClues.forEach(function (found, index) {
    branchFoundClues[index] = false;
  });

  clueButtons.forEach(function (button) {
    button.classList.remove("found");
  });

  clueCount.textContent = "0";
  dogShadow.classList.remove("visible");
  showStoryCard(roomIntro);
  hallMessage.textContent = "選一盞魂燈，沿著它的光前行。";
  aftermathMark.className = "aftermath-mark";
  aftermathResult.textContent = "";
  aftermathActionButton.disabled = false;
  aftermathContinueButton.hidden = true;
  branchRoomScene.classList.remove("protect-route", "release-route");
  branchClueCount.textContent = "0";
  branchClueButtons.forEach(function (button) {
    button.classList.remove("found");
  });
  finishBranchButton.hidden = true;
  finishBranchButton.textContent = "收回魂光";

  updateSoulDisplay();
  updateLampStates();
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

branchBackButton.addEventListener("click", function () {
  showScene("hallScene");
});

playAgainButton.addEventListener("click", function () {
  resetGame();
});

soulLamps.forEach(function (lamp) {
  lamp.addEventListener("click", function () {
    const roomName = lamp.getAttribute("data-room");

    if (roomName === "taiguang" && chosenChoice === null) {
      openTaiguangRoom();
    } else if (roomName === unlockedRoom && aftermathCompleted && !branchRoomFinished) {
      openBranchRoom();
    } else if (roomName === unlockedRoom && branchRoomFinished) {
      hallMessage.textContent = "這個魂室已經完成，魂光正等待你收回。";
      openBranchRoom();
    } else if (roomName === "taiguang") {
      hallMessage.textContent = "尸狗之章已完成。沿著新甦醒的魂燈前行。";
    } else {
      hallMessage.textContent = "這盞魂燈尚未甦醒。它需要另一條選擇才能點亮。";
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

aftermathActionButton.addEventListener("click", function () {
  completeAftermath();
});

aftermathContinueButton.addEventListener("click", function () {
  hallMessage.textContent = branches[chosenChoice].hallMessage;
  showScene("hallScene");
});

branchClueButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const clueIndex = Number(button.getAttribute("data-branch-clue"));
    inspectBranchClue(clueIndex, button);
  });
});

finishBranchButton.addEventListener("click", function () {
  finishBranch();
});

updateSoulDisplay();
updateLampStates();
