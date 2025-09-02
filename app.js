// Contoh data dummy (karena keterbatasan tanpa server, API real perlu backend/proxy)
// Di versi nyata: fetch data dari Binance API (klines + volume + harga + indikator)
document.getElementById('scanBtn').addEventListener('click', runScan);

function runScan() {
  const tbody = document.querySelector('#resultTable tbody');
  tbody.innerHTML = "";

  // Data dummy untuk demo: BTCUSDT di atas, lalu XRPUSDT, ETHUSDT
  const data = [
    {
      pair: "BTCUSDT",
      harga: 58750,
      sinyal: "LONG",
      confidence: 9,
      tp1: 59900,
      tp2: 61200,
      tp3: 62800,
      sl: 57600,
      alasan: "BTCUSDT menembus MA50 dan MA200 (golden cross) dengan volume tinggi. RSI berada di area netral mengarah bullish, Fibonacci 0.618 bertahan sebagai support kuat. Kondisi ini mendukung sinyal LONG dengan potensi kenaikan lanjutan."
    },
    {
      pair: "XRPUSDT",
      harga: 0.62,
      sinyal: "SHORT",
      confidence: 7,
      tp1: 0.59,
      tp2: 0.55,
      tp3: 0.52,
      sl: 0.65,
      alasan: "XRP gagal menembus resistance kuat dan muncul pola candle bearish. RSI mendekati area overbought, didukung death cross pada MA50 di bawah MA200. Volume jual meningkat sehingga mendukung terbentuknya sinyal SHORT."
    },
    {
      pair: "ETHUSDT",
      harga: 3150,
      sinyal: "LONG",
      confidence: 8,
      tp1: 3220,
      tp2: 3340,
      tp3: 3480,
      sl: 3080,
      alasan: "ETH menunjukkan tren naik stabil di atas MA50 dan MA200. RSI masih sehat di area 55–60, MACD golden cross, dan volume naik bertahap. Support terjaga pada 3100, sehingga sinyal LONG cukup kuat dengan potensi menuju resistance berikutnya."
    }
  ];

  data.forEach(item => {
    const tr = document.createElement('tr');

    // Pair + tombol TradingView
    const tdPair = document.createElement('td');
    tdPair.innerHTML = item.pair + " <a href='https://www.tradingview.com/chart/?symbol=BINANCE:" + item.pair + "' target='_blank'><button style='background:#28a745;padding:4px 8px;font-size:12px;'>TradingView</button></a>";
    tr.appendChild(tdPair);

    tr.innerHTML += `<td>${item.harga}</td>`;
    tr.innerHTML += `<td>${item.sinyal}</td>`;
    tr.innerHTML += `<td>${item.confidence}/10</td>`;
    tr.innerHTML += `<td>${item.tp1}</td>`;
    tr.innerHTML += `<td>${item.tp2}</td>`;
    tr.innerHTML += `<td>${item.tp3}</td>`;
    tr.innerHTML += `<td>${item.sl}</td>`;

    const tdDetail = document.createElement('td');
    const btnDetail = document.createElement('button');
    btnDetail.textContent = "Detail";
    btnDetail.onclick = () => showDetail(item);
    tdDetail.appendChild(btnDetail);
    tr.appendChild(tdDetail);

    tbody.appendChild(tr);
  });
}

function showDetail(item) {
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('detailContent');
  modal.style.display = "block";
  content.innerHTML = `
    <h2>${item.pair} - Sinyal ${item.sinyal}</h2>
    <p><strong>Confidence:</strong> ${item.confidence}/10</p>
    <p><strong>TP1:</strong> ${item.tp1} | <strong>TP2:</strong> ${item.tp2} | <strong>TP3:</strong> ${item.tp3}</p>
    <p><strong>Stop Loss:</strong> ${item.sl}</p>
    <p><strong>Alasan:</strong> ${item.alasan}</p>
  `;
}

document.querySelector('.close').onclick = () => {
  document.getElementById('detailModal').style.display = "none";
};
