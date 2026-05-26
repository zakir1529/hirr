let mySwiper;

document.addEventListener("DOMContentLoaded", () => {
    initParticles();
    handleHeartTrail();

    const giftScreen = document.getElementById('screen-gift');
    const mainScreen = document.getElementById('screen-main');
    const envelope = document.getElementById('envelope-box');
    const lanterns = document.getElementById('lanterns');
    let isTypedYet = false;

    const rawMessage = "Acha suno...\n\nWaise toh Eid ek din ke liye aati hai, aur log khushian manate hain.\nLekin... jab se tum meri zindagi mein aayi ho, mera har ek din hi Eid ban gaya hai!\n\nTum meri sab se pyari dua ho.\nAllah kare tumhari muskurahat humesha barkarar rahe. ✨";
    
    // WAX SEAL EVENT
    const waxSeal = document.getElementById('wax-seal');
    envelope.addEventListener('click', () => {
        if(waxSeal) {
            waxSeal.style.transform = "translateX(-50%) scale(0)";
            waxSeal.style.opacity = "0";
        }

        setTimeout(() => {
            confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 }, colors: ['#ff4b4b', '#d4af37'] });
            giftScreen.style.opacity = '0';
            giftScreen.style.pointerEvents = 'none';
            
            setTimeout(() => {
                giftScreen.classList.remove('is-active');
                mainScreen.classList.add('is-active');
                lanterns.classList.remove('hidden');
                
                setTimeout(() => {
                    initSwiper();
                    if(!isTypedYet) {
                        startTypewriter(rawMessage, "typewriter-text", 50);
                        isTypedYet = true;
                    }
                }, 100);
            }, 1000);
        }, 300); // 300ms delay to crack the seal before opening!
    });


    // COMPLIMENT GENERATOR
    const compliments = [
        "Tumhari hansi kisi pur sukoon geet jaisi hai... ✨",
        "Duniya mein sabse zyada nakhre wali ho tum... par sab se pyari bhi! 😂",
        "Tumse mohabbat karna meri aadat nahi, mera sukoon hai. 💞",
        "Mujhe nahi pata tha k koi insaan itna perfect bhi ho sakta hy... 🥺",
        "Tumhari gussay mein banne wali frown bhi mujhe tumhara deewana bana deti hy! 😜",
        "Eid ka chand bhi tumhare agey pheeka lag raha hy... 🌙"
    ];
    let compIndex = 0;
    const btnCompliment = document.getElementById('btn-compliment');
    if(btnCompliment) {
        btnCompliment.addEventListener('click', () => {
            compIndex = (compIndex + 1) % compliments.length;
            const box = document.getElementById('compliment-box');
            box.style.opacity = '0';
            setTimeout(() => {
                box.innerText = compliments[compIndex];
                box.style.opacity = '1';
                confetti({particleCount: 20, spread: 40, origin: { y: 0.8 }, colors:['#f3e5ab', '#ff4b4b']});
            }, 300);
        });
    }

    // LOVE SCANNER
    const scannerBtn = document.getElementById('scanner-btn');
    const scanResult = document.getElementById('scan-result');
    let scanTimeout;
    if(scannerBtn) {
        function startScan(e) {
            if(e) e.preventDefault(); 
            scannerBtn.classList.add('scanning');
            scanTimeout = setTimeout(() => {
                scannerBtn.classList.remove('scanning');
                scannerBtn.style.display = 'none';
                scanResult.classList.remove('hidden');
                confetti({particleCount: 150, spread: 100, origin: { y: 0.5 }, colors:['#ff4b4b', '#d4af37']});
            }, 2000); 
        }
        function cancelScan(e) {
            if(e) e.preventDefault();
            scannerBtn.classList.remove('scanning');
            clearTimeout(scanTimeout);
        }
        scannerBtn.addEventListener('mousedown', startScan);
        scannerBtn.addEventListener('mouseup', cancelScan);
        scannerBtn.addEventListener('mouseleave', cancelScan);
        scannerBtn.addEventListener('touchstart', startScan, {passive: false});
        scannerBtn.addEventListener('touchend', cancelScan, {passive: false});
    }

    // VIP VAULT
    const btnVault = document.getElementById('btn-vault');
    const passInput = document.getElementById('vault-pass');
    const vaultError = document.getElementById('vault-error');
    const vaultInd = document.getElementById('vault-indicator');
    
    if(btnVault) {
        btnVault.addEventListener('click', () => {
            const val = passInput.value.toLowerCase().replace(/\s+/g, '');
            // Only 'hirzak' accepted logically
            if(val === 'hirzak') { 
                window.vaultUnlocked = true;
                btnVault.style.background = "linear-gradient(45deg, #d4af37, #f3e5ab)";
                btnVault.style.color = "#111";
                btnVault.innerText = "Vault Unlocked! 🔓";
                vaultError.classList.add('hidden');
                vaultInd.style.opacity = '1';
                mySwiper.allowSlideNext = true;
                
                confetti({particleCount: 100, spread: 70, origin: { y: 0.6 }, colors:['#10b981', '#f3e5ab']});

                setTimeout(()=> {
                    mySwiper.slideNext();
                }, 1000);
            } else {
                vaultError.classList.remove('hidden');
            }
        });
    }

    // RUNAWAY BUTTON LOGIC 
    const noBtn = document.getElementById('btn-no');
    const yesBtn = document.getElementById('btn-yes');
    const cuteOptions = document.getElementById('cute-options');
    const finalMsg = document.getElementById('final-message');

    function moveNoBtn(e) {
        if(e) e.preventDefault();
        const maxMoveX = window.innerWidth < 600 ? 60 : 150;
        const maxMoveY = window.innerWidth < 600 ? 50 : 100;
        const randomX = Math.floor(Math.random() * maxMoveX * 2) - maxMoveX;
        const randomY = Math.floor(Math.random() * maxMoveY * 2) - maxMoveY;
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }
    if(noBtn) {
        noBtn.addEventListener('mouseover', moveNoBtn);
        noBtn.addEventListener('touchstart', moveNoBtn, {passive: false});
    }

    if(yesBtn) {
        yesBtn.addEventListener('click', () => {
            cuteOptions.style.display = 'none';
            finalMsg.classList.remove('hidden');
            heartConfetti();
        });
    }
});

