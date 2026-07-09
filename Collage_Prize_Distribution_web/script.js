const events = [
    'Theme Abhirupa',
    'Mr. & Ms. Ethnic Students',
    'Mr. & Ms. Ethnic Faculty',
    'Quiz',
    'Essay Writing',
    'Mehendi',
    'Dance - Solo',
    'Dance - Group',
    'Singing',
    'Photography',
    'Pick & Speech',
    'Pencil Art',
    'Debate',
    'Vlogging',
    'Singing-Group',
];

const teamsData = {
    'Quiz': {
        'Team ECE': ["Shiva Prasad G N", "Malliganath B B"],
        'Team EEE': ['Ranjith R', "Darshan M H"],

    },
    'Pencil Art': {
        'Samith N S': ['Samith N S'],
        'Sneha U Narayankar': ['Sneha U Narayankar'],

    },

    'Vlogging': {
        'Sumanth': ['Sumanth'],
        'Sacred Civilian': ['Sacred Civilian']
    },

    'Debate': {
        'Mozamil Hassan Abbas': ['Mozammil Hassan Abbas'],
        'Mohammad Khaleel Khan': ['Mohammad Khaleel Khan']
    },

    'Photography': {
        'Gulam Rasul': ['Gulam Rasul'],
        'Guruprasad TP': ['Guruprasad TP']
    },


    'Pick & Speech': {
        'Mohammad Khaleel Khan': ['Mohammad Khaleel Khan'],
        'Sudeep K S': ['Sudeep K S']
    },

    'Essay Writing': {
        'Manju Patil V K': ['Manju Patil V K'],
        'Harsha M': ['Harsha M']
    },


    'Theme Abhirupa': {
        "Sheethal & Team": [
            "Sheethal Rani BK",
            "Rizwan Pasha",
            "Shashank",
            "Kathyayini S",
            "Sneha S Patil",
            "Sharath A C",
            "S M Vishwaradya",
            "Darshan M",
            "Harish P M",
            "Kanaka Murthy T",
            "Gadresh T",
            "Shashidhar HH",
            "Nayana N",
            "Archana"
        ],
        "Bharathi & Team": [
            "Bharathi B",
            "Hemalatha C",
            "H Nithya Chandana",
            "Suchitra G",
            "Sinchana DR",
            "Bhavya C",
            "Bhumi B",
            "Lavanya",
            "Sanika"
        ]

    },


    'Mehendi': {
        'Vafiya Khanum ': ['Vafiya Khanum '],
        'Aamal Fathima': ['Aamal Fathima'],
    },
    'Dance - Solo': {
        'Likitha SIT Tumkur': ['Likitha SIT Tumkur'],
        'Niranjan SSSE tumkur': ['Niranjan SSSE tumkur'],

    },
    'Dance - Group': {
        'Spandana & Team': ['Spandana & Team'],
        'Mahalakshmi & Team': ['Mahalakshmi & Team'],

    },
    'Singing': {
        'Tharun Gowda': ['Tharun Gowda'],
        'Bhuvana': ['Bhuvana'],

    },

    'Mr. & Ms. Ethnic Faculty': {
        'Mr. Amshu Vinayak & Ms. Nusruth': ['Mr. Amshu Vinayak', 'Ms. Nusruth'],


    },
    'Mr. & Ms. Ethnic Students': {
        'Mr. Mohammad RN & Ms. Divya': ['Mr.Mohammad RN ', 'Ms. Divya'],


    },

};

let cardCanvas, cardCtx;

function resizeCardCanvas() {
    if (!cardCanvas) return;

    const rect = cardCanvas.parentElement.getBoundingClientRect();
    cardCanvas.width = rect.width;
    cardCanvas.height = rect.height;
}

let currentEvent = '';
let currentTeam = '';
let currentMembers = [];

document.addEventListener('DOMContentLoaded', function() {
    setupMainDashboard();
    setupWinnerPage();
    goHome(); // ✅ start from home
});

/* ================= NAVIGATION ================= */

