/*
作者: imsyy
主页：https://www.imsyy.top/
GitHub：https://github.com/imsyy/home
版权所有，请勿删除
*/

// 背景图片 Cookies
function setBgImg(bg_img) {
  if (bg_img) {
    Cookies.set("bg_img", bg_img, {
      expires: 36500,
    });
    return true;
  }
  return false;
}

// 获取背景图片 Cookies
function getBgImg() {
  let bg_img_local = Cookies.get("bg_img");
  if (bg_img_local && bg_img_local !== "{}") {
    return JSON.parse(bg_img_local);
  } else {
    setBgImg(bg_img_preinstall);
    return bg_img_preinstall;
  }
}

function setBgImgDefault() {
  // 直接随机选择一张图片
  let imgIndex = 1 + ~~(Math.random() * 3); // 3为图片数量
  let imgUrl = `./img/background${imgIndex}.webp`;

  // 更新Cookies中的背景配置
  let bg_img = getBgImg();
  bg_img[1] = imgUrl;  // 更新默认背景的URL
  setBgImg(bg_img);

  console.log("随机选择的背景图片:", imgUrl);

  return (callback) => {
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth !== 0) {
        callback(imgUrl);
      } else {
        callback("./img/background1.webp");
      }
    };
    img.onerror = () => {
      callback("./img/background1.webp");
    };
    img.src = imgUrl;
  }
}

let bg_img_preinstall = {
  type: "1", // 1:默认背景 2:每日一图 3:随机风景 4:随机动漫
  1: "./img/background1.webp", // 默认背景
  2: "https://api.dujin.org/bing/1920.php", // 每日一图
  3: "https://api.btstu.cn/sjbz/api.php?lx=fengjing&format=images", // 随机风景
  4: "https://www.dmoe.cc/random.php", // 随机动漫
};

// 每次页面加载时都重新随机默认壁纸（如果当前是默认壁纸模式）
if (getBgImg()["type"] === "1") {
  setBgImgDefault()((imgUrl) => {
    console.log("本次加载的背景图片:", imgUrl);
    bg_img_preinstall[1] = imgUrl;

    // 立即应用新背景
    $("body").css("background-image", `url("${imgUrl}")`);
  });
}

// 更改背景图片
function setBgImgInit() {
  let bg_img = getBgImg();
  $("input[name='wallpaper-type'][value=" + bg_img["type"] + "]").click();

  // 只有当不是默认背景模式时才设置背景
  // （默认背景模式已经在上面随机设置了）
  if (bg_img["type"] !== "1") {
    $("body").css("background-image", `url("${bg_img_preinstall[bg_img["type"]]}")`);
  }
}

// 即时切换背景图片
function changeBg(type) {
  let bg_img = getBgImg();
  bg_img["type"] = type;
  setBgImg(bg_img);

  // 如果是切换到默认背景模式，需要重新随机
  if (type === "1") {
    setBgImgDefault()((imgUrl) => {
      bg_img_preinstall[1] = imgUrl;
      $("body").css("background-image", `url("${imgUrl}")`);
    });
  } else {
    $("body").css("background-image", `url("${bg_img_preinstall[type]}")`);
  }
}

$(document).ready(function () {
  // 壁纸数据加载
  setBgImgInit();
  // 设置背景图片
  $("#wallpaper").on("click", ".set-wallpaper", function () {
    let type = $(this).val();
    changeBg(type);
    iziToast.show({
      icon: "fa-solid fa-image",
      timeout: 2500,
      message: "壁纸设置成功，刷新后生效",
    });
  });
});

// 页面设置 Cookies
function setPageSettings(settings) {
  if (settings) {
    Cookies.set("page_settings", settings, {
      expires: 36500,
    });
    return true;
  }
  return false;
}

