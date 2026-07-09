// =========================
// APP CONFIG
// =========================
const APP_CONFIG = {
    STORAGE_KEY: 'vtu_cse_predictor_v2',
    SUBJECTS: {
        1: [
            "BMATS101 - Mathematics for CSE Stream-I",
            "BPHYS102 - Physics for CSE Stream",
            "BPOPS103 - Principles of Programming Using C",
            "BENGK106 - Communicative English",
            "BICOK107 - Indian Constitution",
            "BIDTK158 - Innovation and Design Thinking",
            "BESCK104D - Introduction to Mechanical Engineering",
            "BETCK105F - Waste Management"
        ],
        2: [
            "BMATS201 - Mathematics-II for CSE Stream",
            "BCHES202 - Applied Chemistry for CSE Stream",
            "BCEDK203 - Computer-Aided Engineering Drawing",
            "BPWSK206 - Professional Writing Skills in English",
            "BSKSK207 - Samskrutika Kannada",
            "BSFHK258 - Scientific Foundations of Health",
            "BESCK204A - Introduction to Civil Engineering",
            "BPLCK205D - Introduction to C++ Programming"
        ],
        3: [
            "BCS301 - Mathematics for Computer Science",
            "BCS302 - Digital Design & Computer Organization",
            "BCS303 - Operating Systems",
            "BCS304 - Data Structures and Applications",
            "BCSL305 - Data Structures Lab",
            "BSCK307 - Social Connect and Responsibility",
            "BPEK359 - Physical Education",
            "BCS306A - Object Oriented Programming with Java",
            "BCS358D - Data Visualization with Python"
        ],
        4: [
            "BCS401 - Analysis & Design of Algorithms",
            "BCS402 - Microcontrollers",
            "BCS403 - Database Management Systems",
            "BCSL404 - A&D Algorithms Lab",
            "BBOC407 - Biology for Computer Engineers",
            "BUHK408 - Universal Human Values",
            "BPEK459 - Physical Education",
            "BCS456B - Capacity Planning for IT",
            "BCS405B - Graph Theory"
        ],
        5: [
            "TOC - Theory of Computation",
            "CN - Computer Networks",
            "SE - Software Engineering",
            "DB - Database Design",
            "AI - Artificial Intelligence (Elective)",
            "ML - Machine Learning (Elective)",
            "CLD - Cloud Computing (Elective)",
            "CSec - Cyber Security (Elective)"
        ],
        6: [
            "Compiler Design",
            "Distributed Systems",
            "Mobile Computing",
            "Information Retrieval",
            "Data Analytics",
            "Blockchain",
            "IoT",
            "HCI"
        ],
        7: [
            "Project Phase I",
            "Big Data Systems",
            "Advanced Algorithms",
            "Elective - ML",
            "Elective - Cloud",
            "Elective - Parallel"
        ],
        8: [
            "Project Phase II",
            "Information Security Management",
            "Software Testing & QA",
            "Elective - AI",
            "Elective - DevOps",
            "Open Elective - Entrepreneurship"
        ]
    }
};

// =========================
// DOM REFERENCES
// =========================
const DOM = {
    inputs: {
        usn: document.getElementById('usn'),
        sem: document.getElementById('sem'),
        branch: document.getElementById('branch'),
        subjectSelect: document.getElementById('subjectSelect'),
        subjectInput: document.getElementById('subjectInput'),
        internal1: document.getElementById('internal1'),
        internal2: document.getElementById('internal2'),
        assign1: document.getElementById('assign1'),
        assign2: document.getElementById('assign2'),
        attendance: document.getElementById('attendance'),
        prevMarks: document.getElementById('prevMarks')
    },
    buttons: {
        save: document.getElementById('saveBtn'),
        clear: document.getElementById('clearFormBtn'),
        pdf: document.getElementById('downloadPdfBtn')
    },
    displays: {
        score: document.getElementById('scoreVal'),
        grade: document.getElementById('gradeVal'),
        result: document.getElementById('resultVal')
    },
    controls: {
        search: document.getElementById('searchInput'),
        sort: document.getElementById('sortSelect')
    },
    charts: {
        main: document.getElementById('chartCanvas'),
        topScorers: document.getElementById('chartTopScorers'),
        avgSem: document.getElementById('chartAvgBySem'),
        passFail: document.getElementById('chartPassFail'),
        topSubjects: document.getElementById('chartTopSubjects'),
        trend: document.getElementById('chartTrend')
    },
    table: {
        body: document.querySelector('#recordsTable tbody')
    },
    views: document.querySelectorAll('.view'),
    navItems: document.querySelectorAll('.nav-item')
};

