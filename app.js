// Mock Database for Trends
const mockData = {
    global: {
        top: [
            { title: "ChatGPT Advanced Voice Mode", views: "2.5M", growth: 120 },
            { title: "Solo Indie Game Dev Logs", views: "1.2M", growth: 85 },
            { title: "Faceless YouTube Channels", views: "800K", growth: 45 },
            { title: "Notion Template Setup", views: "500K", growth: 30 }
        ],
        underground: [
            { title: "AI Generated Anime Shorts", views: "15K", growth: 450 },
            { title: "Locally Run LLMs Tutorial", views: "8K", growth: 320 },
            { title: "Niche Newsletter Mastery", views: "5K", growth: 280 }
        ]
    },
    pakistan: {
        top: [
            { title: "Freelancing Tips 2026", views: "300K", growth: 95 },
            { title: "Cricket World Cup Highlights", views: "1.5M", growth: 110 },
            { title: "E-commerce & Shopify Local", views: "150K", growth: 60 },
            { title: "Tech Reviews (Urdu)", views: "400K", growth: 40 }
        ],
        underground: [
            { title: "AI Tools for Students (Urdu)", views: "12K", growth: 300 },
            { title: "Podcasting Setup Budget", views: "6K", growth: 250 },
            { title: "Remote Work Taxation", views: "4K", growth: 190 }
        ]
    },
    india: {
        top: [
            { title: "Stock Market Trading Live", views: "1.2M", growth: 80 },
            { title: "Tech Unboxing (Hindi)", views: "2M", growth: 50 },
            { title: "Personal Finance & SIP", views: "800K", growth: 65 },
            { title: "AI Video Editing Tricks", views: "500K", growth: 150 }
        ],
        underground: [
            { title: "SaaS Development from Scratch", views: "18K", growth: 350 },
            { title: "Hyper-Local Food Vlogging", views: "20K", growth: 220 },
            { title: "Indie Music Production", views: "10K", growth: 180 }
        ]
    },
    us: {
        top: [
            { title: "Tech Startup Drama", views: "3M", growth: 140 },
            { title: "Minimalist Desk Setups", views: "900K", growth: 40 },
            { title: "Coding Interview Prep", views: "600K", growth: 55 },
            { title: "SaaS Marketing Strategies", views: "400K", growth: 70 }
        ],
        underground: [
            { title: "Micro-SaaS Solopreneur", views: "14K", growth: 410 },
            { title: "Hardware Hacking DIY", views: "9K", growth: 290 },
            { title: "AI Agents Workflows", views: "25K", growth: 550 }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // 1. Topic Analyzer Logic
    const analyzeBtn = document.getElementById('analyzeBtn');
    const topicInput = document.getElementById('topicInput');
    const resultsPanel = document.getElementById('analyzerResults');
    const scoreCirclePath = document.getElementById('scoreCirclePath');
    const scoreText = document.getElementById('scoreText');
    const resultTopicName = document.getElementById('resultTopicName');

    analyzeBtn.addEventListener('click', () => {
        const topic = topicInput.value.trim();
        if (!topic) return;

        // Simulate processing state
        analyzeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';
        analyzeBtn.disabled = true;

        setTimeout(() => {
            // Generate random score between 40 and 99
            const randomScore = Math.floor(Math.random() * (99 - 40 + 1)) + 40;

            // Set Color based on score
            let color = '#ef4444'; // Red for low
            let categoryText = "Low Potential";
            let recommendationText = "Highly saturated or declining interest. Proceed with caution.";

            if (randomScore > 75) {
                color = '#10b981'; // Green for high
                categoryText = "Viral Potential";
                recommendationText = "This topic is rapidly gaining traction. Ideal for explainer videos or step-by-step guides.";
            } else if (randomScore > 55) {
                color = '#f59e0b'; // Amber for medium
                categoryText = "Steady Growth";
                recommendationText = "Good consistent interest. Focus on high-quality production to stand out.";
            }

            // Update UI
            resultTopicName.textContent = topic;

            // Update Badges
            const badgeGroup = document.querySelector('.badge-group');
            badgeGroup.innerHTML = ''; // clear existing

            const mainBadge = document.createElement('span');
            mainBadge.className = 'status-badge';
            if (randomScore > 75) {
                mainBadge.classList.add('high-potential');
                mainBadge.innerHTML = '<i class="fa-solid fa-fire"></i> ' + categoryText;
            } else if (randomScore > 55) {
                mainBadge.classList.add('medium-competition');
                mainBadge.innerHTML = '<i class="fa-solid fa-chart-line"></i> ' + categoryText;
            } else {
                mainBadge.style.background = 'rgba(239, 68, 68, 0.15)';
                mainBadge.style.color = '#ef4444';
                mainBadge.style.border = '1px solid rgba(239, 68, 68, 0.3)';
                mainBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> ' + categoryText;
            }
            badgeGroup.appendChild(mainBadge);

            const compBadge = document.createElement('span');
            compBadge.className = 'status-badge';
            compBadge.style.border = '1px solid rgba(255,255,255,0.1)';
            compBadge.textContent = randomScore > 80 ? 'Low Competition' : (randomScore > 60 ? 'Medium Competition' : 'High Competition');
            badgeGroup.appendChild(compBadge);

            document.getElementById('topicRecommendation').textContent = recommendationText;

            // Generate Tips based on score and topic
            let tipBank = [];
            if (randomScore > 75) {
                tipBank = [
                    "Focus strictly on high-retention editing; the topic already has huge demand.",
                    "Post ASAP. This is trending right now and timing is everything.",
                    "Make a bold claim in the title to steal clicks from competitors.",
                    "Ask a polarizing question in the first 10 seconds to boost comments."
                ];
            } else if (randomScore > 55) {
                tipBank = [
                    "Find a unique angle; standard formats won't stand out here.",
                    "Use a highly emotional hook in the first 3 seconds.",
                    "Combine this topic with another trending niche for a crossover.",
                    "Optimize heavily for Search (SEO) using long-tail keywords."
                ];
            } else {
                tipBank = [
                    "Target a very specific, underserved sub-niche within this broad topic.",
                    "Focus on evergreen educational value rather than viral trends.",
                    "Build a loyal community by replying to every comment.",
                    "Create a controversial or dramatic thumbnail to combat low base interest."
                ];
            }

            // Add a specific tip based on the topic text
            const keyword = topic.split(' ')[0] || "this topic";
            tipBank.push(`Use words like "Secret", "Exposed", or "Truth" alongside "${keyword}" in the title.`);

            // Pick 3 random tips
            const shuffledTips = tipBank.sort(() => 0.5 - Math.random());
            const selectedTips = shuffledTips.slice(0, 3);

            const tipsList = document.getElementById('proTipsList');
            tipsList.innerHTML = '';
            selectedTips.forEach(tip => {
                const li = document.createElement('li');
                li.textContent = tip;
                tipsList.appendChild(li);
            });

            // Animate Circle
            scoreCirclePath.style.stroke = color;
            scoreCirclePath.style.strokeDasharray = `${randomScore}, 100`;
            scoreText.textContent = `${randomScore}%`;

            // Setup Result Panel
            resultsPanel.classList.remove('hidden');
            resultsPanel.style.display = 'flex';

            // Reset Button
            analyzeBtn.innerHTML = 'Analyze Topic';
            analyzeBtn.disabled = false;

        }, 1500); // 1.5s delay for effect
    });

    // Handle Enter key for Topic Analyzer
    topicInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            analyzeBtn.click();
        }
    });

    // -----------------------------------------------------
    // NEW: SMART SEO KIT LOGIC (INDEPENDENT)
    // -----------------------------------------------------
    const generateSeoBtn = document.getElementById('generateSeoBtn');
    const seoInput = document.getElementById('seoInput');
    const seoKitResults = document.getElementById('seoKitResults');

    generateSeoBtn.addEventListener('click', () => {
        const topic = seoInput.value.trim();
        if (!topic) return;

        // Simulate processing state
        generateSeoBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
        generateSeoBtn.disabled = true;

        setTimeout(() => {
            const keyword = topic.split(' ')[0] || "this topic";
            seoKitResults.classList.remove('hidden');

            // 1. Generate Hooks
            const hooksBank = [
                `Struggling with ${keyword}? I found a cheat code. 🤫`,
                `99% of people are doing ${keyword} wrong. Here's why. 🚨`,
                `Stop scrolling! If you care about ${keyword}, watch this. 🛑`,
                `The sad truth about ${keyword} nobody tells you. 💔`,
                `I tested exactly how to master ${keyword} so you don't have to. 🧪`,
                `How I hacked ${keyword} in just 24 hours. 🚀`,
                `This ${keyword} trick feels illegal to know. 🤯`,
                `Don't start with ${keyword} until you see this. ⚠️`,
                `I paid $1000 to learn this ${keyword} secret. 💸`,
                `The ultimate lazy person's guide to ${keyword}. 🛋️`,
                `Why ${keyword} is destroying your Reach (and how to fix it). 📉`
            ];

            // Pick 5 random hooks
            const selectedHooks = hooksBank.sort(() => 0.5 - Math.random()).slice(0, 5);
            const hookList = document.getElementById('hookList');
            hookList.innerHTML = '';
            selectedHooks.forEach(hook => {
                const li = document.createElement('li');
                li.innerHTML = `<span>${hook}</span> <i class="fa-regular fa-copy text-muted"></i>`;

                // Add click to copy functionality
                li.addEventListener('click', () => {
                    navigator.clipboard.writeText(hook);
                    const icon = li.querySelector('i');
                    icon.className = 'fa-solid fa-check text-success';
                    setTimeout(() => icon.className = 'fa-regular fa-copy text-muted', 2000);
                });

                hookList.appendChild(li);
            });

            // 2. Generate Caption
            const captionText = document.getElementById('captionText');
            captionText.innerHTML = `🚨 EVERYONE is talking about ${keyword}, but nobody is showing you how to actually do it right. <br><br>In this video, I break down the exact step-by-step framework to master it in 2026. 🚀<br><br>👉 Save this video before it gets lost in your feed! <br>👇 Tag a friend who needs to see this.`;

            // 3. Generate Hashtags (Mix of High/Low volume)
            const highVolTags = [
                { tag: '#viral', vol: '1.2B' },
                { tag: '#trending', vol: '840M' },
                { tag: '#explorepage', vol: '450M' },
                { tag: '#fyp', vol: '2.1B' },
                { tag: '#growth', vol: '120M' }
            ];

            const lowVolTags = [
                { tag: `#${keyword.replace(/\s+/g, '')}hacks`, vol: '< 50K' },
                { tag: `#${keyword.replace(/\s+/g, '')}tips2026`, vol: 'New' },
                { tag: `#niche${keyword.replace(/\s+/g, '')}`, vol: '< 10K' },
                { tag: `#${keyword.replace(/\s+/g, '')}secrets`, vol: '< 100K' }
            ];

            const allTags = [
                ...highVolTags.sort(() => 0.5 - Math.random()).slice(0, 3).map(t => ({ tag: t.tag, vol: t.vol, type: 'high' })),
                ...lowVolTags.map(t => ({ tag: t.tag, vol: t.vol, type: 'low' }))
            ].sort(() => 0.5 - Math.random());

            const hashtagList = document.getElementById('hashtagList');
            hashtagList.innerHTML = '';

            allTags.forEach(item => {
                const span = document.createElement('span');
                span.className = `tag-pill tag-${item.type}`;
                span.innerHTML = `${item.tag} <span style="opacity:0.75; font-size:0.75rem; margin-left:4px;">(${item.vol})</span>`;

                // Copy tag on click
                span.addEventListener('click', () => {
                    navigator.clipboard.writeText(item.tag);
                    const originalHTML = span.innerHTML;
                    span.innerHTML = "Copied! <i class='fa-solid fa-check'></i>";
                    setTimeout(() => span.innerHTML = originalHTML, 1500);
                });

                hashtagList.appendChild(span);
            });

            // Setup copy all buttons
            document.querySelectorAll('.copy-btn').forEach(btn => {
                btn.onclick = function () {
                    const targetId = this.getAttribute('data-target');
                    const text = document.getElementById(targetId).innerText;
                    navigator.clipboard.writeText(text);
                    this.innerHTML = '<i class="fa-solid fa-check text-success"></i>';
                    setTimeout(() => this.innerHTML = '<i class="fa-regular fa-copy"></i>', 2000);
                }
            });

            // Reset Button
            generateSeoBtn.innerHTML = 'Generate Tags & Hooks';
            generateSeoBtn.disabled = false;

        }, 1200); // 1.2s delay for effect
    });

    // Handle Enter key for SEO Input
    seoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateSeoBtn.click();
        }
    });


    // 2. Regional Data Population Logic
    const regionSelect = document.getElementById('regionSelect');
    const displayRegion = document.getElementById('displayRegion');

    function populateLists(regionKey) {
        const data = mockData[regionKey];
        if (!data) return;

        displayRegion.textContent = regionSelect.options[regionSelect.selectedIndex].text;

        const template = document.getElementById('trendItemTemplate');

        // Populate Top Trends
        const regionalList = document.getElementById('regionalList');
        regionalList.innerHTML = '';
        data.top.forEach(item => {
            const clone = template.content.cloneNode(true);
            clone.querySelector('.trend-title').textContent = item.title;
            clone.querySelector('.view-count').textContent = item.views;
            clone.querySelector('.growth-pct').textContent = item.growth;
            regionalList.appendChild(clone);
        });

        // Populate Underground Trends
        const undergroundList = document.getElementById('undergroundList');
        undergroundList.innerHTML = '';
        data.underground.forEach(item => {
            const clone = template.content.cloneNode(true);
            clone.querySelector('.trend-title').textContent = item.title;
            clone.querySelector('.view-count').textContent = item.views;
            clone.querySelector('.growth-pct').textContent = item.growth;

            // Highlight underground icon
            const icon = clone.querySelector('.trend-icon i');
            icon.className = 'fa-solid fa-gem text-accent';
            clone.querySelector('.trend-icon').style.background = 'rgba(236, 72, 153, 0.1)';

            undergroundList.appendChild(clone);
        });
    }

    // Initial Population
    populateLists('global');

    // Handle Dropdown Change
    regionSelect.addEventListener('change', (e) => {
        populateLists(e.target.value);
    });

});
