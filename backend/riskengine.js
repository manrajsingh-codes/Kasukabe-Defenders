// ==============================
// 🔁 Mempool Alert Simulator
// ==============================

module.exports = (io) => {
  console.log("✅ Mempool Simulator Active");

  // Send alerts every 5 seconds
  setInterval(() => {
    const alerts = [
      { level: "risky", message: "🚨 Front-run detected!", txHash: "0xAB45", estLossUSD: 210 },
      { level: "moderate", message: "⚠️ Gas price anomaly", txHash: "0x9D12", estLossUSD: 80 },
      { level: "safe", message: "✅ Transaction confirmed safely", txHash: "0xEE39", estLossUSD: 0 },
    ];
    const random = alerts[Math.floor(Math.random() * alerts.length)];
    io.emit("mempoolAlert", random);
  }, 5000);
};

