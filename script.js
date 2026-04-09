
const ghostBtn = document.getElementById('ghostButton');
const tauntMessage = document.getElementById('tauntMessage');
const clickCountSpan = document.getElementById('clickCount');
const attemptCountSpan = document.getElementById('attemptCount');
const resetBtn = document.getElementById('resetBtn');


let clickLanded = 0;      
let attempts = 0;         
let speed = 50;           


const taunts = [
    "🐢 Too slow...",
    "💨 Almost! Not really.",
    "👻 Boop! Missed me.",
    "🎯 Aim better, grandpa.",
    "🤡 You call that a click?",
    "🏃‍♂️ Catch me if you can!",
    "😴 Yawn... try again.",
    "✨ Nope. Nope. Nope.",
    "🎣 You're fishing in the dark.",
    "💀 I'm right here. No you missed.",
    

];


function updateTaunt(customMessage = null) {
    if (customMessage) {
        tauntMessage.textContent = customMessage;
    } else {
        const randomTaunt = taunts[Math.floor(Math.random() * taunts.length)];
        tauntMessage.textContent = randomTaunt;
    }
    
    
    setTimeout(() => {
        if (tauntMessage.textContent !== "🎉 YOU GOT ME! 🎉") {
            tauntMessage.textContent = "Try to click me... if you dare.";
        }
    }, 1200);
}


function moveButton() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = ghostBtn.getBoundingClientRect();
    
    
    const maxX = containerRect.width - btnRect.width - 20;  
    const maxY = containerRect.height - btnRect.height - 80; 
    
    
    if (maxX <= 0 || maxY <= 0) return;
    
    
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;
    
    
    if (Math.random() < 0.3) {
        
        document.addEventListener('mousemove', function onMouseMove(e) {
            const mouseX = e.clientX - containerRect.left;
            const mouseY = e.clientY - containerRect.top;
            if (mouseX > 0 && mouseX < containerRect.width && mouseY > 0 && mouseY < containerRect.height) {
                // Nudge toward mouse but not all the way
                newX = Math.min(maxX, Math.max(0, mouseX - btnRect.width/2 + (Math.random() - 0.5) * 80));
                newY = Math.min(maxY, Math.max(0, mouseY - btnRect.height/2 + (Math.random() - 0.5) * 80));
            }
            document.removeEventListener('mousemove', onMouseMove);
        });
    }
    
    
    ghostBtn.style.position = 'absolute';
    ghostBtn.style.left = `${newX}px`;
    ghostBtn.style.top = `${newY}px`;
    
    
    ghostBtn.classList.add('scared');
    setTimeout(() => {
        ghostBtn.classList.remove('scared');
    }, 100);
    
    
if (attempts > 0 && speed < 120) {
    speed += 8;   // increases faster
    updateTaunt("⚡ TOO FAST FOR YOU ⚡");
}
}


function handleAttempt(isSuccess = false) {
    attempts++;
    attemptCountSpan.textContent = attempts;
    
    if (isSuccess) {
        clickLanded++;
        clickCountSpan.textContent = clickLanded;
        updateTaunt("🎉 YOU GOT ME! 🎉");
        
        
        ghostBtn.style.background = "linear-gradient(135deg, #4caf50, #2e7d32)";
        ghostBtn.textContent = "✓ CAUGHT! ✓";
        
        
        const originalMove = moveButton;
        window.moveButtonDisabled = true;
        setTimeout(() => {
            ghostBtn.style.background = "linear-gradient(135deg, #ff4d6d, #c9184a)";
            ghostBtn.textContent = "CATCH ME →";
            window.moveButtonDisabled = false;
        }, 800);
        
        
        speed = 20;
    } else {
        
        updateTaunt();
        
        ghostBtn.style.transform = "translateX(5px)";
        setTimeout(() => {
            ghostBtn.style.transform = "";
        }, 100);
    }
    
    
    if (!window.moveButtonDisabled) {
        moveButton();
    }
}


ghostBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    handleAttempt(true);
});


document.addEventListener('mousemove', (e) => {
    if (window.moveButtonDisabled) return;
    
    const btnRect = ghostBtn.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);
    
    
    if (distance < 90) {
        
        if (distance < 60) {
            handleAttempt(false);  
        }
        moveButton();
    }
});


resetBtn.addEventListener('click', () => {
    clickLanded = 0;
    attempts = 0;
    speed = 20;
    clickCountSpan.textContent = "0";
    attemptCountSpan.textContent = "0";
    tauntMessage.textContent = "Try to click me... if you dare.";
    ghostBtn.style.background = "linear-gradient(135deg, #ff4d6d, #c9184a)";
    ghostBtn.textContent = "CATCH ME →";
    window.moveButtonDisabled = false;
    
    
    const container = document.querySelector('.container');
    ghostBtn.style.position = 'absolute';
    ghostBtn.style.left = `${(container.clientWidth - ghostBtn.clientWidth) / 2}px`;
    ghostBtn.style.top = `120px`;
});


window.addEventListener('load', () => {
    const container = document.querySelector('.container');
    ghostBtn.style.position = 'absolute';
    ghostBtn.style.left = `${(container.clientWidth - ghostBtn.clientWidth) / 2}px`;
    ghostBtn.style.top = `120px`;
});


window.addEventListener('resize', () => {
    if (!window.moveButtonDisabled) {
        moveButton();
    }
});