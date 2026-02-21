document.addEventListener('DOMContentLoaded', () => {
    const countValue = document.getElementById('count-value');
    const totalCountValue = document.getElementById('total-count');
    const addBtn = document.getElementById('add-btn');
    const resetBtn = document.getElementById('reset-btn');

    // Load from localStorage
    let currentCount = parseInt(localStorage.getItem('chicken_today')) || 0;
    let totalCount = parseInt(localStorage.getItem('chicken_total')) || 0;

    const updateDisplay = (animate = false) => {
        countValue.textContent = currentCount;
        totalCountValue.textContent = totalCount;

        if (animate) {
            countValue.classList.remove('pop-animation');
            void countValue.offsetWidth; // Trigger reflow
            countValue.classList.add('pop-animation');
        }

        // Save to localStorage
        localStorage.setItem('chicken_today', currentCount);
        localStorage.setItem('chicken_total', totalCount);
    };

    addBtn.addEventListener('click', () => {
        currentCount++;
        totalCount++;
        updateDisplay(true);
        
        // Haptic feedback (if supported)
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    });

    resetBtn.addEventListener('click', () => {
        if (confirm('오늘의 기록을 초기화할까요?')) {
            currentCount = 0;
            updateDisplay();
        }
    });

    // Initialize display
    updateDisplay();
});
