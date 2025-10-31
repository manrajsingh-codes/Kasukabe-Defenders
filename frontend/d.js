const socket = io("http://localhost:3333");

// ==============================
// 🏎️ F1-Style Real-Time Alert Popup
// ==============================
function showF1Alert(level, message, txHash, lossUSD) {
  const popup = document.createElement("div");
  popup.className = "f1-alert";

  let color, sound;
  if (level === "risky") {
    color = "#8B0000";
    sound = "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg";
  } else if (level === "moderate") {
    color = "#FF8C00";
    sound = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
  } else {
    color = "#228B22";
    sound = "https://actions.google.com/sounds/v1/cartoon/slide_whistle.ogg";
  }

  popup.style.cssText = `
    position: fixed;
    top: 30%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: ${color};
    color: white;
    padding: 20px 35px;
    border-radius: 20px;
    text-align: center;
    font-size: 1.3rem;
    font-weight: bold;
    z-index: 9999;
    box-shadow: 0 0 30px ${color};
    animation: zoomIn 0.3s ease, fadeOut 1s ease 4s forwards;
  `;

  popup.innerHTML = `
    🏎 <b>${level.toUpperCase()} TRANSACTION</b><br>
    ${message}<br>
    <small>Tx: ${txHash}</small><br>
    <small>Est. Loss: $${lossUSD}</small>
  `;

  document.body.appendChild(popup);
  new Audio(sound).play().catch(() => {});
  setTimeout(() => popup.remove(), 5000);
}

const style = document.createElement("style");
style.innerHTML = `
  @keyframes zoomIn { from { transform: scale(0.5) translate(-50%, -50%); opacity: 0; } to { transform: scale(1) translate(-50%, -50%); opacity: 1; } }
  @keyframes fadeOut { to { opacity: 0; transform: translate(-50%, -70%); } }
`;
document.head.appendChild(style);

// ==============================
// 🌐 Elements
// ==============================
const loadingScreen = document.getElementById("loading");
const mainContent = document.getElementById("main");
const alertFeed = document.getElementById("alertFeed");
const threatBtn = document.getElementById("threatBtn");
const bugBtn = document.getElementById("bugBtn");
const safeBtn = document.getElementById("safeBtn");

// ==============================
// 💫 Loading Screen
// ==============================
window.addEventListener("load", () => {
  console.log("🌐 Page fully loaded");
  setTimeout(() => {
    if (loadingScreen) loadingScreen.classList.add("hidden");
    if (mainContent) mainContent.classList.remove("hidden");
  }, 2000);
});

// ==============================
// 🧾 Transaction Alerts Feed
// ==============================
const alerts = [
  { type: "threat", msg: "🚨 Suspicious mempool activity detected on Tx #0xAB45" },
  { type: "bug", msg: "🪲 Smart contract gas mismatch found on Tx #0xD122" },
  { type: "safe", msg: "✅ Transaction #0xEE39 confirmed safely!" },
];

function addAlert(type, msg) {
  if (!alertFeed) return;
  if (document.querySelector(".placeholder")) alertFeed.innerHTML = "";

  const div = document.createElement("div");
  div.classList.add("alert", type);
  div.innerHTML = `<strong>${msg}</strong><br><small>${new Date().toLocaleTimeString()}</small>`;
  alertFeed.prepend(div);
}

if (threatBtn) threatBtn.onclick = () => addAlert("threat", alerts[0].msg);
if (bugBtn) bugBtn.onclick = () => addAlert("bug", alerts[1].msg);
if (safeBtn) safeBtn.onclick = () => addAlert("safe", alerts[2].msg);

setInterval(() => {
  const random = alerts[Math.floor(Math.random() * alerts.length)];
  addAlert(random.type, random.msg);
}, 6000);

// ==============================
// 💰 Crypto Prices
// ==============================
async function updateCryptoPrices() {
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd";
  try {
    const res = await fetch(url);
    const data = await res.json();
    document.querySelector("#btc .price").textContent = `$${data.bitcoin.usd.toLocaleString()}`;
    document.querySelector("#eth .price").textContent = `$${data.ethereum.usd.toLocaleString()}`;
    document.querySelector("#sol .price").textContent = `$${data.solana.usd.toLocaleString()}`;
  } catch {
    document.querySelectorAll(".price").forEach(el => (el.textContent = "Error ⚠️"));
  }
}
updateCryptoPrices();
setInterval(updateCryptoPrices, 10000);

// ==============================
// 🧠 Simulated Transactions Table
// ==============================
const txTable = document.getElementById("txTable");
function simulateTransactions() {
  if (!txTable) return;
  const txs = [
    { hash: "0xAB45...", from: "0x91E...", to: "0xBBF...", val: "0.42", status: "Safe" },
    { hash: "0xD122...", from: "0x19F...", to: "0x9E1...", val: "2.10", status: "Risk" },
    { hash: "0xEE39...", from: "0xA45...", to: "0xF8C...", val: "0.05", status: "Safe" },
  ];
  txTable.innerHTML = txs
    .map(
      (tx) => `
    <tr>
      <td>${tx.hash}</td>
      <td>${tx.from}</td>
      <td>${tx.to}</td>
      <td>${tx.val}</td>
      <td class="${tx.status === "Safe" ? "status-safe" : "status-risk"}">${tx.status}</td>
    </tr>`
    )
    .join("");
}
simulateTransactions();

