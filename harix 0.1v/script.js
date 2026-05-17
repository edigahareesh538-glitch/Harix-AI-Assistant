
// 🔊 Voice output
function speak(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

// 🎤 Voice input
function startListening() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";

    recognition.onstart = function () {
        addMessage("🎤 Listening...", false);
        speak("Listening");
    };

    recognition.onresult = function (event) {
        let text = event.results[0][0].transcript;
        addMessage("You: " + text, false);
        handleCommand(text);
    };

    recognition.onerror = function (event) {
        addMessage("❌ Error: " + event.error, false);
    };

    recognition.start();
}

// 🔍 Send typed message
function sendText() {
    let input = document.getElementById("userInput");
    let text = input.value;

    if (text.trim() === "") return;

    addMessage("You: " + text, false);
    input.value = "";

    handleCommand(text);
}

// Enter key support
document.getElementById("userInput").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        sendText();
    }
});

// 🎯 Command handler
function handleCommand(text) {

    text = text.toLowerCase();

    // 🔥 Local commands
    if (text.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://youtube.com");
        return;
    }

    if (text.includes("open google")) {
        speak("Opening Google");
        window.open("https://google.com");
        return;
    }
    if (text.includes("open linkdin")) {
        speak("Opening linkdin");
        window.open("https://in.linkedin.com/");
        return;
    }

    // 🤖 AI call
    sendCommand(text);
}

// 🔁 Backend call
function sendCommand(text) {

    // create thinking message
    let thinkingMsg = addMessage("⌛ Thinking...", false);
    thinkingMsg.id = "thinking";

    fetch("http://127.0.0.1:5000/command", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ command: text })
    })
    .then(res => res.json())
    .then(data => {

        // remove thinking
        let t = document.getElementById("thinking");
        if (t) t.remove();
        let fullText="Harix: "+data.reply;
        let msgEl=addMessage("Harix: ",true);
        typeText(msgEl,fullText,"Harix: "+data.reply)
    })
    .catch(err => {
        console.error(err);
        addMessage("❌ Server error", false);
    });
}

// 💬 Add message
function addMessage(msg, isAI) {
    let chat = document.getElementById("chat");
    let p = document.createElement("p");
    p.innerText = msg;

    // 🎤 speaker button for AI only
    if (isAI) {
        let btn = document.createElement("button");
        btn.innerText = "🔊";
        btn.style.marginLeft = "10px";

        btn.onclick = function () {
            speak(msg.replace("Harix: ", ""));
        };

        p.appendChild(btn);
    }

    chat.appendChild(p);
    chat.scrollTop = chat.scrollHeight;

    return p; // 🔥 important for thinking remove
}

//typing text 1 by 1 word animation
function typeText(element,fullText,speakText){
    let i=0;
    //clear only text not button🔊
    element.innerText="";
    let span=document.createElement("span");
    element.appendChild(span);
    //speaker button
    let btn=document.createElement("button");
    btn.innerText="🔊"
    btn.style.marginLeft="10px";
    btn.onclick=function(){
        speak(speakText);
    };
    element.appendChild(btn);
    let interval=setInterval(()=>{
        if(i<fullText.length){
            span.innerText+=fullText.charAt(i);
            i++;
        }
        else{
            clearInterval(interval);
        }
    },20);//speed of animation
}