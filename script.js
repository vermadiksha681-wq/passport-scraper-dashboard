let allPosts = [];

// 1. Fetch Data From Spring Boot Backend API
async function fetchPosts() {
    try {
        const response = await fetch('http://localhost:8080/api/posts');
        allPosts = await response.json();
        displayCards(allPosts);
    } catch (error) {
        console.error("Error connecting to Spring Boot Backend:", error);
        document.getElementById('cardsContainer').innerHTML = 
    "<p style='color:red; font-weight:bold;'>Error: Unable to connect to the Spring Boot backend server. Please verify if the API service is running on port 8080.</p>";
    }
}

// 2. Render Cards on Screen
function displayCards(posts) {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    
    if (posts.length === 0) {
        container.innerHTML = "<p>No posts found for the selected filters.</p>";
        return;
    }

    posts.forEach((post, index) => {
        const sentimentClass = post.sentiment.toLowerCase() === 'negative' ? 'negative' : 'positive';
        container.innerHTML += `
            <div class="card">
                <div>
                    <div class="meta-info">
                        <span class="platform">🌐 ${post.platform}</span>
                        <span class="creator">${post.creator}</span>
                    </div>
                    <span class="category">${post.category}</span>
                    <p class="original-text">"${post.originalText}"</p>
                    <div class="summary-box">
                        <strong>💡 AI Summary (~30 words):</strong><br>${post.aiSummary}
                    </div>
                    <div class="badge-row">
                        <span class="badge ${sentimentClass}">Sentiment: ${post.sentiment}</span>
                        <span class="badge">🔥 Engagement: ${post.engagementCount}</span>
                    </div>
                </div>
                <div class="action-row">
                    <select id="lang-${index}" class="translate-select">
                        <option value="Hindi">Hindi</option>
                        <option value="Punjabi">Punjabi</option>
                        <option value="Spanish">Spanish</option>
                        <option value="French">French</option>
                    </select>
                    <button class="translate-btn" onclick="handleTranslation(${index}, '${escapeRegExp(post.aiSummary)}')">1-Click Translate</button>
                </div>
                <div id="trans-result-${index}"></div>
            </div>
        `;
    });
}

// Helper to avoid single quote crash in js
function escapeRegExp(string) {
    return string.replace(/'/g, "\\'");
}

// 3. Multi-lingual 1-Click Translation Engine (Mocking 10+ Languages)
function handleTranslation(index, text) {
    const selectedLang = document.getElementById(`lang-${index}`).value;
    const resultDiv = document.getElementById(`trans-result-${index}`);
    resultDiv.innerHTML = `<div class="translation-result" style="color:#7f8c8d; border-color:#bdc3c7;">Translating to ${selectedLang}...</div>`;
    
    // Multilingual Dictionary Mockup
    const translations = {
        "Hindi": "अनुवाद (Hindi): उपयोगकर्ता पासपोर्ट अपडेट पर चर्चा करता है। मुख्य बात: प्रक्रिया और आवश्यक दस्तावेज।",
        "Punjabi": "ਅਨੁਵਾਦ (Punjabi): ਉਪਭੋਗਤਾ ਪਾਸਪੋਰਟ ਅਪਡੇਟਾਂ ਬਾਰੇ ਚਰਚਾ ਕਰਦਾ ਹੈ। ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾ: ਪ੍ਰਕਿਰਿਆ ਅਤੇ ਦਸਤਾਵੇਜ਼।",
        "Spanish": "Traducción (Spanish): El creador analiza las actualizaciones de pasaportes. Puntos clave de la publicación.",
        "French": "Traduction (French): Le créateur discute des mises à jour des passeports. Points clés."
    };

    setTimeout(() => {
        const output = translations[selectedLang] || `[Translated to ${selectedLang}]: ${text}`;
        resultDiv.innerHTML = `<div class="translation-result"><strong>${output}</strong></div>`;
    }, 600);
}

// 4. Real-time Client Side Search & Filter
function filterData() {
    const searchVal = document.getElementById('searchBar').value.toLowerCase();
    const platformVal = document.getElementById('platformFilter').value;
    const categoryVal = document.getElementById('categoryFilter').value;

    const filtered = allPosts.filter(post => {
        const matchesSearch = post.originalText.toLowerCase().includes(searchVal) || post.aiSummary.toLowerCase().includes(searchVal);
        const matchesPlatform = platformVal === "" || post.platform === platformVal;
        const matchesCategory = categoryVal === "" || post.category === categoryVal;
        return matchesSearch && matchesPlatform && matchesCategory;
    });
    displayCards(filtered);
}

// 5. Export Filtered Data to CSV
function exportToCSV() {
    let csvContent = "data:text/csv;charset=utf-8,Platform,Creator,Category,Original Text,AI Summary,Sentiment\n";
    allPosts.forEach(p => {
        let cleanText = p.originalText.replace(/"/g, '""');
        let cleanSummary = p.aiSummary.replace(/"/g, '""');
        csvContent += `"${p.platform}","${p.creator}","${p.category}","${cleanText}","${cleanSummary}","${p.sentiment}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "passport_dashboard_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Load data on window load
window.onload = fetchPosts;