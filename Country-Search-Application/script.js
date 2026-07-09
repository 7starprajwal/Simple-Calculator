// Mock Data
const teams = [{
        name: "Mumbai Indians",
        played: 14,
        won: 9,
        lost: 5
    },
    {
        name: "Chennai Super Kings",
        played: 14,
        won: 8,
        lost: 6
    },
    {
        name: "Royal Challengers Bangalore",
        played: 14,
        won: 7,
        lost: 7
    },
    {
        name: "Kolkata Knight Riders",
        played: 14,
        won: 6,
        lost: 8
    }
];

const matches = [{
        teamA: "MI",
        teamB: "KKR",
        result: "MI won by 7 wkts"
    },
    {
        teamA: "CSK",
        teamB: "RCB",
        result: "RCB won by 18 runs"
    },
    {
        teamA: "MI",
        teamB: "CSK",
        result: "MI won by 3 runs"
    }
];

const topRuns = [{
        player: "Rohit Sharma",
        runs: 540
    },
    {
        player: "Virat Kohli",
        runs: 512
    },
    {
        player: "Faf du Plessis",
        runs: 468
    }
];

const topWickets = [{
        player: "Jasprit Bumrah",
        wkts: 18
    },
    {
        player: "Yuzvendra Chahal",
        wkts: 17
    },
    {
        player: "Trent Boult",
        wkts: 16
    }
];

// Generate Team Cards
let teamHTML = "";
teams.forEach(t => {
    teamHTML += `
        <div class="card">
            <div class="title">${t.name}</div>
            <div class="small-text">Played: ${t.played}</div>
            <div class="small-text">Won: ${t.won} | Lost: ${t.lost}</div>
        </div>
    `;
});
document.getElementById("teamCards").innerHTML = teamHTML;

// Recent Matches
let matchHTML = "";
matches.forEach(m => {
    matchHTML += `
        <div>
            <strong>${m.teamA} vs ${m.teamB}</strong><br>
            <span class="small-text">${m.result}</span>
        </div>
    `;
});
document.getElementById("matchList").innerHTML = matchHTML;

// Runs List
let runHTML = "";
topRuns.forEach(r => {
    runHTML += `<li>${r.player} - ${r.runs} runs</li>`;
});
document.getElementById("runList").innerHTML = runHTML;

// Wickets List
let wktHTML = "";
topWickets.forEach(w => {
    wktHTML += `<li>${w.player} - ${w.wkts} wickets</li>`;
});
document.getElementById("wicketList").innerHTML = wktHTML;

// PIE CHART (Pure JS)
const canvas = document.getElementById("pieChart");
const ctx = canvas.getContext("2d");

const data = teams.map(t => t.won);
const labels = teams.map(t => t.name);

const colors = ["#ff6f61", "#6c5ce7", "#00b894", "#fdcb6e"];

let total = data.reduce((a, b) => a + b, 0);
let startAngle = 0;

for (let i = 0; i < data.length; i++) {
    let sliceAngle = (data[i] / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.fillStyle = colors[i];
    ctx.moveTo(125, 125);
    ctx.arc(125, 125, 120, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fill();

    startAngle += sliceAngle;
}