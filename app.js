// Gibe-Sened Sandbox App Logic
// Date: February 2026

// Farmer Profiles Database
const farmerProfiles = {
    "profile-1": {
        id: "profile-1",
        name: "Abebe Demeke",
        region: "Amhara Region, East Gojjam",
        crop: "Teff",
        area: "2.5 Hectares",
        premium: 450,
        payout: 8500,
        gps: "10.3214° N, 37.8921° E",
        wallet: "0911223344",
        faydaId: "ET-89201982-F",
        language: "Amharic",
        statement: "እኔ አበበ ደመቀ፣ በምስራቅ ጎጃም 2.5 ሄክታር ማሳ ላይ ለዘራሁት ጤፍ የሰብል መድን ገብቻለሁ። ፊርማዬ ድምፄ ነው።",
        translation: "Translation: \"I, Abebe Demeke, have purchased crop insurance for my 2.5 hectares of Teff in East Gojjam. My voice is my signature.\"",
        langCode: "am",
        mapBg: "linear-gradient(rgba(16, 185, 129, 0.4), rgba(4, 120, 87, 0.7))",
        ndwiNormal: [0.15, 0.12, 0.08, 0.11, 0.14, 0.09],
        ndviNormal: [0.55, 0.52, 0.49, 0.53, 0.57, 0.51],
        ndwiDrought: [0.05, -0.05, -0.12, -0.22, -0.31, -0.42],
        ndviDrought: [0.45, 0.38, 0.29, 0.22, 0.18, 0.12],
        timeline: ["Day 1", "Day 5", "Day 10", "Day 15", "Day 20", "Day 25"]
    },
    "profile-2": {
        id: "profile-2",
        name: "Chala Kebede",
        region: "Oromia Region, Jimma Zone",
        crop: "Coffee",
        area: "1.8 Hectares",
        premium: 950,
        payout: 18000,
        gps: "7.6667° N, 36.8333° E",
        wallet: "0922889977",
        faydaId: "ET-44021980-G",
        language: "Oromifa",
        statement: "Ani Caalaa Kabaadaa, lafa hektaara 1.8 Jimmaatti argamu irratti buna kootiif inshuraansii callaa seeneera. Sagaleen koo mallattoo kooti.",
        translation: "Translation: \"I, Chala Kebede, have entered crop insurance for my coffee on 1.8 hectares in Jimma. My voice is my signature.\"",
        langCode: "or",
        mapBg: "linear-gradient(rgba(34, 197, 94, 0.4), rgba(21, 128, 61, 0.7))",
        ndwiNormal: [0.25, 0.22, 0.19, 0.24, 0.28, 0.21],
        ndviNormal: [0.65, 0.61, 0.58, 0.63, 0.67, 0.60],
        ndwiDrought: [0.12, -0.01, -0.15, -0.26, -0.38, -0.45],
        ndviDrought: [0.55, 0.47, 0.39, 0.28, 0.21, 0.15],
        timeline: ["Day 1", "Day 5", "Day 10", "Day 15", "Day 20", "Day 25"]
    },
    "profile-3": {
        id: "profile-3",
        name: "Mulu Hailu",
        region: "Tigray Region, Kilte Awulaelo",
        crop: "Wheat",
        area: "3.0 Hectares",
        premium: 600,
        payout: 11000,
        gps: "13.6821° N, 39.6102° E",
        wallet: "0914556677",
        faydaId: "ET-10928221-A",
        language: "Amharic",
        statement: "እኔ ሙሉ ኃይሉ፣ በትግራይ 3.0 ሄክታር ማሳ ላይ ለዘራሁት ስንዴ የሰብል መድን ገብቻለሁ። ፊርማዬ ድምፄ ነው።",
        translation: "Translation: \"I, Mulu Hailu, have entered crop insurance for my wheat on 3.0 hectares in Tigray. My voice is my signature.\"",
        langCode: "am",
        mapBg: "linear-gradient(rgba(16, 185, 129, 0.3), rgba(6, 95, 70, 0.6))",
        ndwiNormal: [0.12, 0.09, 0.05, 0.08, 0.11, 0.07],
        ndviNormal: [0.52, 0.48, 0.44, 0.49, 0.53, 0.47],
        ndwiDrought: [0.02, -0.09, -0.18, -0.28, -0.39, -0.44],
        ndviDrought: [0.48, 0.40, 0.32, 0.21, 0.15, 0.10],
        timeline: ["Day 1", "Day 5", "Day 10", "Day 15", "Day 20", "Day 25"]
    }
};

