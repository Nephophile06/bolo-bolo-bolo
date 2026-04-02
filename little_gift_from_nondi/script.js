const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const card = document.querySelector(".glass-card");

noBtn.addEventListener("mouseover", () => {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    noBtn.style.position = "fixed"; 
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

function clearBackgroundItems() {
    const items = document.querySelectorAll('.cloud, .flower, .sunflower, .leaf');
    items.forEach(item => item.remove());
}

function createFlowers() {
    clearBackgroundItems();
    for (let i = 0; i < 6; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.innerHTML = '🌸';
        flower.style.top = Math.random() * 90 + "%";
        flower.style.animationDelay = (Math.random() * 5) + "s";
        flower.style.animationDuration = (Math.random() * 10 + 20) + "s";
        document.body.appendChild(flower);
    }
}

function createSunflowers() {
    clearBackgroundItems();
    for (let i = 0; i < 8; i++) {
        const sunflower = document.createElement('div');
        sunflower.className = 'sunflower';
        sunflower.innerHTML = '🌻';
        sunflower.style.left = Math.random() * 95 + "vw";
        sunflower.style.animationDelay = Math.random() * 5 + "s";
        sunflower.style.fontSize = (Math.random() * 20 + 20) + "px";
        document.body.appendChild(sunflower);
    }
}

function createLeaves() {
    clearBackgroundItems();
    for (let i = 0; i < 10; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        leaf.innerHTML = '🍃';
        leaf.style.left = Math.random() * 100 + "vw";
        leaf.style.animationDelay = Math.random() * 5 + "s";
        leaf.style.fontSize = (Math.random() * 15 + 15) + "px";
        document.body.appendChild(leaf);
    }
}

function showYayyPage() {
    document.body.style.background = "linear-gradient(to bottom, #ffc2d1 0%, #ffe4e1 100%)";  
    createFlowers();
    
    card.className = "glass-card floating-card"; 

    card.innerHTML = `
        <h1 class="title" style="font-size: 2.5rem; color: #d63384;">Yayy</h1>
        <p class="subtitle" style="font-size: 1.1rem; color: #666; margin-bottom: 20px;">
            I Lovee youuu! Mua ❤️
        </p>
        <p class="question" style="font-size: 1.2rem; margin-bottom: 25px;">
            তুমি কি আরও কিছু চাও? ✨
        </p>
        
        <div style="display: flex; flex-direction: column; gap: 10px;">
            <button id="showPhotos" style="background: #ff85a1; color: white; width: 100%; margin: 0;">
                ছবি দেখতে চাই 📸
            </button>
            <button id="showLetter" style="background: #fbc2eb; color: #d63384; width: 100%; margin: 0;">
                চিঠি পেতে চাই 💌
            </button>
        </div>
    `;

    document.getElementById("showPhotos").onclick = () => {
        document.body.style.background = "linear-gradient(to bottom, #FFF9C4 0%, #FBC02D 100%)";
        createSunflowers();

        card.innerHTML = `
            <h2 class="title" style="color: #F57F17; font-size: 2rem; margin-bottom: 15px;">আমাদের স্মৃতি 🌻📸</h2>
            <div class="photo-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; max-height: 400px; overflow-y: auto; padding: 10px;">
                <img src="01.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="02.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="03.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="04.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="05.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="06.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">            
            <img src="07.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="08.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="09.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            
            <img src="10.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="11.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="12.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="13.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="14.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="15.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            <img src="16.jpg" alt="Memory" style="width: 100%; border-radius: 10px; border: 2px solid #fff;">
            </div>
            <button id="backFromPhotos" style="background:#F57F17; color:white; font-size: 0.9rem; margin-top: 20px;">Back</button>
        `;
        document.getElementById("backFromPhotos").onclick = showYayyPage;
    };

    document.getElementById("showLetter").onclick = () => {
        document.body.style.background = "linear-gradient(to bottom, #E8F5E9 0%, #95e097 100%)";
        createLeaves();

        card.innerHTML = `
            <h2 class="title" style="color: #2E7D32; font-size: 2rem;">প্রিয় তুশু.. </h2>
            <div style="background: rgba(255, 255, 255, 0.6); padding: 20px; border-radius: 15px; text-align: left; color: #1B5E20; font-size: 1.1rem; line-height: 1.6; margin-top: 15px; border-left: 5px solid #4CAF50;">
                বাবু 🙃 <br><br>
                প্রশান্তি এনে দেওয়া এক ফুল তুমি। তোমার থেকে ভালোবাসা শেখা, একটু করে চেষ্টা করা। কীভাবে সবকিছু সুন্দর করা যায় ভাবতে থাকা। <br><br>
                তোমার ওই মিষ্টি হাসি এক ঝলক দেখার জন্য সারাক্ষণ আকুল হয়ে চেয়ে থাকি। তারপর কীভাবে যেন সব এক নিমিষেই সব হারিয়ে যায়। তুমি পাশে থাকলে চারপাশটা একটু বেশিই সুন্দর লাগে। তুমি না থাকলে আজ আমি এতদূর আসতে পারতাম না। সব আশা শুধু তোমাকে নিয়ে। অনেক ভুল করি, তবুও থাকতে বলি আমার কাছে। ভালোবাসি তোমাকে ❤️
            </div>
            <button id="backFromLetter" style="background:#2E7D32; color:white; font-size: 0.9rem; margin-top: 25px;">Back</button>
        `;
        document.getElementById("backFromLetter").onclick = showYayyPage;
    };
}

yesBtn.addEventListener("click", showYayyPage);