// ==============================
// 🧠 Smart Contract Scan Popup
// ==============================
const scanPopup = document.querySelector(".scan-popup");
const scanNowBtn = document.getElementById("scanNow");
const cancelBtn = document.getElementById("cancelScan");
const popupTitle = document.getElementById("popupTitle");
const popupMsg = document.getElementById("popupMessage");
const f1Car = document.getElementById("f1Car");

if (scanNowBtn && scanPopup) {
  scanNowBtn.addEventListener("click", () => {
    scanPopup.classList.add("active");
    popupTitle.innerHTML = "🏎 Scanning Transaction...";
    popupMsg.innerHTML = "Analyzing mempool data, checking gas patterns...";
    scanPopup.querySelector(".popup-box").style.border = "2px solid orange";

    // Animate car
    f1Car?.classList.add("animate");

    setTimeout(() => {
      const isThreat = Math.random() > 0.5;
      if (isThreat) {
        popupTitle.innerHTML = "🚨 Threat Detected!";
        popupMsg.innerHTML = "Suspicious gas spike found — possible front-running detected.";
        scanPopup.querySelector(".popup-box").style.border = "2px solid red";
      } else {
        popupTitle.innerHTML = "✅ Safe Transaction";
        popupMsg.innerHTML = "No malicious patterns found. Transaction looks secure to proceed.";
        scanPopup.querySelector(".popup-box").style.border = "2px solid limegreen";
      }
      f1Car?.classList.remove("animate");
    }, 2500);
  });
}

if (cancelBtn) {
  cancelBtn.addEventListener("click", () => {
    scanPopup.classList.remove("active");
  });
}

// ==============================
// 🏎 Scan Transaction Popup Logic
// ==============================
const scanPopupEl = document.getElementById("scanPopup");
const scanBtn = document.getElementById("scanNow"); // your existing Scan button
const cancelPopup = document.getElementById("cancelPopup");
const startScan = document.getElementById("startScan");
const scanResult = document.getElementById("scanResult");

if (scanBtn) {
  scanBtn.addEventListener("click", () => {
    scanPopupEl.classList.add("active");
  });
}

if (cancelPopup) {
  cancelPopup.addEventListener("click", () => {
    scanPopupEl.classList.remove("active");
    scanResult.textContent = "";
  });
}

if (startScan) {
  startScan.addEventListener("click", () => {
    const txFile = document.getElementById("txFile").files[0];
    const txLink = document.getElementById("txLink").value.trim();

    scanResult.style.color = "#ffae00";
    scanResult.textContent = "🔍 Scanning transaction...";

    setTimeout(() => {
      if (txFile || txLink) {
        // fake result simulation
        const isThreat = Math.random() > 0.5;
        if (isThreat) {
          scanResult.style.color = "#ff4444";
          scanResult.textContent = "🚨 Threat detected! Suspicious gas pattern found.";
        } else {
          scanResult.style.color = "#00ff88";
          scanResult.textContent = "✅ Transaction safe. No anomalies detected.";
        }
      } else {
        scanResult.style.color = "#ccc";
        scanResult.textContent = "⚠️ Please upload a file or paste a link first.";
      }
    }, 2500);
  });
}
// ==============================
// ⚙️ POPUP LOGIC
// ==============================
function openPopup(id) {
  document.getElementById(id).classList.add("active");
}
function closePopup(id) {
  document.getElementById(id).classList.remove("active");
}

// Attach popups to buttons
document.getElementById("bugBtn").addEventListener("click", () => {
  openPopup("smartBugPopup");
});
document.getElementById("threatBtn").addEventListener("click", () => {
  openPopup("detectThreatPopup");
});
document.getElementById("safeBtn").addEventListener("click", () => {
  openPopup("markSafePopup");
});

// ----- Popup core -----
function openPopup(id) {
  const popup = document.getElementById(id);
  if (popup) popup.classList.add("active");
}

function closePopup(id) {
  const popup = document.getElementById(id);
  if (popup) popup.classList.remove("active");
}

// ----- Button bindings -----
document.getElementById("scanBtn").onclick = () => openPopup("scanTxPopup");
document.getElementById("realtimeBtn").onclick = () => openPopup("realtimePopup");
document.getElementById("reportBtn").onclick = () => openPopup("analyticsPopup");

// Optional demo feed
setInterval(() => {
  const feed = document.getElementById("alertFeedBox");
  if (feed) {
    const div = document.createElement("div");
    div.className = "popup-item";
    div.textContent = "⚡ TX #" + Math.random().toString(16).slice(2, 8);
    feed.prepend(div);
  }
}, 5000);
socket.on("mempoolAlert", (alert) => {
  console.log("📡 Incoming Alert:", alert);
  const feed = document.getElementById("alertFeed");
  const item = document.createElement("div");
  item.className = `alert-item ${alert.level}`;
  item.innerHTML = `
    <b>${alert.txHash}</b> → ${alert.message}
    <br><span>Risk: ${alert.riskScore}/100</span>
  `;
  feed.prepend(item);
});