/* HOME */
function goHome() {
    document.getElementById('main-container').style.display = 'block';
    document.getElementById('team-section').style.display = 'none';
    document.getElementById('winner-container').style.display = 'none';

    document.getElementById('events-section').style.display = 'block';
    console.log("This Home")
}

/* DASHBOARD */
function backDashboard() {
    document.getElementById('main-container').style.display = 'block'; // FIXED
    document.getElementById('events-section').style.display = 'none'; // ADD THIS
    document.getElementById('team-section').style.display = 'block';
    document.getElementById('winner-container').style.display = 'none';

    document.getElementById('flowers').innerHTML = '';
    console.log("This Dashboard");
}



/* ================================================= */

function setupMainDashboard() {
    const eventsGrid = document.getElementById('events-grid');
    events.forEach(event => {
        const btn = document.createElement('button');
        btn.className = 'event-btn';
        btn.textContent = event;
        btn.onclick = () => selectEvent(event);
        eventsGrid.appendChild(btn);
    });

    document.getElementById('first-btn').onclick = () => showWinner('1st');
    document.getElementById('second-btn').onclick = () => showWinner('2nd');
}

function setupWinnerPage() {
    document.getElementById('back-btn').onclick = () => {
        backDashboard(); // ✅ fixed
    };
}

function selectEvent(eventName) {
    currentEvent = eventName;
    document.getElementById('events-section').style.display = 'none';
    document.getElementById('team-section').style.display = 'block';
    document.getElementById('event-title').textContent = eventName;
    document.getElementById('position-buttons').style.display = 'none';

    const teamBtns = document.getElementById('team-buttons');
    teamBtns.innerHTML = '';

    const eventTeams = teamsData[eventName] || {
        'Team A': ['Member 1', 'Member 2', 'Member 3'],
        'Team B': ['Member 4', 'Member 5', 'Member 6'],
        'Team C': ['Member 7', 'Member 8', 'Member 9']
    };

    Object.keys(eventTeams).forEach(teamName => {
        const teamBtn = document.createElement('button');
        teamBtn.className = 'team-btn';
        teamBtn.textContent = teamName;
        teamBtn.onclick = (e) => selectTeam(teamName, eventTeams[teamName], e);
        teamBtns.appendChild(teamBtn);
    });
}

function selectTeam(teamName, members, event) {
    currentTeam = teamName;
    currentMembers = members;
    document.querySelectorAll('.team-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('position-buttons').style.display = 'flex';
}

function showWinner(position) {
    const text = position === '1st' ? '1st Winners' : '2nd Winners';
    /*
        document.getElementById('congrats-text').textContent = `Congratulations ${currentTeam}!`;
        document.getElementById('team-details').textContent = `${currentEvent} - ${text} 🏆`;

        //const congrats = document.getElementById('congrats');
        //congrats.style.display = 'none';

        setTimeout(() => {
            congrats.style.display = 'none';
            
        }, 1000);
        */
    showWinnerPage(position);
}

function showWinnerPage(position) {
    document.getElementById('main-container').style.display = 'none';
    document.getElementById('team-section').style.display = 'none';
    document.getElementById('winner-container').style.display = 'block';

    document.getElementById('team-name').textContent = currentTeam;
    document.getElementById('position').textContent = position === '1st' ? '🥇 1st Winners 🏆🥇' : '🥈 2nd Winners 🏆🥈';
    document.getElementById('event-name').textContent = currentEvent;

    const marqueeText = `🎉 Congratulations ${currentTeam}! 🎉🏆`;
    document.getElementById('marquee').textContent = marqueeText;

    const membersContainer = document.getElementById('team-members');
    membersContainer.innerHTML = '';
    currentMembers.forEach(member => {
        const memberDiv = document.createElement('div');
        memberDiv.className = 'member';
        memberDiv.textContent = member;
        membersContainer.appendChild(memberDiv);
    });
    setTimeout(resizeCardCanvas, 100);
    startFlowers();
}

/* FLOWERS + FIREWORKS SAME AS YOUR CODE BELOW */

function startFlowers() {
    const flowers = ['🌸', '🌺', '🌻', '🌹', '💐', '🌷', '🪷', '🎉', '🏆', '👏'];
    const flowersContainer = document.getElementById('flowers');
    flowersContainer.innerHTML = '';

    function createFlower() {
        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.animationDuration = (Math.random() * 5 + 5) + 's';
        flower.style.animationDelay = Math.random() * 2 + 's';
        flowersContainer.appendChild(flower);
        setTimeout(() => flower.remove(), 10000);
    }

    setInterval(createFlower, 100);
    for (let i = 0; i < 15; i++) createFlower();
}


const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];
let particles = [];

