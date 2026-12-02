/* ==================================
   NEXORA CYBER PRANK
   Created by 4A91S
================================== */

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    // ===== MATRIX CANVAS =====

    const matrixCanvas = document.createElement("canvas");
    matrixCanvas.id = "matrixCanvas";
    body.appendChild(matrixCanvas);

    const matrixCtx = matrixCanvas.getContext("2d");

    let matrixColumns = [];
    let matrixAnimation = null;
    let matrixRunning = false;

    function setupMatrix() {

        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;

        const fontSize = window.innerWidth < 600 ? 13 : 17;

        matrixColumns = Array(
            Math.ceil(matrixCanvas.width / fontSize)
        ).fill(1);

        matrixCtx.font = fontSize + "px monospace";
    }

    function drawMatrix() {

        if (!matrixRunning) return;

        const fontSize = window.innerWidth < 600 ? 13 : 17;

        matrixCtx.fillStyle = "rgba(0, 0, 0, 0.12)";
        matrixCtx.fillRect(
            0, 0,
            matrixCanvas.width,
            matrixCanvas.height
        );

        matrixCtx.fillStyle = "#00ff41";
        matrixCtx.font = fontSize + "px monospace";

        const characters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]#$%";

        matrixColumns.forEach((y, index) => {

            const char = characters[
                Math.floor(Math.random() * characters.length)
            ];

            const x = index * fontSize;

            matrixCtx.fillText(char, x, y * fontSize);

            if (
                y * fontSize > matrixCanvas.height &&
                Math.random() > 0.96
            ) {
                matrixColumns[index] = 0;
            }

            matrixColumns[index]++;
        });

        matrixAnimation = requestAnimationFrame(drawMatrix);
    }

    window.addEventListener("resize", () => {
        if (matrixRunning) {
            setupMatrix();
        }
    });


    // ===== HACKING AUDIO =====

    const hackSound = new Audio("hack-sound.mp3");

    hackSound.loop = false;
    hackSound.volume = 0.7;
    hackSound.preload = "auto";

    hackSound.addEventListener("error", () => {
        console.log("Audio file load error:", hackSound.error);
    });

    hackSound.addEventListener("canplaythrough", () => {
        console.log("Hacking audio loaded successfully.");
    });


    // ===== HACKING OVERLAY =====

    const hackOverlay = document.createElement("div");
    hackOverlay.id = "hackOverlay";
    body.appendChild(hackOverlay);

    const terminal = document.createElement("div");
    terminal.id = "hackTerminal";

    terminal.innerHTML = `
        <div class="terminal-header">
            <span>NEXORA SECURITY TERMINAL</span>
            <span class="terminal-status">WARNING</span>
        </div>

        <div class="terminal-content" id="terminalContent"></div>
    `;

    hackOverlay.appendChild(terminal);


    // ===== BLACKOUT SCREEN =====

    const blackoutScreen = document.createElement("div");
    blackoutScreen.id = "blackoutScreen";
    body.appendChild(blackoutScreen);


    // ===== FINAL REVEAL =====

    const reveal = document.createElement("section");
    reveal.id = "finalReveal";

  reveal.innerHTML = `
    <div class="reveal-content">

        <p class="breach-label">
            ⚠ SYSTEM COMPROMISED
        </p>

        <h1>4A91S</h1>

        <h2>HAS HACKED THIS SYSTEM!</h2>

        <p class="reveal-message">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <h2 class="kalma">
            لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ
        </h2>

        <img
            src="hacker.jpg"
            alt="Hacker"
            class="hacker-image"
        >

        <img
            src="pakistan.jpg"
            alt="Pakistan Flag"
            class="pakistan-flag"
        >

        <h2 class="reveal-footer">
            PAKISTAN ZINDABAD 🇵🇰
        </h2>

        <h1 class="free-palestine">
            FREE PALESTINE 🇵🇸
        </h1>

        <p class="palestine-message">
            STAND WITH HUMANITY
        </p>

    </div>
`;

    body.appendChild(reveal);


    // ===== WAIT HELPER =====

    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    // ===== TYPING ANIMATION =====

    async function typeMessage(element, message, deadline) {

        for (const char of message) {

            if (Date.now() >= deadline) return;

            element.textContent += char;

            await wait(12);
        }
    }


    // ===== HACKING SEQUENCE =====

    async function startHack() {

        if (body.dataset.hackStarted === "true") return;

        body.dataset.hackStarted = "true";
 // ===== INTRO LOCK SCREEN =====

const introLockScreen = document.createElement("div");

introLockScreen.className = "lock-screen";

introLockScreen.innerHTML = `
    <div class="lock-content">
        <h1>SYSTEM LOCKED</h1>
        <p>CRITICAL SECURITY WARNING</p>
        <h2>4A91S</h2>
        <span>PLEASE WAIT...</span>
    </div>
`;

document.body.appendChild(introLockScreen);

// Show for 4 seconds
await wait(4000);

introLockScreen.remove();
        const hackDuration = 29000;
        const deadline = Date.now() + hackDuration;

        body.classList.add("screen-glitch");

        // Audio starts once with the hacking sequence
        hackSound.currentTime = 0;

        try {
            await hackSound.play();
        } catch (error) {
            console.log("Audio could not play:", error);
        }

        await wait(700);

        body.classList.remove("screen-glitch");

        // Show terminal
        hackOverlay.style.display = "block";

        const terminalContent =
            document.getElementById("terminalContent");

        const attackLogs = [
            "[!] SECURITY BREACH DETECTED",
            "[+] Initializing cyber simulation...",
            "[+] Scanning simulated network...",
            "[!] Unauthorized access simulation detected",
            "[+] Initializing encryption engine...",
            "[+] Analyzing system architecture...",
            "[!] Multiple security warnings detected",
            "[+] Simulating data encryption...",
            "[+] Simulating device scan...",
            "[!] Network security compromised (SIMULATION)",
            "[+] Preparing final attack sequence...",
            "[!] SYSTEM LOCKDOWN INITIATED"
        ];

        // Terminal typing
        for (const message of attackLogs) {

            if (Date.now() >= deadline) break;

            const line = document.createElement("p");
            terminalContent.appendChild(line);

            await typeMessage(line, "> " + message, deadline);

            if (Date.now() < deadline) {
                await wait(180);
            }
        }

        // Matrix effect
        if (Date.now() < deadline) {

            hackOverlay.style.display = "none";

            matrixCanvas.style.display = "block";

            setupMatrix();

            matrixRunning = true;
            drawMatrix();
        }

        // Wait until the 29-second deadline
        const remainingTime = deadline - Date.now();

        if (remainingTime > 0) {
            await wait(remainingTime);
        }

        // Stop all hacking effects
        matrixRunning = false;

        if (matrixAnimation !== null) {
            cancelAnimationFrame(matrixAnimation);
        }

        matrixCanvas.style.display = "none";
        hackOverlay.style.display = "none";

        hackSound.pause();
        hackSound.currentTime = 0;

        // Black screen for 2 seconds
        blackoutScreen.style.display = "block";

        await wait(2000);

       // ===== SYSTEM LOCKED SCREEN =====

blackoutScreen.style.display = "none";
reveal.style.display = "block";
        }

        // Start hacking immediately when hack.html opens
        startHack();
});
        