// Simulation State
let currentProfile = farmerProfiles["profile-1"];
let voiceRegistered = false;
let blockchainLedger = [
    {
        blockNum: 0,
        timestamp: "2026-02-05 10:00:00",
        txCount: 1,
        hash: "0000a6e87f3b892a09c2a101fbe54620f4c0a5bcfc99b82877dd9f57912a781d",
        details: "Gibe-Sened Sandbox Smart Contract Channel Established."
    }
];
let currentPolicyId = "";
let walletBalance = 1240.50;
let satelliteChart = null;
let currentSeason = 'normal'; // 'normal' or 'drought'
let payoutStatus = 'IDLE'; // 'IDLE', 'TRIGGERED', 'PAID'

// Init App on Load
window.onload = function() {
    initChart();
    loadFarmerProfile("profile-1");
    addLogToFeed("System ready. Welcome to Gibe-Sened Sandbox Simulation.");
};

// Switch Sidebar Tabs
function switchTab(tabId) {
    // Hide all panels
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(p => p.classList.remove('active'));
    
    // Deactivate all buttons
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(n => n.classList.remove('active'));
    
    // Activate target
    document.getElementById(tabId).classList.add('active');
    
    // Set active class on menu button
    const btnId = `btn-${tabId}`;
    const targetBtn = document.getElementById(btnId);
    if (targetBtn) {
        targetBtn.classList.add('active');
    }

    addLogToFeed(`Navigated to: ${tabId.replace('tab-', '').toUpperCase()} module.`);

    // Refresh Chart.js layout when opening satellite tab
    if (tabId === 'tab-satellite' && satelliteChart) {
        setTimeout(() => {
            satelliteChart.resize();
            satelliteChart.update();
        }, 100);
    }
}

// Load profile parameters
function loadFarmerProfile(profileKey) {
    currentProfile = farmerProfiles[profileKey];
    voiceRegistered = false;
    payoutStatus = 'IDLE';
    
    // Reset voice elements
    document.getElementById("voice-farmer-name").innerText = currentProfile.name;
    document.getElementById("voice-farmer-region").innerText = currentProfile.region;
    document.getElementById("audio-script-box").innerText = currentProfile.statement;
    document.getElementById("audio-translation-box").innerText = currentProfile.translation;
    
    // Set active tag for language
    if (currentProfile.langCode === 'am') {
        document.getElementById("lang-tag-am").classList.add("active");
        document.getElementById("lang-tag-or").classList.remove("active");
    } else {
        document.getElementById("lang-tag-am").classList.remove("active");
        document.getElementById("lang-tag-or").classList.add("active");
    }

    // Reset voice recording screen & JSON output
    document.getElementById("whisper-json-output").innerText = JSON.stringify({ "status": "AWAITING_INPUT" }, null, 2);
    document.getElementById("voice-terminal-logs").innerHTML = `<div class="log-item default">Waiting for voice signature recording trigger...</div>`;
    
    // Reset Satellite map UI
    document.getElementById("sat-gps-coords").innerText = currentProfile.gps;
    document.getElementById("sat-map-graphic").style.background = currentProfile.mapBg;
    
    // Reset satellite logs
    document.getElementById("satellite-terminal-logs").innerHTML = `<div class="log-item">[INFO] Satellite monitoring active. GPS coords: [${currentProfile.gps}]</div>`;
    
    // Reset settlement screen
    document.getElementById("telebirr-wallet-bal").innerText = walletBalance.toFixed(2);
    document.getElementById("phone-sms-alert").classList.remove("active");
    document.getElementById("telebirr-api-payload").innerText = JSON.stringify({ "status": "IDLE" }, null, 2);
    document.getElementById("settlement-terminal-logs").innerHTML = `<div class="log-item">[INFO] Telebirr Settlement engine idle. Awaiting contract triggers.</div>`;
    
    // Reset recent transactions list
    document.getElementById("telebirr-tx-list").innerHTML = `
        <div class="tx-item negative">
            <div class="tx-icon"><i class="fa-solid fa-shopping-cart"></i></div>
            <div class="tx-info">
                <span class="tx-name">Fertilizer Purchase</span>
                <span class="tx-time">22-Feb-2026</span>
            </div>
            <div class="tx-amount negative">-450.00 ETB</div>
        </div>
    `;

    // Reset Chart Data
    currentSeason = 'normal';
    updateChartData();

    addLogToFeed(`Profile loaded: ${currentProfile.name} (${currentProfile.crop} - ${currentProfile.region})`);
}

