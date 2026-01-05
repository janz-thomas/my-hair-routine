// State
const state = {
    step: 0,
    profile: {
        name: '',
        gender: '',
        hairType: '',
        scalp: '',
        lifestyle: '',
        goal: '',
        products: []
    }
};

// Config
const questions = [
    {
        key: 'gender',
        question: "Let's start. Who is this routine for?",
        options: [
            { label: 'Female', value: 'female', icon: 'user' },
            { label: 'Male', value: 'male', icon: 'user' }
        ]
    },
    {
        key: 'hairType',
        question: "What's your hair texture?",
        options: [
            { label: 'Straight', value: 'straight', icon: 'align-justify' },
            { label: 'Wavy', value: 'wavy', icon: 'waves' },
            { label: 'Curly', value: 'curly', icon: 'wind' },
            { label: 'Coily', value: 'coily', icon: 'tornado' }
        ]
    },
    {
        key: 'scalp',
        question: "How is your scalp usually?",
        options: [
            { label: 'Normal', value: 'normal', icon: 'smile' },
            { label: 'Oily', value: 'oily', icon: 'droplet' },
            { label: 'Dry', value: 'dry', icon: 'sun' },
            { label: 'Dandruff prone', value: 'dandruff', icon: 'snowflake' }
        ]
    },
    {
        key: 'lifestyle',
        question: "How active is your lifestyle?",
        options: [
            { label: 'Sedentary (Indoor)', value: 'sedentary', icon: 'coffee' },
            { label: 'Moderate', value: 'moderate', icon: 'activity' },
            { label: 'Active (Daily Sweat)', value: 'active', icon: 'bike' }
        ]
    },
    {
        key: 'goal',
        question: "What's your main hair goal?",
        options: [
            { label: 'Hair Growth', value: 'growth', icon: 'trending-up' },
            { label: 'Control Hairfall', value: 'control', icon: 'shield' },
            { label: 'Scalp Health', value: 'health', icon: 'heart' },
            { label: 'Smoothness', value: 'smoothness', icon: 'feather' }
        ]
    },
    {
        key: 'products',
        type: 'multi',
        question: "What products do you have at home?",
        subtitle: "select all that apply",
        options: [
            { label: 'Coconut/Hair Oil', value: 'oil_coconut', icon: 'droplet', category: 'oil' },
            { label: 'Mild Shampoo', value: 'shampoo_mild', icon: 'spray-can', category: 'shampoo' },
            { label: 'Anti-Dandruff Shampoo', value: 'shampoo_dandruff', icon: 'shield-alert', category: 'shampoo_strong' },
            { label: 'Conditioner', value: 'conditioner', icon: 'wind', category: 'conditioner' },
            { label: 'Aloe Vera Gel', value: 'aloe', icon: 'leaf', category: 'mask' },
            { label: 'Hair Mask / Cream', value: 'mask_cream', icon: 'sparkles', category: 'mask' },
            { label: 'Serum / Leave-in', value: 'serum', icon: 'sun', category: 'post_wash' },
            { label: 'Hibiscus / Natural Paste', value: 'natural_paste', icon: 'flower', category: 'mask' },
            { label: 'Rice Water', value: 'rice_water', icon: 'droplet', category: 'rinse' }
        ]
    }
];

// DOM Elements
const appContent = document.getElementById('app-content');

// Event Listeners
// Event Listeners
// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Theme Logic
    const themeToggle = document.getElementById('theme-toggle');
    const getIcon = () => themeToggle.querySelector('i') || themeToggle.querySelector('svg');

    // Check saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        // Initial set if I tag exists
        const iTag = themeToggle.querySelector('i');
        if (iTag) iTag.setAttribute('data-lucide', 'moon');
    } else {
        const iTag = themeToggle.querySelector('i');
        if (iTag) iTag.setAttribute('data-lucide', 'sun');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');

        // Update Icon with Animation
        const currentSvg = themeToggle.querySelector('svg');
        if (currentSvg) {
            currentSvg.style.transition = 'all 0.4s ease-in';
            currentSvg.style.transform = 'rotate(180deg) scale(0.5)';
            currentSvg.style.opacity = '0';
        }

        setTimeout(() => {
            // Force replace HTML to ensure clean state for Lucide
            themeToggle.innerHTML = `<i data-lucide="${isDark ? 'moon' : 'sun'}"></i>`;
            lucide.createIcons();

            const newSvg = themeToggle.querySelector('svg');
            if (newSvg) {
                newSvg.style.transition = 'none';
                newSvg.style.transform = 'rotate(-180deg) scale(0.5)';
                newSvg.style.opacity = '0';

                // Trigger reflow
                void newSvg.offsetWidth;

                newSvg.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                newSvg.style.transform = 'rotate(0deg) scale(1)';
                newSvg.style.opacity = '1';
            }
        }, 400);

        // Save preference
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // Existing App Logic
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            state.step = 1; // 0 is intro
            render();
        });
    }

    lucide.createIcons(); // Initial load
});

