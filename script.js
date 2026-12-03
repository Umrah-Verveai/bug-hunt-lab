
const challenges = [
    {
        level: 1,
        title: "Personal Profile Page",
        description: "Fix HTML structure and CSS styling issues.",
        mission: "Repair the personal profile webpage so that headings and profile styling work correctly.",
        points: 50,
        missionImage: "images/level1.png",
        bugs: [
            "Missing closing heading tag",
            "Incorrect CSS color property",
            "Broken paragraph structure"
        ],

        hint: "Check heading tags, paragraph closing tags and CSS property names carefully.",

        html: `<h1>John Doe
<p>Frontend Developer<p>`,

        css: `h1 {
    font-color: blue;
}

p {
    font-size: 18px;
}`,
       
        validate: (html, css) =>
            /<h1>[\s\S]*<\/h1>/i.test(html) &&
            /<p>[\s\S]*<\/p>/i.test(html) &&
            !/font-color\s*:/i.test(css) &&
            /h1\s*\{[^}]*color\s*:/i.test(css)
    },

    {
        level: 2,
        title: "College Event Form",
        description: "Fix form and table issues.",
        mission: "Repair the registration form and improve its styling.",
        points: 100,
        missionImage: "images/level2.png",
        bugs: [
            "Missing form closing tag",
            "Button type issue",
            "Table border styling issue"
        ],

        hint: "Close the form properly, add type='submit' to the button and correct the table border property.",

        html: `<form>
    <input type="text" placeholder="Name">
    <br><br>
    <button>Register</button>
    <br><br>
<table>
    <tr>
        <th>Event</th>
        <th>Date</th>
    </tr>
    <tr>
        <td>Tech Fest</td>
        <td>December 10</td>
    </tr>
</table>`,

        css: `table {
    boder: 1px solid black;
}`,

        validate: (html, css) =>
            /<\/form>/i.test(html) &&
            /<button[^>]*type\s*=\s*["']submit["']/i.test(html) &&
            /table\s*\{[^}]*border\s*:/i.test(css) &&
            !/boder\s*:/i.test(css)
    },

    {
        level: 3,
        title: "Product Gallery",
        description: "Fix CSS Grid layout and card design.",
        mission: "Make products display correctly using CSS Grid.",
        points: 150,
        missionImage: "images/level3.png",
        bugs: [
            "Grid layout missing",
            "Card spacing issue",
            "Broken image styling"
        ],

        hint: "Use display: grid, grid-template-columns, gap and proper image sizing with object-fit.",

        html: `<div class="gallery">
    <div class="card">
        <img src="images/product1.jpg" alt="Product 1">
        <h3>Product 1</h3>
    </div>

    <div class="card">
        <img src="images/product2.jpg" alt="Product 2">
        <h3>Product 2</h3>
    </div>
</div>`,

        css: `.gallery {
    display: block;
    grid-template-columns: repeat(2, 1fr);
    gap: 0;
}

.card {
    padding: 0;
}

.card img {
    width: auto;
    height: auto;
}`,

        validate: (html, css) =>
            /display\s*:\s*grid\s*;/i.test(css) &&
            /grid-template-columns\s*:/i.test(css) &&
            /gap\s*:\s*[1-9]/i.test(css) &&
            /\.card\s*\{[^}]*padding\s*:\s*[1-9]/i.test(css) &&
            /\.card\s+img\s*\{[^}]*width\s*:\s*(100%|\d+px)/i.test(css) &&
            /\.card\s+img\s*\{[^}]*object-fit\s*:/i.test(css)
    },

    {
        level: 4,
        title: "Responsive Navigation",
        description: "Fix Flexbox and responsive behaviour.",
        mission: "Repair navigation layout on desktop and mobile.",
        points: 200,
        missionImage: "images/level4.png",
        bugs: [
            "Broken Flexbox layout",
            "Missing media query",
            "Alignment issue"
        ],

        hint: "Use display: flex, justify-content, align-items and a mobile media query.",

        html: `<nav>
    <a href="#">Home</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
</nav>`,

        css: `nav {
    display: block;
    justify-content: center;
    align-items: flex-start;
}

@media(max-width:600px) {
    nav {
        flex-direction: row;
    }
}`,

        validate: (html, css) =>
            /nav\s*\{[^}]*display\s*:\s*flex\s*;/i.test(css) &&
            /nav\s*\{[^}]*justify-content\s*:\s*space-between/i.test(css) &&
            /nav\s*\{[^}]*align-items\s*:\s*center/i.test(css) &&
            /@media\s*\(max-width\s*:\s*600px\)/i.test(css) &&
            /flex-direction\s*:\s*column/i.test(css)
    },

    {
        level: 5,
        title: "Student Dashboard",
        description: "Fix advanced responsive dashboard layout.",
        mission: "Use CSS Grid and responsive sizing correctly.",
        points: 250,
        missionImage: "images/level5.png",
        bugs: [
            "Broken dashboard grid",
            "Responsive issue",
            "Incorrect sizing"
        ],

        hint: "Use CSS Grid with repeat(auto-fit, minmax()), responsive media queries and min-width: 0.",

        html: `<div class="dashboard">
    <div class="dashboard-card">Students</div>
    <div class="dashboard-card">Courses</div>
    <div class="dashboard-card">Projects</div>
</div>`,

        css: `.dashboard {
    display: block;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
}

.dashboard-card {
    width: 400px;
}`,

        validate: (html, css) =>
            /\.dashboard\s*\{[^}]*display\s*:\s*grid\s*;/i.test(css) &&
            /grid-template-columns\s*:[^;]*minmax\s*\(/i.test(css) &&
            /gap\s*:\s*[1-9]/i.test(css) &&
            /@media/i.test(css) &&
            /\.dashboard-card\s*\{[^}]*min-width\s*:\s*0/i.test(css) &&
            !/\.dashboard-card\s*\{[^}]*width\s*:\s*400px/i.test(css)
    }
];


// =====================================
// GAME VARIABLES
// =====================================

let currentChallenge = 0;
let score = 0;
let completed = [];

let gameStarted = false;
let congratsShown = false;


// =====================================
// DOM ELEMENTS
// =====================================
const internName = document.getElementById("internName");
const startBtn = document.getElementById("startBtn");
const workspace = document.getElementById("workspace");
const challengeList = document.getElementById("challengeList");
const htmlEditor = document.getElementById("htmlEditor");
const cssEditor = document.getElementById("cssEditor");
const preview = document.getElementById("preview");
const feedback = document.getElementById("feedback");

const hintBtn = document.getElementById("hintBtn");
const hintText = document.getElementById("hintText");
const nextBtn = document.getElementById("nextBtn");
const missionImage =
    document.getElementById("missionImage");


// =====================================
// LOAD CHALLENGE
// =====================================

function loadChallenge(index) {

    if (index < 0 || index >= challenges.length) return;

    currentChallenge = index;

    const challenge = challenges[index];

    document.getElementById("levelLabel").textContent =
        `LEVEL ${challenge.level}`;

    document.getElementById("challengeTitle").textContent =
        challenge.title;

    document.getElementById("challengeDescription").textContent =
        challenge.description;

    document.getElementById("mission").textContent =
        challenge.mission;
    
    missionImage.src = challenge.missionImage;

    document.querySelector(".points").textContent =
        `⭐ ${challenge.points} POINTS`;

    htmlEditor.value = challenge.html;
    cssEditor.value = challenge.css;

    hintText.classList.add("hidden");
    hintText.textContent = challenge.hint;

    const bugList = document.getElementById("bugList");

    bugList.replaceChildren();

    challenge.bugs.forEach(bug => {

        const item = document.createElement("div");

        item.className = "bug-item";
        item.textContent = bug;

        bugList.appendChild(item);
    });

    renderChallengeList();

    runPreview();

    nextBtn.disabled =
        !completed.includes(index) ||
        index === challenges.length - 1;

    feedback.className = "feedback";

    feedback.textContent =
        "Start by inspecting the code and finding the bugs!";
}


// =====================================
// RENDER CHALLENGE LIST
// =====================================

function renderChallengeList() {

    challengeList.replaceChildren();

    challenges.forEach((challenge, index) => {

        const button = document.createElement("button");

        button.className = "challenge-item";

        if (index === currentChallenge) {
            button.classList.add("active");
        }

        if (completed.includes(index)) {
            button.classList.add("done");
        }

        button.type = "button";

        const title = document.createElement("strong");
        title.textContent = `Level ${challenge.level}`;

        const subtitle = document.createElement("small");
        subtitle.textContent = challenge.title;

        button.append(title, subtitle);

        // Allow access only to unlocked challenges
        const unlocked =
            index === 0 || completed.includes(index - 1);

        button.disabled = !unlocked;

        button.addEventListener("click", () => {

            if (unlocked) {
                selectChallenge(index);
            }

        });

        challengeList.appendChild(button);

    });
}


// =====================================
// SELECT CHALLENGE
// =====================================

function selectChallenge(index) {
    loadChallenge(index);
}


// =====================================
// RUN PREVIEW
// =====================================

function runPreview() {

    const html = htmlEditor.value;
    const css = cssEditor.value;

    const documentContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">

            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 15px;
                }

                ${css}
            </style>
        </head>

        <body>
            ${html}
        </body>
        </html>
    `;

    preview.srcdoc = documentContent;
}


// =====================================
// UPDATE GAME STATS
// =====================================

function updateStats() {

    document.getElementById("totalScore").textContent =
        `⭐ ${score} Points`;

    document.getElementById("scoreCard").textContent =
        score;

    document.getElementById("completedCount").textContent =
        `${completed.length}/5`;

    const progress =
        (completed.length / challenges.length) * 100;

    document.getElementById("progressPercent").textContent =
        `${Math.round(progress)}%`;

    document.getElementById("progressBar").style.width =
        `${progress}%`;

    document.getElementById("progressText").textContent =
        `${completed.length} of 5 challenges completed`;
}


// =====================================
// CHECK SOLUTION
// =====================================

function checkSolution() {

    const challenge = challenges[currentChallenge];

    const html = htmlEditor.value;
    const css = cssEditor.value;

    const htmlErrors = validateHTMLStructure(html);

    const cssValid = challenge.validate(html, css);

    const valid = htmlErrors.length === 0 && cssValid;

    if (valid) {

        if (!completed.includes(currentChallenge)) {

            completed.push(currentChallenge);

            score += challenge.points;

            feedback.className = "feedback success";

            feedback.textContent =
                `✅ Great job! You earned ${challenge.points} points!`;

        } else {

            feedback.className = "feedback success";

            feedback.textContent =
                "✅ This challenge is already completed!";
        }

        updateStats();

        renderChallengeList();

        nextBtn.disabled =
            !completed.includes(currentChallenge) ||
            currentChallenge === challenges.length - 1;

    } else {

        feedback.className = "feedback error";

        feedback.textContent =
            "❌ Your solution still contains bugs. Check your HTML and CSS again.";

        nextBtn.disabled = true;
    }

    if (completed.length === challenges.length) {

    feedback.className = "feedback success";

    feedback.textContent =
        `🏆 Congratulations ${internName.value}! You completed all challenges with ${score} points!`;


}
}


// =====================================
// RESET CHALLENGE
// =====================================

function resetChallenge() {

    const challenge = challenges[currentChallenge];

    htmlEditor.value = challenge.html;
    cssEditor.value = challenge.css;

    runPreview();

    feedback.className = "feedback";

    feedback.textContent =
        "Challenge reset successfully.";

    nextBtn.disabled =
        !completed.includes(currentChallenge) ||
        currentChallenge === challenges.length - 1;
}


// =====================================
// EVENT LISTENERS
// =====================================

// Run preview
document
    .getElementById("runBtn")
    .addEventListener("click", runPreview);


function validateHTMLStructure(html) {

    const parser = new DOMParser();

    const doc = parser.parseFromString(html, "text/html");

    const errors = [];

    // Detect parser errors
    const parserErrors = doc.querySelectorAll("parsererror");

    if (parserErrors.length > 0) {
        errors.push("Invalid HTML structure.");
    }

    // Check whether required elements exist
    const challenge = challenges[currentChallenge];

    if (challenge.level === 1) {
        if (!doc.querySelector("h1")) {
            errors.push("Missing h1 heading.");
        }

        if (!doc.querySelector("p")) {
            errors.push("Missing paragraph.");
        }
    }

    if (challenge.level === 2) {
        if (!doc.querySelector("form")) {
            errors.push("Missing form element.");
        }

        if (!doc.querySelector("form button[type='submit']")) {
            errors.push("Submit button is missing or incorrectly configured.");
        }

        if (!doc.querySelector("table")) {
            errors.push("Missing table.");
        }
    }

    if (challenge.level === 3) {
        if (!doc.querySelector(".gallery")) {
            errors.push("Missing gallery container.");
        }

        if (doc.querySelectorAll(".card").length < 2) {
            errors.push("At least two product cards are required.");
        }

        if (doc.querySelectorAll(".card img").length < 2) {
            errors.push("Product images are missing.");
        }
    }

    if (challenge.level === 4) {
        if (!doc.querySelector("nav")) {
            errors.push("Missing navigation element.");
        }

        if (doc.querySelectorAll("nav a").length < 3) {
            errors.push("Navigation links are missing.");
        }
    }

    if (challenge.level === 5) {
        if (!doc.querySelector(".dashboard")) {
            errors.push("Missing dashboard container.");
        }

        if (doc.querySelectorAll(".dashboard-card").length < 3) {
            errors.push("Dashboard cards are missing.");
        }
    }

    return errors;
}

// Check solution
document
    .getElementById("checkBtn")
    .addEventListener("click", checkSolution);


// Reset challenge
document
    .getElementById("resetBtn")
    .addEventListener("click", resetChallenge);


// Show / hide hint
hintBtn.addEventListener("click", () => {

    hintText.classList.toggle("hidden");
});


// Next challenge
nextBtn.addEventListener("click", () => {

    const nextIndex = currentChallenge + 1;

    if (
        completed.includes(currentChallenge) &&
        nextIndex < challenges.length
    ) {

        loadChallenge(nextIndex);

    }

});

startBtn.addEventListener("click", () => {

    const studentName = internName.value.trim();

    if (studentName === "") {
        alert("Please enter your name before starting!");
        internName.focus();
        return;
    }

    gameStarted = true;

    // Lock the name after starting
    internName.disabled = true;
    startBtn.disabled = true;

    // Unlock the challenges
    workspace.hidden = false;

    // Load the first challenge
    loadChallenge(0);

    updateStats();
    
    document.getElementById("challengeTitle").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// =====================================
// INITIALIZE GAME
// =====================================

workspace.hidden = true;

nextBtn.disabled = true;

updateStats();