// Add system global activity logs
function addLogToFeed(text, type = "normal") {
    const feed = document.getElementById("alert-logs");
    const logLine = document.createElement("div");
    logLine.className = `log-line ${type}`;
    const timeStr = new Date().toLocaleTimeString();
    logLine.innerText = `[${timeStr}] ${text}`;
    feed.appendChild(logLine);
    feed.scrollTop = feed.scrollHeight;
}

// Simulated Voice-Register Sequence
function startVoiceRegistration() {
    if (voiceRegistered) {
        addLogToFeed("Voice is already registered for this profile.", "success");
        return;
    }

    const visualizer = document.getElementById("visualizer-bars");
    const logContainer = document.getElementById("voice-terminal-logs");
    const btn = document.getElementById("btn-record-audio");

    // Add audio visualizer class
    visualizer.classList.add("animating");
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Signature...`;

    logContainer.innerHTML = "";
    addTerminalLog(logContainer, "IVR Audio Channel Connection Established...", "incoming");
    
    setTimeout(() => {
        addTerminalLog(logContainer, `Streaming voice metadata (Format: AAC 48kHz, Location: ${currentProfile.gps})`, "incoming");
    }, 1000);

    setTimeout(() => {
        addTerminalLog(logContainer, "Querying Fayda eSignet API Gateway (Voice-Biometrics OIDC)...", "processing");
    }, 2200);

    setTimeout(() => {
        addTerminalLog(logContainer, `Fayda MATCH SUCCESS. ID Verified: ${currentProfile.faydaId}`, "verified");
    }, 3800);

    setTimeout(() => {
        addTerminalLog(logContainer, "Invoking Whisper-Large-v3 ASR Engine for transcription...", "processing");
    }, 4800);

    setTimeout(() => {
        addTerminalLog(logContainer, `Transcription verified: "${currentProfile.statement}"`, "verified");
    }, 6200);

    setTimeout(() => {
        addTerminalLog(logContainer, "Hashing voice print combined with transcribed JSON metadata...", "processing");
        
        // Finalize transaction
        const mockVoiceHash = sha256(currentProfile.statement + currentProfile.faydaId + Date.now().toString());
        currentPolicyId = "POL-" + mockVoiceHash.slice(0, 8).toUpperCase();
        
        const intentObj = {
            "policy_id": currentPolicyId,
            "farmer_identity": {
                "fullname": currentProfile.name,
                "fayda_national_id": currentProfile.faydaId,
                "voice_biometrics_hash": mockVoiceHash.slice(0, 32)
            },
            "contract_criteria": {
                "insured_crop": currentProfile.crop,
                "hectares": parseFloat(currentProfile.area),
                "region": currentProfile.region,
                "gps_coordinates": currentProfile.gps
            },
            "payout_trigger": {
                "index": "NDWI",
                "drought_threshold": -0.2,
                "minimum_drought_days": 14
            },
            "financials": {
                "premium_etb": currentProfile.premium,
                "payout_etb": currentProfile.payout,
                "telebirr_wallet_target": currentProfile.wallet
            },
            "ledger_status": "SIGNED_VERBAL_LEDGER_MUTED"
        };
        
        document.getElementById("whisper-json-output").innerText = JSON.stringify(intentObj, null, 2);
        
        // Add to Hyperledger Blockchain
        mintBlock(intentObj);
        
        // Cleanup UI
        visualizer.classList.remove("animating");
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-check"></i> Voice Recorded & Hashed`;
        voiceRegistered = true;
        
        addLogToFeed(`Smart parametric policy created: ${currentPolicyId}`, "success");
    }, 7500);
}

