document.addEventListener('DOMContentLoaded', () => {
    // Tab Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked
            item.classList.add('active');
            const targetTab = item.getAttribute('data-tab');
            document.getElementById(`view-${targetTab}`).classList.add('active');
        });
    });

    // Elements
    const oldThoughtEl = document.getElementById('oldThought');
    const newThoughtEl = document.getElementById('newThought');
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    const emptyState = document.getElementById('emptyState');
    const resultsState = document.getElementById('resultsState');
    
    const resMeaningShift = document.getElementById('resMeaningShift');
    const resNewDimensions = document.getElementById('resNewDimensions');
    const resLostNuances = document.getElementById('resLostNuances');
    const resContradictions = document.getElementById('resContradictions');
    const resBiases = document.getElementById('resBiases');
    const resTimeline = document.getElementById('resTimeline');
    
    // Stats (Mock API Simulation)
    let stats = { insightStreaks: 14, paradigmShifts: 3, wisdomScore: 8420 };
    
    function updateStats() {
        document.getElementById('wisdomScore').textContent = stats.wisdomScore.toLocaleString();
        document.getElementById('streakCount').textContent = `🔥 ${stats.insightStreaks} Streak`;
        document.getElementById('shiftCount').textContent = `✨ ${stats.paradigmShifts} Shifts`;
    }

    // Mock API response logic based on requested features
    function fetchAnalysis(oldT, newT) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    meaningShift: "Evolution from rigid certainty to contextual understanding.",
                    lostNuances: ["Simplicity of binary thinking", "Immediate confidence"],
                    newDimensions: ["Systems thinking", "Empathy", "Long-term perspective"],
                    contradictions: ["Previously rejected vulnerability, now sees it as strength"],
                    cognitiveBiasesIdentified: ["Confirmation bias (old)", "Hindsight bias (new)"],
                    timeline: [
                        { date: "2023", state: "Linear & Absolute" },
                        { date: "2024", state: "Transition Phase (Doubt)" },
                        { date: "2026", state: "Interconnected & Relational" }
                    ]
                });
            }, 1200); // Simulate network latency
        });
    }

    // Handle Analysis
    analyzeBtn.addEventListener('click', async () => {
        const oldT = oldThoughtEl.value.trim();
        const newT = newThoughtEl.value.trim();
        
        if (!oldT || !newT) return;

        // Loading state
        const originalText = analyzeBtn.innerHTML;
        analyzeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sequencing Thought DNA...</span>';
        analyzeBtn.style.opacity = '0.8';
        analyzeBtn.style.pointerEvents = 'none';

        try {
            const data = await fetchAnalysis(oldT, newT);
            
            // Populate Results
            resMeaningShift.textContent = data.meaningShift;
            
            const populateList = (element, items) => {
                element.innerHTML = items.map(item => `<li>${item}</li>`).join('');
            };
            
            populateList(resNewDimensions, data.newDimensions);
            populateList(resLostNuances, data.lostNuances);
            populateList(resContradictions, data.contradictions);
            populateList(resBiases, data.cognitiveBiasesIdentified);
            
            // Populate timeline
            resTimeline.innerHTML = data.timeline.map(item => `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <span class="timeline-badge">${item.date}</span>
                    <p class="text-sm">${item.state}</p>
                </div>
            `).join('');

            // Switch views
            emptyState.classList.add('hidden');
            resultsState.classList.remove('hidden');

            // Gamification trigger
            stats.wisdomScore += 120;
            stats.insightStreaks += 1;
            stats.paradigmShifts += 1;
            updateStats();
            
        } catch (err) {
            console.error(err);
        } finally {
            // Restore button
            analyzeBtn.innerHTML = originalText;
            analyzeBtn.style.opacity = '1';
            analyzeBtn.style.pointerEvents = 'auto';
        }
    });

    // Initialize stats
    updateStats();
});