// 获取页面设置 Cookies
function getPageSettings() {
  let settings = Cookies.get("page_settings");
  if (settings && settings !== "{}") {
    return JSON.parse(settings);
  } else {
    // 默认设置
    const defaultSettings = {
      autoPlayMusic: false,
      mouseEffect: true,
      autoRefreshHitokoto: false,
      showSearchBox: true,
      loadingAnimation: true
    };
    setPageSettings(defaultSettings);
    return defaultSettings;
  }
}

// 初始化页面设置
function initPageSettings() {
  const settings = getPageSettings();

  // 设置开关状态
  $("#auto-play-music").prop("checked", settings.autoPlayMusic);
  $("#mouse-effect").prop("checked", settings.mouseEffect);
  $("#auto-refresh-hitokoto").prop("checked", settings.autoRefreshHitokoto);
  $("#show-search-box").prop("checked", settings.showSearchBox);
  $("#loading-animation").prop("checked", settings.loadingAnimation);

  // 应用设置
  applyPageSettings(settings);
}

// 应用页面设置
function applyPageSettings(settings) {
  // 1. 鼠标特效
  if (!settings.mouseEffect) {
    $("#g-pointer-1, #g-pointer-2").hide();
  } else {
    $("#g-pointer-1, #g-pointer-2").show();
  }

  // 2. 搜索框
  if (!settings.showSearchBox) {
    $(".search-btn").hide();
  } else {
    $(".search-btn").show();
  }

  // 3. 加载动画
  if (!settings.loadingAnimation) {
    $("#loading-box").hide();
  } else {
    $("#loading-box").show();
  }

  // 4. 自动播放音乐（这个需要在音乐播放器加载后设置）
  if (settings.autoPlayMusic && window.musicPlayer) {
    setTimeout(() => {
      if (window.musicPlayer) {
        window.musicPlayer.play();
      }
    }, 1000);
  }

  // 5. 一言自动刷新
  if (settings.autoRefreshHitokoto) {
    // 每30秒刷新一言
    setInterval(() => {
      fetch("https://v1.hitokoto.cn?max_length=24")
        .then((response) => response.json())
        .then((data) => {
          $("#hitokoto_text").html(data.hitokoto);
          $("#from_text").html(data.from);
        })
        .catch(console.error);
    }, 30000);
  }
}

// 更新页面设置
function updatePageSettings() {
  const settings = {
    autoPlayMusic: $("#auto-play-music").is(":checked"),
    mouseEffect: $("#mouse-effect").is(":checked"),
    autoRefreshHitokoto: $("#auto-refresh-hitokoto").is(":checked"),
    showSearchBox: $("#show-search-box").is(":checked"),
    loadingAnimation: $("#loading-animation").is(":checked")
  };

  setPageSettings(settings);
  applyPageSettings(settings);

  // 使用新的透明Toast（确保Toast.js已加载）
  if (typeof Toast !== 'undefined') {
    Toast.success("页面设置已保存", {
      duration: 2000,
      position: 'topRight',
      icon: 'fa-solid fa-gear',
      iconColor: '#2ecc71'
    });
  } else {
    // 如果Toast未加载，回退到iziToast
    iziToast.show({
      icon: "fa-solid fa-gear",
      message: "页面设置已保存",
      timeout: 2000,
      layout: 2,
      backgroundColor: '#2c3e50',
      theme: 'dark'
    });
  }
}

// 在现有的 $(document).ready 函数中添加
$(document).ready(function () {
  // 壁纸数据加载
  setBgImgInit();

  // 初始化页面设置
  initPageSettings();

  // 壁纸设置
  $("#wallpaper").on("click", ".set-wallpaper", function () {
    let type = $(this).val();
    changeBg(type);
    iziToast.show({
      icon: "fa-solid fa-image",
      timeout: 2500,
      message: "壁纸设置成功，刷新后生效",
    });
  });

  // 页面设置开关变化
  $(".page-settings input[type='checkbox']").on("change", function () {
    updatePageSettings();
  });
});