function handleOptionSelect(key, value) {
    const currentQ = questions[state.step - 1];

    // Multi-select logic
    if (currentQ.type === 'multi') {
        const index = state.profile.products.indexOf(value);
        if (index === -1) {
            state.profile.products.push(value);
        } else {
            state.profile.products.splice(index, 1);
        }
        render(); // Re-render to update selection styles
        return;
    }

    // Single select logic
    state.profile[key] = value;
    nextStep();
}

function nextStep() {
    if (state.step < questions.length) {
        state.step++;
        render();
    } else {
        renderRoutine();
    }
}

function handleBack() {
    if (state.step > 0) {
        state.step--;
        render();
    }
}

// Rendering Logic
function render() {
    if (state.step === 0) {
        location.reload();
        return;
    }

    const questionIdx = state.step - 1;
    const currentQ = questions[questionIdx];
    const isMulti = currentQ.type === 'multi';

    // Helper to check if selected
    const isSelected = (val) => {
        if (isMulti) return state.profile.products.includes(val);
        return false; // Single select handles styling via re-render usually not needed as we navigate away, but if we stayed we'd need it.
    };

    const html = `
        <div class="form-step fade-in">
            <div class="question-container">
                <p style="color: var(--primary-color); font-weight: 500; letter-spacing: 1px; margin-bottom: 10px;">STEP ${state.step}/${questions.length}</p>
                <h2>${currentQ.question}</h2>
                ${currentQ.subtitle ? `<p style="margin-top:-20px; margin-bottom:20px; color:var(--text-muted)">${currentQ.subtitle}</p>` : ''}
                
                <div class="options-grid">
                    ${currentQ.options.map(opt => `
                        <div class="option-card ${isSelected(opt.value) ? 'selected' : ''}" 
                             onclick="handleOptionSelect('${currentQ.key}', '${opt.value}')">
                            <i data-lucide="${opt.icon}" class="option-icon"></i>
                            <span>${opt.label}</span>
                            ${isSelected(opt.value) ? '<i data-lucide="check" style="width:16px;height:16px;margin-top:5px"></i>' : ''}
                        </div>
                    `).join('')}
                </div>

                <div class="navigation-buttons">
                    <button class="btn-secondary" onclick="handleBack()">Back</button>
                    ${isMulti ? `<button class="btn-primary" onclick="nextStep()">Generate Routine <i data-lucide="arrow-right"></i></button>` : ''}
                </div>
            </div>
        </div>
    `;

    appContent.innerHTML = html;
    lucide.createIcons();
}

// Inventory Logic
function getInventory() {
    const userProducts = state.profile.products;
    // Map product values back to their category and label
    const inventory = {
        oils: [],
        mildShampoos: [],
        strongShampoos: [],
        conditioners: [],
        masks: [],
        postWash: [],
        rinses: []
    };

    const allOptions = questions.find(q => q.key === 'products').options;

    userProducts.forEach(prodVal => {
        const item = allOptions.find(opt => opt.value === prodVal);
        if (!item) return;

        if (item.category === 'oil') inventory.oils.push(item.label);
        if (item.category === 'shampoo') inventory.mildShampoos.push(item.label);
        if (item.category === 'shampoo_strong') inventory.strongShampoos.push(item.label);
        if (item.category === 'conditioner') inventory.conditioners.push(item.label);
        if (item.category === 'mask') inventory.masks.push(item.label);
        if (item.category === 'post_wash') inventory.postWash.push(item.label);
        if (item.category === 'rinse') inventory.rinses.push(item.label);
    });

    return inventory;
}

