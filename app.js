let currentSymbol = "BTCUSDT";
let currentPrice = 0;
let currentMarket = 'crypto'; 

// 1. DATA PAIR LENGKAP
function generatePairs() {
    const cryptoList = [
        {s:"BTC",n:"Bitcoin",img:"https://assets.coingecko.com/coins/images/1/small/bitcoin.png"},
        {s:"ETH",n:"Ethereum",img:"https://assets.coingecko.com/coins/images/279/small/ethereum.png"},
        {s:"BNB",n:"Binance Coin",img:"https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png"},
        {s:"SOL",n:"Solana",img:"https://assets.coingecko.com/coins/images/4128/small/solana.png"},
        {s:"XRP",n:"Ripple",img:"https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png"},
        {s:"ADA",n:"Cardano",img:"https://assets.coingecko.com/coins/images/975/small/cardano.png"},
        {s:"AVAX",n:"Avalanche",img:"https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png"},
        {s:"DOGE",n:"Dogecoin",img:"https://assets.coingecko.com/coins/images/5/small/dogecoin.png"},
        {s:"DOT",n:"Polkadot",img:"https://assets.coingecko.com/coins/images/12171/small/polkadot.png"},
        {s:"TRX",n:"TRON",img:"https://assets.coingecko.com/coins/images/1094/small/tron-logo.png"},
        {s:"LINK",n:"Chainlink",img:"https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png"},
        {s:"MATIC",n:"Polygon",img:"https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png"},
        {s:"LTC",n:"Litecoin",img:"https://assets.coingecko.com/coins/images/2/small/litecoin.png"},
        {s:"NEAR",n:"Near Protocol",img:"https://assets.coingecko.com/coins/images/10365/small/near.jpg"},
        {s:"UNI",n:"Uniswap",img:"https://assets.coingecko.com/coins/images/12504/small/uniswap-uni.png"}
    ];
    let cryptoPairs = cryptoList.map(c => ({ symbol: c.s + "USDT", name: c.s + " / USD", img: c.img }));

    return {
        crypto: cryptoPairs,
        forex: [
            { symbol: "EURUSD", name: "EUR / USD", img: "https://flagcdn.com/w80/eu.png", basePrice: 1.0850 },
            { symbol: "GBPUSD", name: "GBP / USD", img: "https://flagcdn.com/w80/gb.png", basePrice: 1.2650 },
            { symbol: "USDJPY", name: "USD / JPY", img: "https://flagcdn.com/w80/jp.png", basePrice: 149.50 },
            { symbol: "AUDUSD", name: "AUD / USD", img: "https://flagcdn.com/w80/au.png", basePrice: 0.6550 },
            { symbol: "USDCAD", name: "USD / CAD", img: "https://flagcdn.com/w80/ca.png", basePrice: 1.3550 },
            { symbol: "USDCHF", name: "USD / CHF", img: "https://flagcdn.com/w80/ch.png", basePrice: 0.8850 },
            { symbol: "NZDUSD", name: "NZD / USD", img: "https://flagcdn.com/w80/nz.png", basePrice: 0.6150 },
            { symbol: "EURGBP", name: "EUR / GBP", img: "https://flagcdn.com/w80/eu.png", basePrice: 0.8550 },
            { symbol: "EURJPY", name: "EUR / JPY", img: "https://flagcdn.com/w80/eu.png", basePrice: 162.00 },
            { symbol: "GBPJPY", name: "GBP / JPY", img: "https://flagcdn.com/w80/gb.png", basePrice: 189.00 }
        ],
        commodities: [
            { symbol: "XAUUSD", name: "Gold / USD", img: "https://cdn-icons-png.flaticon.com/512/2697/2697397.png", basePrice: 2150.00 },
            { symbol: "XAGUSD", name: "Silver / USD", img: "https://cdn-icons-png.flaticon.com/512/2697/2697420.png", basePrice: 25.00 },
            { symbol: "USOIL", name: "Crude Oil", img: "https://cdn-icons-png.flaticon.com/512/2933/2933255.png", basePrice: 78.50 },
            { symbol: "UKOIL", name: "Brent Oil", img: "https://cdn-icons-png.flaticon.com/512/2933/2933255.png", basePrice: 82.00 },
            { symbol: "NATGAS", name: "Natural Gas", img: "https://cdn-icons-png.flaticon.com/512/2933/2933255.png", basePrice: 1.75 }
        ],
        stocks: [
            { symbol: "AAPL", name: "Apple Inc.", img: "https://logo.clearbit.com/apple.com", basePrice: 338.46 },
            { symbol: "TSLA", name: "Tesla Inc.", img: "https://logo.clearbit.com/tesla.com", basePrice: 349.10 },
            { symbol: "NVDA", name: "NVIDIA Corp", img: "https://logo.clearbit.com/nvidia.com", basePrice: 127.40 },
            { symbol: "MSFT", name: "Microsoft Corp", img: "https://logo.clearbit.com/microsoft.com", basePrice: 420.00 },
            { symbol: "AMZN", name: "Amazon.com", img: "https://logo.clearbit.com/amazon.com", basePrice: 178.00 },
            { symbol: "GOOGL", name: "Alphabet Inc", img: "https://logo.clearbit.com/google.com", basePrice: 150.00 },
            { symbol: "META", name: "Meta Platforms", img: "https://logo.clearbit.com/meta.com", basePrice: 500.00 },
            { symbol: "NFLX", name: "Netflix Inc", img: "https://logo.clearbit.com/netflix.com", basePrice: 600.00 }
        ]
    };
}