// helper terminal log insertion
function addTerminalLog(container, text, className) {
    const div = document.createElement("div");
    div.className = `log-item ${className}`;
    const symbol = className === "verified" ? "✓" : className === "incoming" ? "➜" : "⚙";
    div.innerText = `[${symbol}] ${text}`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

// Mint Hyperledger Block
function mintBlock(intent) {
    const blockNum = blockchainLedger.length;
    const prevBlock = blockchainLedger[blockNum - 1];
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    
    // Hash block contents
    const rawData = JSON.stringify(intent) + prevBlock.hash;
    const blockHash = sha256(rawData);
    
    const newBlock = {
        blockNum: blockNum,
        timestamp: timestamp,
        txCount: 1,
        hash: blockHash,
        details: `Policy registered under ID ${intent.policy_id}. Fayda Voice Signature binding complete.`
    };
    
    blockchainLedger.push(newBlock);
    
    // Render blocks in UI
    renderBlocks();
}

function renderBlocks() {
    const timeline = document.getElementById("blockchain-timeline");
    // Clear dynamic blocks (keep genesis #0 unless resetting, but genesis is hardcoded, so let's rebuild all)
    timeline.innerHTML = "";
    
    // Render in reverse chronological order
    for (let i = blockchainLedger.length - 1; i >= 0; i--) {
        const blk = blockchainLedger[i];
        const isPayout = blk.details.includes("PAID") || blk.details.includes("payout");
        const blockClass = isPayout ? "block-card active-payout" : blk.blockNum === 0 ? "block-card genesis" : "block-card";
        
        timeline.innerHTML += `
            <div class="${blockClass}">
                <div class="block-num">Block #${blk.blockNum}</div>
                <div class="block-meta">
                    <span><i class="fa-regular fa-clock"></i> ${blk.timestamp}</span>
                    <span>Tx Count: ${blk.txCount}</span>
                </div>
                <div class="block-hash">
                    Hash: <code class="hash-code">${blk.hash}</code>
                </div>
                <div class="block-details">
                    ${blk.details}
                </div>
            </div>
        `;
    }
}

// Chart.js implementation for NDVI/NDWI satellite simulation
function initChart() {
    const ctx = document.getElementById('satelliteChart').getContext('2d');
    satelliteChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: currentProfile.timeline,
            datasets: [
                {
                    label: 'NDVI (Vegetation Index)',
                    data: currentProfile.ndviNormal,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.3,
                    yAxisID: 'y'
                },
                {
                    label: 'NDWI (Moisture Index)',
                    data: currentProfile.ndwiNormal,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderDash: [5, 5],
                    tension: 0.3,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' },
                    title: { display: true, text: 'NDVI Values (Health)', color: '#10b981' }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: { drawOnChartArea: false },
                    ticks: { color: '#94a3b8' },
                    title: { display: true, text: 'NDWI Values (Water)', color: '#3b82f6' }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#f1f5f9' }
                }
            }
        }
    });
}

// Update chart datasets when switching weather profiles
function updateChartData() {
    if (!satelliteChart) return;
    
    const ndviData = currentSeason === 'normal' ? currentProfile.ndviNormal : currentProfile.ndviDrought;
    const ndwiData = currentSeason === 'normal' ? currentProfile.ndwiNormal : currentProfile.ndwiDrought;
    
    satelliteChart.data.datasets[0].data = ndviData;
    satelliteChart.data.datasets[1].data = ndwiData;
    
    satelliteChart.update();
}

// Simulate Weather Seasons
function simulateWeatherSeason(season) {
    currentSeason = season;
    updateChartData();
    
    const logs = document.getElementById("satellite-terminal-logs");
    logs.innerHTML = "";
    
    addTerminalLog(logs, `Satellite Command: Re-evaluating moisture records (Timeline: ${currentProfile.timeline.join(', ')})`, "incoming");
    
    if (season === 'normal') {
        addLogToFeed(`Simulating standard rainfall conditions for ${currentProfile.name}.`);
        setTimeout(() => {
            addTerminalLog(logs, `Copernicus Sentinel-2 API: Query Successful. Tile 37PFT.`, "processing");
        }, 800);
        setTimeout(() => {
            addTerminalLog(logs, `NDWI: Average ${currentProfile.ndwiNormal[5]} (Optimal soil hydration). No action required.`, "verified");
        }, 1600);
    } else {
        // Drought simulation
        addLogToFeed(`Simulating dry season drought patterns for ${currentProfile.name}.`, "danger");
        
        if (!voiceRegistered) {
            setTimeout(() => {
                addTerminalLog(logs, `ALERT: NDWI dropped below threshold of -0.2 (Day 15-25: ${currentProfile.ndwiDrought[4]}, ${currentProfile.ndwiDrought[5]}).`, "processing");
            }, 800);
            setTimeout(() => {
                addTerminalLog(logs, `Ledger Check: Failed. No registered policy found for active coordinates: [${currentProfile.gps}]. Check Voice Registration tab.`, "processing");
            }, 1800);
            return;
        }

        // Policy is registered! Simulate automated contract execution
        setTimeout(() => {
            addTerminalLog(logs, `Copernicus Sentinel-2: Querying coordinates [${currentProfile.gps}]`, "incoming");
        }, 600);

        setTimeout(() => {
            addTerminalLog(logs, `NDVI dropped to ${currentProfile.ndviDrought[5]} (severe vegetation degradation).`, "processing");
            addTerminalLog(logs, `NDWI water moisture index dropped to ${currentProfile.ndwiDrought[5]} (< -0.2 drought threshold).`, "processing");
        }, 1500);

        setTimeout(() => {
            addTerminalLog(logs, `CRITICAL: Drought pattern verified consecutively for 14+ days.`, "processing");
        }, 2500);

        setTimeout(() => {
            addTerminalLog(logs, `Querying Hyperledger fabric ledger channel for policy ID: ${currentPolicyId}`, "processing");
        }, 3400);

        setTimeout(() => {
            addTerminalLog(logs, `Smart Contract: Policy found. Rules evaluation: TRUE (Claim Triggered).`, "verified");
            addTerminalLog(logs, `Generating Gibe-Agent cryptographic oracle signature for payout authorization...`, "processing");
        }, 4400);

        setTimeout(() => {
            addTerminalLog(logs, `Broadcasting signed trigger payload to private channel. Payout confirmed.`, "verified");
            
            // Execute Telebirr integration and mint settlement block
            triggerTelebirrPayout();
        }, 5500);
    }
}

