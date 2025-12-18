document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const hoursInput = document.getElementById('hours');
    const minutesInput = document.getElementById('minutes');
    const secondsInput = document.getElementById('seconds');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const timerDisplay = document.getElementById('timer-display');
    const endMessage = document.getElementById('end-message');
    
    // Timer State
    let countdownInterval;
    let totalSeconds = 0;
    let isPaused = false;

    // --- Initial UI State ---
    const setInitialState = () => {
        pauseBtn.disabled = true;
        resetBtn.disabled = true;
        startBtn.disabled = false;
        hoursInput.disabled = false;
        minutesInput.disabled = false;
        secondsInput.disabled = false;
        pauseBtn.textContent = 'Pause';
        endMessage.style.display = 'none';
    };

    // --- Event Listeners ---
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseOrResumeTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Update display when user changes input values
    [hoursInput, minutesInput, secondsInput].forEach(input => {
        input.addEventListener('input', updateDisplayFromInputs);
    });

    function startTimer() {
        const hours = parseInt(hoursInput.value) || 0;
        const minutes = parseInt(minutesInput.value) || 0;
        const seconds = parseInt(secondsInput.value) || 0;

        totalSeconds = (hours * 3600) + (minutes * 60) + seconds;

        if (totalSeconds > 0) {
            setRunningState();
            
            countdownInterval = setInterval(() => {
                if (totalSeconds <= 0) {
                    clearInterval(countdownInterval);
                    timerFinished();
                    return;
                }
                totalSeconds--;
                updateDisplay(totalSeconds);
            }, 1000);
        } else {
            alert('Please set a time greater than zero.');
        }
    }

    function pauseOrResumeTimer() {
        if (isPaused) {
            // Resume
            isPaused = false;
            pauseBtn.textContent = 'Pause';
            startTimerFromRemaining();
        } else {
            // Pause
            isPaused = true;
            pauseBtn.textContent = 'Resume';
            clearInterval(countdownInterval);
        }
    }

    // A helper function to resume without resetting totalSeconds
    function startTimerFromRemaining() {
        if (totalSeconds > 0) {
            countdownInterval = setInterval(() => {
                if (totalSeconds <= 0) {
                    clearInterval(countdownInterval);
                    timerFinished();
                    return;
                }
                totalSeconds--;
                updateDisplay(totalSeconds);
            }, 1000);
        }
    }

    function resetTimer() {
        clearInterval(countdownInterval);
        isPaused = false;
        totalSeconds = 0;
        hoursInput.value = '0';
        minutesInput.value = '0';
        secondsInput.value = '5'; // Default reset value
        updateDisplayFromInputs();
        setInitialState();
    }

    function timerFinished() {
        endMessage.style.display = 'block';
        // Optional: Add a sound effect here
        // new Audio('path/to/sound.mp3').play();
        setInitialState();
    }
    
    // --- UI Update Functions ---
    const setRunningState = () => {
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        resetBtn.disabled = false;
        hoursInput.disabled = true;
        minutesInput.disabled = true;
        secondsInput.disabled = true;
        endMessage.style.display = 'none';
    };

    function updateDisplay(timeInSeconds) {
        const h = Math.floor(timeInSeconds / 3600);
        const m = Math.floor((timeInSeconds % 3600) / 60);
        const s = timeInSeconds % 60;
        timerDisplay.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }

    function updateDisplayFromInputs() {
        const h = parseInt(hoursInput.value) || 0;
        const m = parseInt(minutesInput.value) || 0;
        const s = parseInt(secondsInput.value) || 0;
        timerDisplay.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }

    // Helper to add leading zeros
    const pad = (num) => num.toString().padStart(2, '0');
    
    // --- Initialize the app ---
    setInitialState();
});

