// ===============================
// PAGE NAVIGATION
// ===============================

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===============================
// LOGIN
// ===============================

function login() {

    const regNo = document.getElementById("regNo").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (regNo === "23CSE101" && password === "123456") {

        document.getElementById("loginPage").classList.add("hidden");

        document.getElementById("homePage").classList.remove("hidden");

        document.getElementById("bottomNav").classList.remove("hidden");

        message.innerText = "";

    } else {

        message.innerText =
            "Invalid login. Use 23CSE101 / 123456";

        message.style.color = "red";
    }
}


function forgotPassword() {

    alert(
        "Please contact your college office or technical support to reset your password."
    );
}


// ===============================
// LOGOUT
// ===============================

function logout() {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById("loginPage").classList.remove("hidden");

    document.getElementById("bottomNav").classList.add("hidden");
}


// ===============================
// COMPLAINT
// ===============================

function submitComplaint() {

    const category =
        document.getElementById("category").value;

    const complaint =
        document.getElementById("complaint").value;

    const message =
        document.getElementById("complaintMessage");

    if (category === "Select Category" || complaint.trim() === "") {

        message.innerText =
            "Please fill all required fields.";

        message.style.color = "red";

        return;
    }

    localStorage.setItem(
        "campusComplaint",
        JSON.stringify({
            category: category,
            complaint: complaint,
            status: "Submitted"
        })
    );

    message.innerText =
        "✅ Complaint submitted successfully!";

    message.style.color = "green";

    document.getElementById("complaint").value = "";
}


// ===============================
// CAMPUS AI
// ===============================

function askAI(type) {

    let answer = "";

    if (type === "library") {

        answer =
            "📚 The library is located near the Academic Block.";

    }

    else if (type === "attendance") {

        answer =
            "📊 Your current overall attendance is 87%.";

    }

    else if (type === "timetable") {

        answer =
            "🕐 Today's classes: Data Structures at 9 AM, DBMS at 10 AM and Mathematics at 11:15 AM.";

    }

    else if (type === "exam") {

        answer =
            "📝 Your next internal examination is in 5 days.";

    }

    addBotMessage(answer);
}


function sendAI() {

    const input =
        document.getElementById("aiInput");

    const text = input.value.trim();

    if (text === "") return;

    addUserMessage(text);

    let answer =
        "I'm Campus AI 🤖. Please try asking about attendance, timetable, library or exams.";

    const lowerText = text.toLowerCase();

    if (lowerText.includes("attendance")) {

        answer =
            "Your current attendance is 87%.";

    }

    else if (lowerText.includes("library")) {

        answer =
            "The library is located near the Academic Block.";

    }

    else if (lowerText.includes("timetable")) {

        answer =
            "Today's first class is Data Structures at 9:00 AM.";

    }

    else if (lowerText.includes("exam")) {

        answer =
            "Your next examination is in 5 days.";

    }

    addBotMessage(answer);

    input.value = "";
}


function addUserMessage(text) {

    const chat =
        document.getElementById("chatBox");

    const message =
        document.createElement("div");

    message.className = "user-message";

    message.innerText = text;

    chat.appendChild(message);

    chat.scrollTop = chat.scrollHeight;
}


function addBotMessage(text) {

    const chat =
        document.getElementById("chatBox");

    setTimeout(() => {

        const message =
            document.createElement("div");

        message.className = "bot-message";

        message.innerText = text;

        chat.appendChild(message);

        chat.scrollTop = chat.scrollHeight;

    }, 400);
}


// ===============================
// EMERGENCY
// ===============================

function emergencyAlert() {

    alert(
        "🚨 Emergency Alert\n\nPlease contact Campus Security or the College Office immediately."
    );
}


// ===============================
// LOAD SAVED COMPLAINT
// ===============================

window.addEventListener("load", () => {

    const savedComplaint =
        localStorage.getItem("campusComplaint");

    if (savedComplaint) {

        console.log(
            "Saved complaint:",
            JSON.parse(savedComplaint)
        );
    }

});