function heartConfetti() {
    var duration = 4 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { spread: 360, ticks: 100, gravity: 0.5, decay: 0.94, startVelocity: 30, shapes: ['heart'], colors: ['#ff4b4b', '#ff8f8f', '#ff0000'] };

    function shoot() {
      confetti({ ...defaults, particleCount: 50, scalar: 2 });
      confetti({ ...defaults, particleCount: 25, scalar: 3 });
      confetti({ ...defaults, particleCount: 15, scalar: 4 });
    }
    shoot(); setTimeout(shoot, 500); setTimeout(shoot, 1000);
}

function initSwiper() {
    mySwiper = new Swiper(".mySwiper", {
        observer: true,
        observeParents: true,
        observeSlideChildren: true,
        spaceBetween: 50,
        pagination: { el: ".swiper-pagination", clickable: true, dynamicBullets: true },
        grabCursor: true,
    });

    // VAULT SLIDE CHANGE CHECKER
    window.vaultUnlocked = false;
    mySwiper.on('slideChange', function () {
        const activeSlide = mySwiper.slides[mySwiper.activeIndex];
        
        // Disable swiping past the Vault
        if(activeSlide.id === 'vault-slide' && !window.vaultUnlocked) {
            mySwiper.allowSlideNext = false;
        } else {
            mySwiper.allowSlideNext = true;
        }

        // Runaway button check! Find slide index dynamically
        const cuteOptions = document.getElementById('cute-options');
        if(cuteOptions) {
            if(activeSlide.querySelector('#cute-options')) {
                cuteOptions.classList.remove('hidden');
            }
        }
    });
}

function startTypewriter(text, elementId, speed) {
    let index = 0;
    const element = document.getElementById(elementId);
    if(!element) return;
    element.innerHTML = "";
    function type() {
        if (index < text.length) {
            if(text.charAt(index) === '\n') element.innerHTML += '<br>';
            else element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    setTimeout(type, 800);
}

function handleHeartTrail() {
    document.addEventListener("mousemove", function(e) {
        if(Math.random() < 0.8) return; 
        createHeart(e.clientX, e.clientY);
    });
    document.addEventListener("touchmove", function(e) {
        if(Math.random() < 0.7) return;
        createHeart(e.touches[0].clientX, e.touches[0].clientY);
    }, {passive:true});

    function createHeart(x, y) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "trail-heart";
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
    }
}

function initParticles() {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 100 },
            "color": { "value": ["#d4af37", "#ffffff", "#ff4b4b", "#f3e5ab"] },
            "shape": { "type": ["circle", "star"] },
            "opacity": { "value": 0.8, "random": true, "anim": { "enable": true, "speed": 1 } },
            "size": { "value": 5, "random": true, "anim": { "enable": true, "speed": 2 } },
            "line_linked": { "enable": false },
            "move": { "enable": true, "speed": 1.5, "direction": "top", "random": true }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "bubble" }, "onclick": { "enable": true, "mode": "repulse" } },
            "modes": { "bubble": { "distance": 200, "size": 8, "duration": 2, "opacity": 1 }, "repulse": { "distance": 300, "duration": 0.4 } }
        },
        "retina_detect": true
    });
}