// =========================
// APP STATE
// =========================
let appState = {
    records: [],
    editingId: null,
    mainChart: null,
    reportsCharts: {}
};

// =========================
// UTIL FUNCTIONS
// =========================
const utils = {
    clamp(value, min = 0, max = 100) {
        const n = Number(value);
        return isNaN(n) ? min : Math.max(min, Math.min(max, n));
    },

    formatUSN(usn) {
        return usn ? usn.trim().toUpperCase() : "";
    },

    now() {
        return Date.now();
    },

    escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    },

    notify(msg) {
        alert(msg);
    }
};

// =========================
// STORAGE
// =========================
const storage = {
    load() {
        try {
            const data = localStorage.getItem(APP_CONFIG.STORAGE_KEY);
            appState.records = data ? JSON.parse(data) : [];
        } catch {
            appState.records = [];
        }
    },

    save() {
        localStorage.setItem(APP_CONFIG.STORAGE_KEY, JSON.stringify(appState.records));
    }
};

// =========================
// SCORE ENGINE
// =========================
const scoring = {
    normalize(value, max) {
        return Math.min(1, (Number(value) || 0) / max);
    },

    calculateScore(record) {
        const i1 = this.normalize(record.internal1, 50);
        const i2 = this.normalize(record.internal2, 50);
        const a1 = this.normalize(record.assign1, 10);
        const a2 = this.normalize(record.assign2, 10);
        const att = this.normalize(record.attendance, 100);

        const maxPrev = record.sem <= 2 ? 800 : 900;
        const prev = this.normalize(record.prevMarks, maxPrev);

        const score = (
            i1 * 0.15 +
            i2 * 0.15 +
            a1 * 0.075 +
            a2 * 0.075 +
            att * 0.25 +
            prev * 0.30
        ) * 100;

        return Math.round(score * 100) / 100;
    },

    getPerformance(score) {
        if (score >= 80) return "Excellent";
        if (score >= 60) return "Good";
        if (score >= 40) return "Average";
        return "Poor";
    },

    getResult(score) {
        return score >= 35 ? "PASS" : "FAIL";
    }
};

// =========================
// NAVIGATION
// =========================
const navigation = {
    init() {
        DOM.navItems.forEach(btn =>
            btn.addEventListener("click", navigation.handleClick)
        );
    },

    handleClick(e) {
        const target = e.currentTarget.dataset.target;

        DOM.navItems.forEach(btn => btn.classList.remove("active"));
        e.currentTarget.classList.add("active");

        DOM.views.forEach(view => view.classList.remove("active"));
        document.getElementById(target).classList.add("active");

        if (target === "dashboard") charts.updateMain();
        if (target === "records") table.render();
        if (target === "reports") reports.update();
    }
};

