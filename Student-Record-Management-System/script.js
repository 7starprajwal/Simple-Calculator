let nameInput = document.getElementById("name-text");
let usnInput = document.getElementById("usn-text");
let saveBtn = document.getElementById("save");
let displayBtn = document.getElementById("display");
let searchBtn = document.getElementById("searchBtn");
let searchUSN = document.getElementById("searchUSN");

let successMsg = document.getElementById("successfully");
let recordTable = document.getElementById("recordTable");
let tableBody = document.getElementById("tableBody");
let result = document.getElementById("result");
let countBox = document.getElementById("countBox");

let students = JSON.parse(localStorage.getItem("students")) || [];

// Common function for messages
function msg(text, color) {
    successMsg.textContent = text;
    successMsg.style.color = color;
    setTimeout(() => successMsg.textContent = "", 3000);
}

// Update student count
function updateCount() {
    countBox.textContent = "Total Students: " + students.length;
}
updateCount();

// SAVE FUNCTION
saveBtn.onclick = function() {
    let nameValue = nameInput.value.trim();
    let usnValue = usnInput.value.trim().toUpperCase();

    if (nameValue === "") {
        msg("Name is required ❌", "red");
        return;
    }

    if (usnValue === "") {
        msg("USN is required ❌", "red");
        return;
    }

    let usnPattern = /^[0-9][A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{3}$/;
    if (!usnPattern.test(usnValue)) {
        msg("Invalid USN Format ❌ (Ex: 1HM23CS123)", "red");
        return;
    }

    let exists = students.some(s => s.usn === usnValue);
    if (exists) {
        msg("Already Added ❌", "red");
        return;
    }

    students.push({
        name: nameValue,
        usn: usnValue
    });
    localStorage.setItem("students", JSON.stringify(students));

    msg("Successfully Saved ✅", "green");

    nameInput.value = "";
    usnInput.value = "";

    updateCount();
};

// Load table
function loadTable(keyword = "") {
    tableBody.innerHTML = "";

    students.forEach((student, index) => {
        let highlightClass = student.usn.includes(keyword) ? "highlight" : "";
        tableBody.innerHTML += `
            <tr class="${highlightClass}">
                <td>${student.name}</td>
                <td>${student.usn}</td>
                <td><button class="delete-btn" onclick="deleteRecord(${index})">Delete</button></td>
            </tr>`;
    });
}

// Delete record
function deleteRecord(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    loadTable();
    updateCount();
}

// Show records
displayBtn.onclick = function() {
    result.style.display = "block";
    recordTable.style.display = "table";
    loadTable();
};

// Search records
searchBtn.onclick = function() {
    let keyword = searchUSN.value.trim().toUpperCase();

    if (keyword === "") {
        alert("Enter a USN or part of USN");
        return;
    }

    let found = students.some(s => s.usn.includes(keyword));
    if (!found) {
        alert("No Match Found ❌");
        return;
    }

    result.style.display = "block";
    recordTable.style.display = "table";
    loadTable(keyword);
};

// ENTER KEY feature
document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {

        let active = document.activeElement.id;

        if (active === "name-text" || active === "usn-text") {
            saveBtn.click();
        }

        if (active === "searchUSN") {
            searchBtn.click();
        }
    }
});