// Settlement / Payout Simulation
function triggerTelebirrPayout() {
    if (payoutStatus !== 'IDLE') return;
    payoutStatus = 'TRIGGERED';
    
    addLogToFeed(`Hyperledger Smart Contract executed payout instruction for ${currentProfile.name}.`, "success");
    
    // Switch or prepare terminal outputs on Settlement Tab
    const logs = document.getElementById("settlement-terminal-logs");
    logs.innerHTML = "";
    
    addTerminalLog(logs, `Settlement Engine: Received secure payout signal from Hyperledger Fabric Oracle.`, "incoming");
    
    setTimeout(() => {
        addTerminalLog(logs, `Resolving payout gateway: Telebirr Business Platform.`, "processing");
    }, 1000);

    const apiPayload = {
        "partner_id": "GIBE_SENED_INSURANCE",
        "app_id": "GIBE-PARAMETRIC-APP",
        "timestamp": Date.now(),
        "method": "telebirr.api.payment.disburse",
        "biz_content": {
            "out_trade_no": "TX-DISB-" + sha256(currentPolicyId + Date.now().toString()).slice(0, 10).toUpperCase(),
            "receiver_identity": currentProfile.wallet,
            "receiver_fayda_id": currentProfile.faydaId,
            "amount": currentProfile.payout.toString(),
            "currency": "ETB",
            "subject": `Parametric Climate Payout - ${currentProfile.crop} crop failure`,
            "payout_rule": `Sentinel-2 NDWI Threshold Violation (< -0.2)`
        },
        "signature": "SIG_RSA_SHA256_" + sha256(currentPolicyId).slice(0, 16).toUpperCase()
    };

    setTimeout(() => {
        document.getElementById("telebirr-api-payload").innerText = JSON.stringify(apiPayload, null, 2);
        addTerminalLog(logs, `Disbursement request payload signed and POSTed to Telebirr Sandbox Gateway.`, "incoming");
    }, 2000);

    setTimeout(() => {
        const txId = "TX-TBR-" + sha256(currentPolicyId + "TX").slice(0, 10).toUpperCase();
        
        addTerminalLog(logs, `Disbursement API Success. Telebirr TxID: ${txId}`, "verified");
        
        // Mint Block #2 (Payout Block)
        const payoutBlockDetails = {
            "payout_tx_id": txId,
            "amount_etb": currentProfile.payout,
            "recipient_wallet": currentProfile.wallet,
            "trigger_source": "Gibe-Agent Oracle Sentinel-2 NDWI",
            "status": "SETTLED"
        };
        
        const blockNum = blockchainLedger.length;
        const prevBlock = blockchainLedger[blockNum - 1];
        const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
        const blockHash = sha256(JSON.stringify(payoutBlockDetails) + prevBlock.hash);
        
        blockchainLedger.push({
            blockNum: blockNum,
            timestamp: timestamp,
            txCount: 1,
            hash: blockHash,
            details: `PARAMETRIC CLAIM SETTLED. Policy ID: ${currentPolicyId}. Disbursed ${currentProfile.payout} ETB to Wallet ${currentProfile.wallet}. TxID: ${txId}`
        });
        
        renderBlocks();
        
        // Update Smartphone Screen
        const totalPayout = currentProfile.payout;
        walletBalance += totalPayout;
        document.getElementById("telebirr-wallet-bal").innerText = walletBalance.toFixed(2);
        
        // Add Tx to Telebirr phone list
        const txList = document.getElementById("telebirr-tx-list");
        txList.innerHTML = `
            <div class="tx-item">
                <div class="tx-icon"><i class="fa-solid fa-circle-dollar-to-slot"></i></div>
                <div class="tx-info">
                    <span class="tx-name">Gibe-Sened Parametric Payout</span>
                    <span class="tx-time">Today</span>
                </div>
                <div class="tx-amount">+${currentProfile.payout.toFixed(2)} ETB</div>
            </div>
            ` + txList.innerHTML;

        // Slide Down SMS Alert on Mobile Screen
        document.getElementById("notif-sms-text").innerText = `Selam ${currentProfile.name.split(' ')[0]}, satellites recorded dry conditions in your field. ${currentProfile.payout} ETB payout is sent to your wallet.`;
        document.getElementById("phone-sms-alert").classList.add("active");
        
        payoutStatus = 'PAID';
        addLogToFeed(`Automated payout completed successfully for ${currentProfile.name}. Wallet updated.`, "success");
    }, 4000);
}