const marketData = generatePairs();
let simulatedPrices = {};

// 2. NEWS
async function fetchNews() {
    const container = document.getElementById('news-container');
    try {
        const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.investing.com/rss/news_25.rss');
        const data = await response.json();
        container.innerHTML = '';
        if(data.items && data.items.length > 0) {
            data.items.slice(0, 5).forEach(news => {
                container.innerHTML += `<div class="news-card"><b>MARKET</b>${news.title}</div>`;
            });
        } else { throw new Error("Kosong"); }
    } catch (error) {
        container.innerHTML = `
            <div class="news-card"><b>NFP</b> Data Non-Farm Payroll AS dirilis minggu ini.</div>
            <div class="news-card"><b>INFLASI</b> Angka CPI terbaru menunjukkan penurunan.</div>
        `;
    }
}

// 3. NAVIGASI
function initTabs() {
    const container = document.getElementById('market-tabs-container');
    const categories = [
        { id: 'crypto', label: 'Crypto' },
        { id: 'forex', label: 'Forex' },
        { id: 'commodities', label: 'Komoditas' },
        { id: 'stocks', label: 'Saham' }
    ];
    container.innerHTML = '';
    categories.forEach((cat, index) => {
        const btn = document.createElement('button');
        btn.innerText = cat.label;
        if(index === 0) btn.classList.add('active');
        btn.onclick = () => filterMarket(cat.id, btn);
        container.appendChild(btn);
    });
}

function switchTab(tabName, element) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
        tab.classList.remove('active');
    });
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));

    const activeTab = document.getElementById('tab-' + tabName);
    if (tabName === 'quant') activeTab.style.display = 'flex';
    else activeTab.style.display = 'block';

    activeTab.classList.add('active');
    element.classList.add('active');
}

function filterMarket(market, btnElement) {
    currentMarket = market;
    document.querySelectorAll('.market-tabs button').forEach(btn => btn.classList.remove('active'));
    if(btnElement) btnElement.classList.add('active');
    renderWatchlist();
}

// 4. HARGA
function renderWatchlist() {
    const container = document.getElementById('watchlist-container');
    const searchQuery = document.getElementById('search-input').value.toLowerCase();
    container.innerHTML = '';

    const pairs = marketData[currentMarket] || [];
    const filteredPairs = pairs.filter(p =>
        p.symbol.toLowerCase().includes(searchQuery) ||
        p.name.toLowerCase().includes(searchQuery)
    );

    if (filteredPairs.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:20px; color:#8a8f99;">Pair tidak ditemukan.</div>';
        return;
    }

    filteredPairs.forEach(pair => {
        const iconHTML = pair.img ?
            `<img src="${pair.img}" class="icon-img" alt="${pair.symbol}" onerror="this.style.display='none'">` :
            `<div class="icon-text" style="background:#2962ff; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center;">${pair.symbol[0]}</div>`;

        container.innerHTML += `
            <div class="list-item" id="item-${pair.symbol}" onclick="pilihPair('${pair.symbol}', '${pair.name}')">
                <div class="item-left">
                    ${iconHTML}
                    <div><b style="font-size:15px; color:#fff">${pair.symbol}</b><br><small style="color:#8a8f99; font-size:12px">${pair.name}</small></div>
                </div>
                <div class="item-right">
                    <div class="price" id="price-${pair.symbol}">Memuat...</div>
                    <div class="change-pill" id="change-${pair.symbol}">...</div>
                </div>
            </div>
        `;

        if (pair.basePrice && !simulatedPrices[pair.symbol]) {
            simulatedPrices[pair.symbol] = pair.basePrice;
        }
    });

    fetchPrices();
}

function cariPair() { renderWatchlist(); }

