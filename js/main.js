// main.js - Navbar 捲動與手機選單
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    if (!navbar) return;
    const offset = window.scrollY || window.pageYOffset;
    navbar.classList.toggle("scrolled", offset > 10);
  };

  window.addEventListener("scroll", onScroll);
  onScroll();

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      navList.classList.toggle("open");
    });
  }

  // 點選 nav link 時自動關閉手機選單
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navList && navList.classList.contains("open")) {
        navList.classList.remove("open");
      }
    });
  });
});
// ====== CWA 氣象署天氣 API ======
const CWA_API_KEY = "CWA-DFA7F050-4529-4E3D-9AEB-4980B5C6C69F";

// 粗略經緯度 → 縣市對應
function getCityFromLocation(lat, lon) {
    if (lat > 25) return "基隆市";
    if (lat > 24.5 && lon < 121.6) return "臺北市";
    if (lat > 24.5 && lon >= 121.6) return "新北市";
    if (lat > 24 && lon < 120.7) return "臺中市";
    if (lat > 23.5 && lon < 120.3) return "嘉義市";
    if (lat > 22.5 && lon < 120.4) return "臺南市";
    if (lat > 22.5 && lon >= 120.4) return "高雄市";
    return "臺北市";
}

// 取得天氣資料
function getWeather(city) {
    const url =
      `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-C0032-001?` +
      `Authorization=${CWA_API_KEY}&locationName=${city}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const target = data.records.location[0];

            if (!target) {
                document.getElementById("weatherBox").innerHTML = "找不到城市資料";
                return;
            }

            // 📌 正確 mapping
            const wx   = target.weatherElement[0].time[0].parameter.parameterName; // 天氣狀況
            const pop  = target.weatherElement[1].time[0].parameter.parameterName; // 降雨機率
            const minT = target.weatherElement[2].time[0].parameter.parameterName; // 最低溫
            const maxT = target.weatherElement[4].time[0].parameter.parameterName; // 最高溫

            document.getElementById("weatherLocation").innerText = `📍 ${city}`;
            document.getElementById("weatherTemp").innerText = `🌡 氣溫：${minT}°C - ${maxT}°C`;
            document.getElementById("weatherDesc").innerText = `🌥 天氣：${wx}`;
            document.getElementById("weatherRain").innerText = `🌧 降雨機率：${pop}%`;
        })
        .catch(err => {
            console.error(err);
            document.getElementById("weatherBox").innerHTML = "天氣資料載入失敗（API拒絕或資料格式變更）";
        });
}

// 取得使用者位置
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        pos => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            const city = getCityFromLocation(lat, lon);
            getWeather(city);
        },
        () => getWeather("臺北市 ")// 使用者拒絕提供位置，顯示預設城市
    );
} else {
    getWeather("臺北市");
}
// ====== 每日一句 API ======
function loadDailyQuote() {
    fetch("https://api.quotable.io/random?maxLength=50")
        .then(res => res.json())
        .then(data => {
            document.getElementById("dailyQuote").innerText = data.content;
        })
        .catch(() => {
            document.getElementById("dailyQuote").innerText = "保持前進，保持熱情。";
        });
}

loadDailyQuote();