// Simple client-side SHA256 helper for hash simulation
function sha256(ascii) {
    ascii = unescape(encodeURIComponent(ascii));
    function rightRotate(value, amount) {
        return (value>>>amount) | (value<<(32 - amount));
    };
    
    var mathPow = Math.pow;
    var maxWord = mathPow(2, 32);
    var lengthProperty = 'length';
    var i, j; // Used as a temporary index.

    var result = '';

    var words = [];
    var asciiLength = ascii[lengthProperty] * 8;
    
    var hash = sha256.h = sha256.h || [];
    var k = sha256.k = sha256.k || [];
    var primeCounter = k[lengthProperty];

    var isPrime = {};
    for (var factor = 2; primeCounter < 64; factor++) {
        if (!isPrime[factor]) {
            for (i = 0; i < 313; i += factor) {
                isPrime[i] = factor;
            }
            hash[primeCounter] = (mathPow(factor, .5)*maxWord)|0;
            k[primeCounter++] = (mathPow(factor, 1/3)*maxWord)|0;
        }
    }
    
    ascii += '\x80'; // Append Ƈ' bit (a 1 bit)
    while (ascii[lengthProperty] % 64 - 56) ascii += '\x00'; // Zero pad
    for (i = 0; i < ascii[lengthProperty]; i++) {
        j = ascii.charCodeAt(i);
        if (j >> 8) return; // ASCII check
        words[i >> 2] |= j << (24 - (i % 4) * 8);
    }
    words[words[lengthProperty]] = ((asciiLength / maxWord) | 0);
    words[words[lengthProperty]] = (asciiLength);
    
    // process each chunk
    for (j = 0; j < words[lengthProperty];) {
        var w = words.slice(j, j += 16); // The next 16 words
        var oldHash = hash.slice(0);
        
        hash = hash.slice(0, 8);
        
        for (i = 0; i < 64; i++) {
            var w15 = w[i - 15], w2 = w[i - 2];

            // Expand the first 16 words into the remaining 48 words w[16..63] of the message schedule array
            var a = hash[0], e = hash[4];
            var temp1 = hash[7]
                + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) // S1
                + ((e & hash[5]) ^ (~e & hash[6])) // ch
                + k[i]
                // Expand the message schedule if needed
                + (w[i] = (i < 16 ? w[i] : (
                        w[i - 16]
                        + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) // s0
                        + w[i - 7]
                        + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10)) // s1
                    ) | 0
                ));
            
            var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) // S0
                + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2])); // maj
            
            hash = [(temp1 + temp2)|0].concat(hash); // We do not need all 8 words, they will overflow anyway
            hash[4] = (hash[4] + temp1)|0;
        }
        
        for (i = 0; i < 8; i++) {
            hash[i] = (hash[i] + oldHash[i])|0;
        }
    }
    
    for (i = 0; i < 8; i++) {
        for (j = 3; j + 1; j--) {
            var b = (hash[i] >> (j * 8)) & 255;
            result += ((b < 16) ? '0' : '') + b.toString(16);
        }
    }
    return result;
};
