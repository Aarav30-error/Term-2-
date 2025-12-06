
const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");
const historyList = document.querySelector("#historyList");
const saveHistory = document.querySelector("#saveBtn");
const txt = document.querySelector("#diagnostic");


const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = true; 
recognition.lang = 'en-US';
recognition.interimResults = false;

let history = JSON.parse(localStorage.getItem('voiceNotes')) || [];

function updateHistory(){
    localStorage.setItem("voiceNotes" , JSON.stringify(history));
}

// console.log(history);  

startBtn.onclick = () => {
    recognition.start();
    txt.classList.remove('placeholder');
    txt.textContent = "Listening...";
    
    startBtn.disabled = true;
    stopBtn.disabled = false;
    saveHistory.disabled = true;
};

stopBtn.onclick = () => {
    recognition.stop();
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
    saveHistory.disabled = false;
};

recognition.onresult = function(event) {
    const currentResult = event.results[event.results.length - 1][0].transcript;
    txt.textContent = currentResult;
};

recognition.onerror = (event) => {
    txt.textContent = 'Error occurred: ' + event.error;
};


saveHistory.onclick = () => {
    const textToSave = txt.textContent;

   
    if (textToSave === "Listening..." || textToSave === "") {
        alert("Please record something first.");
        return;
    }

   
    create(textToSave);
    
    txt.textContent = "Press start to speak...";
    saveHistory.disabled = true;

    history.push(textToSave);

    updateHistory();
};


function create(text){
    const ticket = document.createElement('li');
    ticket.className = "history-ticket"; 

    
    const span = document.createElement('span');
    span.className = "ticket-text";
    span.textContent =  text; 

    
    const delBtn = document.createElement('button');
    delBtn.innerHTML = "&times;"; 
    delBtn.className = "delete-btn";

    
    delBtn.onclick = () => {
        ticket.remove();
        history.pop();
        updateHistory();
    };

   
    ticket.appendChild(span);
    ticket.appendChild(delBtn);
    historyList.appendChild(ticket);

}
function init(){
   history.forEach(item => create(item));
}

init();