// Selectors
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const startBtn = document.getElementById('start-btn');
const lapBtn = document.getElementById('lap-btn');
const resetBtn = document.getElementById('reset-btn');
const lapsList = document.getElementById('laps-list');

// Variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCounter = 1;
let lastLapTime = 0;

// Format Time function
function formatTime(time) {
    const date = new Date(time);
    const m = String(date.getUTCMinutes()).padStart(2, '0');
    const s = String(date.getUTCSeconds()).padStart(2, '0');
    const ms = String(Math.floor(date.getUTCMilliseconds() / 10)).padStart(2, '0');
    return { m, s, ms };
}

// Format Time string
function formatTimeString(time) {
    const { m, s, ms } = formatTime(time);
    return `${m}:${s}.${ms}`;
}

// Update Display
function updateDisplay(time) {
    const { m, s, ms } = formatTime(time);
    minutesDisplay.textContent = m;
    secondsDisplay.textContent = s;
    millisecondsDisplay.textContent = ms;
}

// Start / Pause
function toggleStartPause() {
    if (!isRunning) {
        // Start
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay(elapsedTime);
        }, 10);
        
        startBtn.textContent = 'Pause';
        startBtn.classList.add('active');
        lapBtn.disabled = false;
        resetBtn.disabled = false;
        isRunning = true;
    } else {
        // Pause
        clearInterval(timerInterval);
        startBtn.textContent = 'Resume';
        startBtn.classList.remove('active');
        lapBtn.disabled = true;
        isRunning = false;
    }
}

// Reset
function reset() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    lastLapTime = 0;
    lapCounter = 1;
    isRunning = false;
    
    updateDisplay(elapsedTime);
    
    startBtn.textContent = 'Start';
    startBtn.classList.remove('active');
    lapBtn.disabled = true;
    resetBtn.disabled = true;
    lapsList.innerHTML = '';
}

// Lap
function addLap() {
    if (!isRunning) return;
    
    const currentLapTime = elapsedTime - lastLapTime;
    lastLapTime = elapsedTime;
    
    const lapItem = document.createElement('li');
    lapItem.classList.add('lap-item');
    
    const lapNum = document.createElement('span');
    lapNum.textContent = `Lap ${lapCounter}`;
    
    const lapTime = document.createElement('span');
    lapTime.textContent = formatTimeString(currentLapTime);
    
    const overallTime = document.createElement('span');
    overallTime.textContent = formatTimeString(elapsedTime);
    
    lapItem.appendChild(lapNum);
    lapItem.appendChild(lapTime);
    lapItem.appendChild(overallTime);
    
    // Add to top of list
    lapsList.prepend(lapItem);
    
    lapCounter++;
}

// Event Listeners
startBtn.addEventListener('click', toggleStartPause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', addLap);