// =========================
// FORM LOGIC
// =========================
const form = {
    populateSubjects(sem) {
        const list = APP_CONFIG.SUBJECTS[sem];
        DOM.inputs.subjectSelect.innerHTML = `<option value="">-- Select Subject --</option>`;

        if (!list) return;

        list.forEach(sub => {
            const op = document.createElement("option");
            op.value = sub;
            op.textContent = sub;
            DOM.inputs.subjectSelect.appendChild(op);
        });
    },

    clear() {
        appState.editingId = null;
        Object.values(DOM.inputs).forEach(i => (i.value = ""));
        DOM.inputs.branch.value = "CSE";
        DOM.displays.score.textContent = "-";
        DOM.displays.grade.textContent = "-";
        DOM.displays.result.textContent = "-";
    },

    getData() {
        return {
            usn: utils.formatUSN(DOM.inputs.usn.value) || `AUTO${utils.now()}`,
            sem: Number(DOM.inputs.sem.value) || 0,
            branch: DOM.inputs.branch.value || "CSE",
            subject: DOM.inputs.subjectSelect.value,
            internal1: utils.clamp(DOM.inputs.internal1.value, 0, 50),
            internal2: utils.clamp(DOM.inputs.internal2.value, 0, 50),
            assign1: utils.clamp(DOM.inputs.assign1.value, 0, 10),
            assign2: utils.clamp(DOM.inputs.assign2.value, 0, 10),
            attendance: utils.clamp(DOM.inputs.attendance.value, 0, 100),
            prevMarks: Number(DOM.inputs.prevMarks.value) || 0,
            timestamp: utils.now()
        };
    },

    save() {
        const data = form.getData();

        if (!data.sem || !data.subject) {
            utils.notify("Semester and Subject are required");
            return;
        }

        const calculatedScore = scoring.calculateScore(data);

        const record = {
            ...data,
            id: appState.editingId || `id_${Math.random().toString(36).slice(2)}`,
            score: calculatedScore,
            performance: scoring.getPerformance(calculatedScore),
            result: scoring.getResult(calculatedScore)
        };

        if (appState.editingId) {
            const idx = appState.records.findIndex(r => r.id === appState.editingId);
            if (idx !== -1) appState.records[idx] = record;
        } else {
            appState.records.push(record);
        }

        storage.save();
        table.render();
        charts.updateMain();
        reports.update();

        DOM.displays.score.textContent = record.score;
        DOM.displays.grade.textContent = record.performance;
        DOM.displays.result.textContent = record.result;

        form.clear();
    },

    edit(id) {
        const r = appState.records.find(x => x.id === id);
        if (!r) return;

        appState.editingId = id;

        DOM.inputs.usn.value = r.usn;
        DOM.inputs.sem.value = r.sem;
        DOM.inputs.branch.value = r.branch;
        DOM.inputs.internal1.value = r.internal1;
        DOM.inputs.internal2.value = r.internal2;
        DOM.inputs.assign1.value = r.assign1;
        DOM.inputs.assign2.value = r.assign2;
        DOM.inputs.attendance.value = r.attendance;
        DOM.inputs.prevMarks.value = r.prevMarks;

        form.populateSubjects(r.sem);
        DOM.inputs.subjectSelect.value = r.subject;

        DOM.displays.score.textContent = r.score;
        DOM.displays.grade.textContent = r.performance;
        DOM.displays.result.textContent = r.result;
    }
};