async function fetchPrices() {
    if (currentMarket === 'crypto') {
        try {
            const response = await fetch('https://api.binance.com/api/v3/ticker/24hr');
            const data = await response.json();
            (marketData.crypto || []).forEach(pair => {
                const coinData = data.find(item => item.symbol === pair.symbol);
                if (coinData) {
                    const price = parseFloat(coinData.lastPrice);
                    const change = parseFloat(coinData.priceChangePercent);
                    updatePriceUI(pair.symbol, price, change);
                    if(pair.symbol === currentSymbol) currentPrice = price;
                }
            });
        } catch (error) { console.error(error); }
    } else {
        (marketData[currentMarket] || []).forEach(pair => {
            let decimals = 2;
            if (currentMarket === 'forex') decimals = pair.symbol.includes('JPY') ? 2 : 4;
            const fluctuation = (Math.random() - 0.48) * (simulatedPrices[pair.symbol] * 0.0005);
            simulatedPrices[pair.symbol] += fluctuation;
            const price = simulatedPrices[pair.symbol];
            const change = ((price - pair.basePrice) / pair.basePrice) * 100;
            updatePriceUI(pair.symbol, price, change, decimals);
            if(pair.symbol === currentSymbol) currentPrice = price;
        });
    }
}

function updatePriceUI(symbol, price, change, decimals = 2) {
    const priceEl = document.getElementById(`price-${symbol}`);
    const changeEl = document.getElementById(`change-${symbol}`);
    if (priceEl) {
        let priceStr = (symbol === 'DOGEUSDT') ? price.toFixed(4) : price.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
        priceEl.innerText = priceStr;
        const isGreen = change >= 0;
        changeEl.innerText = `${isGreen ? '▲' : '▼'} ${Math.abs(change).toFixed(2)}%`;
        changeEl.className = `change-pill ${isGreen ? 'pill-green' : 'pill-red'}`;
    }
}

function pilihPair(symbol, name) {
    currentSymbol = symbol;
    const priceText = document.getElementById(`price-${symbol}`).innerText.replace(/,/g, '');
    currentPrice = parseFloat(priceText) || 0;

    switchTab('quant', document.querySelectorAll('.nav-item')[1]);

    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML += `
        <div class="message ai">
            <div class="ai-name">Sistem</div>
            Anda memilih <b>${name}</b> di harga <b>${currentPrice}</b>.
        </div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}

// 5. AI BENERAN (KEYLESSAI)
async function kirimPesanAI() {
    const input = document.getElementById('chat-input');
    const text = input.value;
    if (!text) return;

    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML += `<div class="message user">${text}</div>`;
    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    const loadingId = 'loading-' + Date.now();
    chatBox.innerHTML += `<div class="message ai" id="${loadingId}"><div class="ai-name">Nexa AI</div><span class="dots">Menganalisa</span></div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const systemPrompt = `Kamu Nexa, AI Trading pintar & ramah. Aset: ${currentSymbol} (Harga: ${currentPrice}). User: "${text}". Jika ngobrol balas ramah. Jika minta setup, beri saran Entry/SL/TP.`;

        // Menembak ke KeylessAI (Gateway gratis ke Pollinations)
        const response = await fetch('https://keylessai.thryx.workers.dev/v1/chat/completions', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "gpt-4o", // Akan dialihkan ke model gratis
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: text }
                ]
            })
        });

        const data = await response.json();
        document.getElementById(loadingId).remove();

        if (data.choices && data.choices[0].message.content) {
            let aiText = data.choices[0].message.content;
            chatBox.innerHTML += `<div class="message ai"><div class="ai-name">Nexa AI</div>${aiText}</div>`;
        } else {
            let err = data.error ? (data.error.message || JSON.stringify(data.error)) : "Error API";
            chatBox.innerHTML += `<div class="message ai" style="color:#f23645;">Error: ${err}</div>`;
        }
    } catch (error) {
        document.getElementById(loadingId).remove();
        chatBox.innerHTML += `<div class="message ai" style="color:#f23645;">Koneksi Error: ${error.message}</div>`;
    }
    chatBox.scrollTop = chatBox.scrollHeight;
}

// 6. MENU BAWAH
function bukaSubMenu(menuId) {
    document.querySelectorAll('.sub-page').forEach(page => page.classList.remove('active'));
    document.getElementById(menuId).classList.add('active');
}
function tutupSubMenu() {
    document.querySelectorAll('.sub-page').forEach(page => page.classList.remove('active'));
}
function toggleNotif(element) {
    const toggle = element.querySelector('.toggle');
    toggle.classList.toggle('active');
}

// 7. JALANKAN
initTabs();
renderWatchlist();
fetchNews();
setTimeout(fetchPrices, 500);
setInterval(fetchPrices, 2000);