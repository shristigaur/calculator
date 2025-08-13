let display = document.getElementById('display');
let historyList = document.getElementById('historyList');
let historyData = [];

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(display.value);
        historyData.push(display.value + " = " + result);
        display.value = result;
        saveHistory();
    } catch {
        display.value = "Error";
    }
}

function openHistory() {
    document.getElementById('historyPage').style.display = 'flex';
    loadHistory();
}

function closeHistory() {
    document.getElementById('historyPage').style.display = 'none';
}

function saveHistory() {
    localStorage.setItem('calcHistory', JSON.stringify(historyData));
}

function loadHistory() {
    historyList.innerHTML = '';
    historyData = JSON.parse(localStorage.getItem('calcHistory')) || [];
    historyData.forEach(item => {
        let li = document.createElement('li');
        li.textContent = item;
        historyList.appendChild(li);
    });
}

function clearHistory() {
    localStorage.removeItem('calcHistory');
    historyData = [];
    loadHistory();
}

// Load history when page refreshes
loadHistory();