/* 🔥 FIREWORK CLASS */
class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height / 2;
        this.speed = 6;
        this.color = randomColor();
    }

    update() {
        this.y -= this.speed;

        if (this.y <= this.targetY) {
            this.explode();
            return true;
        }
        return false;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    explode() {
        const count = 80 + Math.random() * 40;

        for (let i = 0; i < count; i++) {
            particles.push(new Particle(this.x, this.y, this.color));
        }
    }
}

/* ✨ PARTICLE CLASS */
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.gravity = 0.05;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
    }

    update() {
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;

        return this.alpha <= 0;
    }

    draw() {
        ctx.globalAlpha = this.alpha;

        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.globalAlpha = 1;
    }
}

/* 🎨 COLORS */
function randomColor() {
    const colors = ["#FFD700", "#FF5733", "#00E6FF", "#FF33CC", "#FFFFFF"];
    return colors[Math.floor(Math.random() * colors.length)];
}

/* 🔁 ANIMATION LOOP */
function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    /* MULTIPLE FIREWORKS AT SAME TIME */
    if (Math.random() < 0.08) {
        fireworks.push(new Firework());
    }

    fireworks = fireworks.filter(fw => {
        fw.draw();
        return !fw.update();
    });

    particles = particles.filter(p => {
        p.draw();
        return !p.update();
    });

    requestAnimationFrame(animate);
}

animate();

/* 📱 RESIZE SUPPORT */
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});




document.addEventListener("DOMContentLoaded", () => {

    cardCanvas = document.getElementById("card-canvas");
    if (!cardCanvas) return; // safety

    cardCtx = cardCanvas.getContext("2d");

    function resizeCardCanvas() {
        const rect = cardCanvas.parentElement.getBoundingClientRect();
        cardCanvas.width = rect.width;
        cardCanvas.height = rect.height;
    }

    resizeCardCanvas();
    window.addEventListener("resize", resizeCardCanvas);

    let cardParticles = [];

    /* BURST */
    function createCardBurst() {
        const x = Math.random() * cardCanvas.width;
        const y = Math.random() * cardCanvas.height / 2;

        for (let i = 0; i < 40; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;

            cardParticles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                color: randomColor()
            });
        }
    }

    /* FALL */
    function createFallingParticles() {
        cardParticles.push({
            x: Math.random() * cardCanvas.width,
            y: -10,
            vx: 0,
            vy: Math.random() * 2 + 1,
            alpha: 1,
            color: randomColor()
        });
    }

    function animateCard() {
        cardCtx.clearRect(0, 0, cardCanvas.width, cardCanvas.height);

        if (Math.random() < 0.05) createCardBurst();
        if (Math.random() < 0.2) createFallingParticles();

        cardParticles = cardParticles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= 0.01;

            cardCtx.globalAlpha = p.alpha;
            cardCtx.beginPath();
            cardCtx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            cardCtx.fillStyle = p.color;
            cardCtx.fill();

            return p.alpha > 0;
        });

        cardCtx.globalAlpha = 1;
        requestAnimationFrame(animateCard);
    }

    animateCard();

});

const flamesContainer = document.querySelector(".flames");

for (let i = 0; i < 20; i++) {
    const flame = document.createElement("span");
    flame.style.left = Math.random() * 100 + "%";
    flame.style.animationDuration = (1.5 + Math.random()) + "s";
    flame.style.animationDelay = Math.random() + "s";
    flamesContainer.appendChild(flame);
}


function typeWinner(text) {
    const element = document.getElementById("team-details");
    element.innerHTML = "";

    let i = 0;

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, 50); // speed (lower = faster)
        }
    }

    typing();
}