// =========================
// TABLE LOGIC
// =========================
const table = {
    render() {
        let list = [...appState.records];
        const q = DOM.controls.search.value.toLowerCase();
        const sort = DOM.controls.sort.value;

        if (q)
            list = list.filter(r =>
                `${r.usn} ${r.branch} ${r.subject} ${r.sem}`.toLowerCase().includes(q)
            );

        if (sort === "highest") list.sort((a, b) => b.score - a.score);
        else if (sort === "lowest") list.sort((a, b) => a.score - b.score);
        else if (sort === "attendanceDesc") list.sort((a, b) => b.attendance - a.attendance);
        else list.sort((a, b) => b.timestamp - a.timestamp);

        DOM.table.body.innerHTML = "";

        list.forEach(r => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${utils.escapeHtml(r.usn)}</td>
                <td>${r.sem}</td>
                <td>${r.branch}</td>
                <td>${utils.escapeHtml(r.subject)}</td>
                <td>${r.score}</td>
                <td>${r.performance}</td>
                <td>${r.result}</td>
                <td>
                    <button class="action-btn action-edit" onclick="form.edit('${r.id}')">Edit</button>
                    <button class="action-btn action-delete" onclick="table.delete('${r.id}')">Delete</button>
                    <button class="action-btn action-pdf" onclick="pdf.generate('${r.id}')">PDF</button>
                </td>
            `;
            DOM.table.body.appendChild(tr);
        });
    },

    delete(id) {
        if (confirm("Delete this record?")) {
            appState.records = appState.records.filter(r => r.id !== id);
            storage.save();
            table.render();
            charts.updateMain();
            reports.update();
        }
    }
};

// =========================
// MAIN CHART
// =========================
const charts = {
    initMain() {
        const ctx = DOM.charts.main.getContext("2d");

        appState.mainChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: [],
                datasets: [{
                    label: "Score",
                    data: [],
                    backgroundColor: "rgba(255,45,85,0.9)",
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });

        charts.updateMain();
    },

    updateMain() {
        if (!appState.mainChart) return;

        const top = [...appState.records]
            .sort((a, b) => b.score - a.score)
            .slice(0, 8);

        appState.mainChart.data.labels = top.map(r => r.usn);
        appState.mainChart.data.datasets[0].data = top.map(r => r.score);

        appState.mainChart.update("none");
    }
};

// =========================
// REPORTS CHARTS
// =========================
const reports = {
    init() {
        const create = (id, config) =>
            new Chart(DOM.charts[id].getContext("2d"), config);

        appState.reportsCharts = {
            topScorers: create("topScorers", {
                type: "bar",
                data: {
                    labels: [],
                    datasets: [{
                        data: [],
                        backgroundColor: "#ff6b81"
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            }),

            avgSem: create("avgSem", {
                type: "bar",
                data: {
                    labels: [],
                    datasets: [{
                        data: [],
                        backgroundColor: "#ffb3c7"
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            }),

            passFail: create("passFail", {
                type: "pie",
                data: {
                    labels: ["PASS", "FAIL"],
                    datasets: [{
                        data: [0, 0],
                        backgroundColor: ["#10b981", "#ef4444"]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            }),

            topSubjects: create("topSubjects", {
                type: "bar",
                data: {
                    labels: [],
                    datasets: [{
                        data: [],
                        backgroundColor: "#ff9aa8"
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            }),

            trend: create("trend", {
                type: "line",
                data: {
                    labels: [],
                    datasets: [{
                        label: "Avg Score",
                        data: [],
                        borderColor: "#ff2d55",
                        backgroundColor: "rgba(255,45,85,0.1)",
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            })
        };
    },

    update() {
        if (!appState.reportsCharts.topScorers) reports.init();

        // Top Scorers
        const top = [...appState.records].sort((a, b) => b.score - a.score).slice(0, 8);
        const ch1 = appState.reportsCharts.topScorers;
        ch1.data.labels = top.map(r => r.usn);
        ch1.data.datasets[0].data = top.map(r => r.score);
        ch1.update("none");

        // Avg by Sem
        const semMap = {};
        appState.records.forEach(r => {
            if (!semMap[r.sem]) semMap[r.sem] = [];
            semMap[r.sem].push(r.score);
        });

        const sems = Object.keys(semMap).sort((a, b) => a - b);
        const ch2 = appState.reportsCharts.avgSem;
        ch2.data.labels = sems;
        ch2.data.datasets[0].data = sems.map(sem =>
            Math.round((semMap[sem].reduce((a, b) => a + b, 0) / semMap[sem].length) * 100) / 100
        );
        ch2.update("none");

        // Pass vs Fail
        const pass = appState.records.filter(r => r.result === "PASS").length;
        const fail = appState.records.length - pass;

        const ch3 = appState.reportsCharts.passFail;
        ch3.data.datasets[0].data = [pass, fail];
        ch3.update("none");

        // Top Subjects
        const subMap = {};
        appState.records.forEach(r => {
            subMap[r.subject] = (subMap[r.subject] || 0) + 1;
        });

        const topSub = Object.entries(subMap).sort((a, b) => b[1] - a[1]).slice(0, 8);

        const ch4 = appState.reportsCharts.topSubjects;
        ch4.data.labels = topSub.map(x => x[0]);
        ch4.data.datasets[0].data = topSub.map(x => x[1]);
        ch4.update("none");

        // Trend
        const monthly = {};
        appState.records.forEach(r => {
            const d = new Date(r.timestamp);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
            if (!monthly[key]) monthly[key] = [];
            monthly[key].push(r.score);
        });

        const months = Object.keys(monthly).sort();
        const ch5 = appState.reportsCharts.trend;
        ch5.data.labels = months;
        ch5.data.datasets[0].data = months.map(m =>
            Math.round((monthly[m].reduce((a, b) => a + b, 0) / monthly[m].length) * 100) / 100
        );
        ch5.update("none");
    }
};

// =========================
// PDF GENERATOR
// =========================
const pdf = {
    generate(id) {
        const r = appState.records.find(rec => rec.id === id);
        if (!r) return;

        const {
            jsPDF
        } = window.jspdf;
        const doc = new jsPDF();

        let y = 20;
        doc.setFontSize(18);
        doc.text("VTU CSE Performance Report", 20, y);
        y += 15;

        const fields = [
            ["USN", r.usn],
            ["Semester", r.sem],
            ["Branch", r.branch],
            ["Subject", r.subject],
            ["Internal 1", `${r.internal1}/50`],
            ["Internal 2", `${r.internal2}/50`],
            ["Assignment 1", `${r.assign1}/10`],
            ["Assignment 2", `${r.assign2}/10`],
            ["Attendance", `${r.attendance}%`],
            ["Previous Sem", r.prevMarks],
            ["Predicted Score", `${r.score}/100`],
            ["Performance", r.performance],
            ["Result", r.result]
        ];

        doc.setFontSize(12);
        fields.forEach(([label, value], i) => {
            doc.text(`${label}: ${value}`, 20, y + i * 8);
        });

        doc.save(`${r.usn}_${r.subject.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`);
    }
};

// =========================
// EVENT LISTENERS
// =========================
const events = {
    init() {
        DOM.inputs.usn.addEventListener("input", function() {
            const pos = this.selectionStart;
            this.value = utils.formatUSN(this.value);
            this.selectionEnd = pos;
        });

        DOM.inputs.sem.addEventListener("input", () => {
            form.populateSubjects(Number(DOM.inputs.sem.value));
        });

        DOM.inputs.subjectInput.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                const v = e.target.value.trim();
                if (!v) return;

                let found = false;
                [...DOM.inputs.subjectSelect.options].forEach(op => {
                    if (op.value.toLowerCase() === v.toLowerCase()) {
                        op.selected = true;
                        found = true;
                    }
                });

                if (!found) {
                    const op = document.createElement("option");
                    op.value = v;
                    op.textContent = v + " (Custom)";
                    op.selected = true;
                    DOM.inputs.subjectSelect.appendChild(op);
                }

                e.target.value = "";
            }
        });

        DOM.buttons.save.addEventListener("click", form.save);
        DOM.buttons.clear.addEventListener("click", form.clear);

        DOM.controls.search.addEventListener("input", table.render);
        DOM.controls.sort.addEventListener("change", table.render);

        navigation.init();
    }
};

// =========================
// INIT APP
// =========================
function initApp() {
    storage.load();
    events.init();
    table.render();

    setTimeout(() => {
        charts.initMain();
        if (document.getElementById("reports").classList.contains("active")) {
            reports.init();
            reports.update();
        }
    }, 200);
}

document.addEventListener("DOMContentLoaded", initApp);

// GLOBAL EXPORT
window.form = form;
window.table = table;
window.pdf = pdf;