// Recommendation Logic
function generateRecommendation() {
    const { scalp, lifestyle, hairType, goal } = state.profile;
    const inv = getInventory();

    // Initialize Week
    let days = [
        { name: 'Mon', activity: 'Rest Day', products: [] },
        { name: 'Tue', activity: 'Rest Day', products: [] },
        { name: 'Wed', activity: 'Rest Day', products: [] },
        { name: 'Thu', activity: 'Rest Day', products: [] },
        { name: 'Fri', activity: 'Rest Day', products: [] },
        { name: 'Sat', activity: 'Rest Day', products: [] },
        { name: 'Sun', activity: 'Rest Day', products: [] },
    ];

    // 1. Determine Wash Frequency
    let washIndices = []; // [2, 6] means Wed, Sun
    if (scalp === 'oily' || lifestyle === 'active') {
        washIndices = [0, 2, 5]; // Mon, Wed, Sat (3 times)
        // If dandruff, adjust
    } else if (scalp === 'normal' || lifestyle === 'moderate') {
        washIndices = [2, 6]; // Wed, Sun (2 times)
    } else {
        washIndices = [6]; // Sun (1 time)
    }

    // 2. Assign Washes based on Inventory
    washIndices.forEach((dayIdx, i) => {
        const day = days[dayIdx];
        let steps = [];
        let usedProducts = [];

        // PRE-WASH (Oil)
        if (inv.oils.length > 0) {
            // Deep oil on weekends (last wash), light oil on weekdays
            const isWeekend = dayIdx === 5 || dayIdx === 6;
            const oilType = inv.oils[0]; // pick first available
            if (isWeekend) {
                steps.push(`Deep Massage (${oilType})`);
            } else {
                steps.push(`Light Oil (${oilType})`);
            }
            usedProducts.push(oilType);
        } else {
            // Suggestion
            if (i === washIndices.length - 1) steps.push(`(Optional: Buy Coconut Oil for massage)`);
        }

        // WASH (Shampoo)
        // Use strong/dandruff shampoo max once or twice a week if available
        let shampoo = "";
        let isDandruffWash = false;

        if (inv.strongShampoos.length > 0 && (scalp === 'dandruff' || scalp === 'oily') && i === 0) {
            shampoo = inv.strongShampoos[0];
            isDandruffWash = true;
        } else if (inv.mildShampoos.length > 0) {
            shampoo = inv.mildShampoos[0];
        } else if (inv.strongShampoos.length > 0) {
            // Only have strong shampoo, use it
            shampoo = inv.strongShampoos[0];
        } else {
            shampoo = "Water Rinse (No Shampoo available)";
            day.note = "Missing Shampoo";
        }

        steps.push(`Wash with ${shampoo}`);
        if (shampoo.includes("Shampoo")) usedProducts.push(shampoo);

        // MASK (Once a week, usually weekend)
        if ((dayIdx === 5 || dayIdx === 6) && inv.masks.length > 0) {
            const mask = inv.masks[Math.floor(Math.random() * inv.masks.length)];
            steps.push(`Apply ${mask} for 20m`);
            usedProducts.push(mask);
        }

        // CONDITIONER
        if (inv.conditioners.length > 0) {
            steps.push(`Condition (${inv.conditioners[0]})`);
            usedProducts.push(inv.conditioners[0]);
        }

        // POST WASH
        if (inv.postWash.length > 0) {
            steps.push(`Apply ${inv.postWash[0]} on damp hair`);
            usedProducts.push(inv.postWash[0]);
        }

        day.activity = steps.join(" → ");
        day.products = usedProducts;
    });

    // 3. Daily Habits (Non-wash days)
    days.forEach((day, idx) => {
        if (!washIndices.includes(idx)) {
            // If dry hair, maybe apply serum on mid-week
            if (hairType === 'curly' || hairType === 'wavy') {
                if (idx === 3 && inv.postWash.length > 0) { // Thurs
                    day.activity = `Refresh curls with ${inv.postWash[0]} + Water`;
                }
            }
        }
    });

    return { days, inventoryIndices: inv };
}

function renderRoutine() {
    const { days, inventoryIndices } = generateRecommendation();
    const profileSummary = `${state.profile.hairType} hair • ${state.profile.scalp} scalp`;

    // Check for missing core items
    let missingAlerts = [];
    if (inventoryIndices.mildShampoos.length === 0 && inventoryIndices.strongShampoos.length === 0) missingAlerts.push("Shampoo");
    if (inventoryIndices.oils.length === 0) missingAlerts.push("Hair Oil");

    const html = `
        <div class="routine-container fade-in">
            <div class="routine-header">
                <i data-lucide="package-check" style="width: 40px; height: 40px; color: var(--primary-color); margin-bottom: 15px;"></i>
                <h2>Your Inventory Plan</h2>
                <p class="subtitle">Built using <strong>${state.profile.products.length} products</strong> you own.</p>
            </div>
            
            ${missingAlerts.length > 0 ? `
            <div class="alert-box">
                <i data-lucide="alert-circle" style="width:16px;height:16px;vertical-align:middle"></i> 
                Recommended add-on: <strong>${missingAlerts.join(", ")}</strong> for better results.
            </div>` : ''}

            <div class="week-grid">
                ${days.map(day => `
                    <div class="day-card ${day.activity.toLowerCase().includes('wash') || day.activity.toLowerCase().includes('shampoo') ? 'wash-day' : ''}">
                        <div class="day-name">${day.name}</div>
                        <div class="day-activity" style="font-size: 0.9rem;">${day.activity}</div>
                    </div>
                `).join('')}
            </div>

            <div class="tips-section">
                <h3><i data-lucide="check-circle-2"></i> Routine Usage</h3>
                <ul>
                    ${inventoryIndices.strongShampoos.length > 0 ? `<li><strong>${inventoryIndices.strongShampoos[0]}:</strong> Use strictly on scheduled wash days to avoid drying out scalp.</li>` : ''}
                    ${inventoryIndices.masks.length > 0 ? `<li><strong>${inventoryIndices.masks[0]}:</strong> Use once a week for deep repair.</li>` : ''}
                    <li><strong>Daily:</strong> Detangle gently. Drink water!</li>
                </ul>
            </div>

            <div style="text-align: center; margin-top: 30px; display: flex; gap: 10px; justify-content: center;">
                <button class="btn-primary" onclick="renderRoutine()" style="padding: 12px 24px;">
                    <i data-lucide="refresh-cw"></i> Regenerate
                </button>
                <button class="btn-secondary" onclick="location.reload()">Start Over</button>
            </div>
        </div>
    `;

    appContent.innerHTML = html;
    lucide.createIcons();
}
