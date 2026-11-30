const challenges = [
{
    level: 1,
    title: "Personal Profile Page",
    description: "Fix HTML structure and CSS styling issues.",
    mission: "Repair the personal profile webpage so that headings and profile styling work correctly.",
    points: 50,
    bugs: [
        "Missing closing heading tag",
        "Incorrect CSS color property",
        "Broken paragraph structure"
    ],
    hint: "Check heading tags and CSS property names carefully.",
    html: `<h1>John Doe</h1>
<p>Frontend Developer</p>`,

    css: `h1{
color:blue;
}
p{
font-size:18px;
}`,

    validate: (html, css) =>
        html.includes("</h1>") &&
        html.includes("<p>") &&
        css.includes("color")
},
{
    level: 2,
    title: "College Event Form",
    description: "Fix form and table issues.",
    mission: "Repair the registration form and improve its styling.",
    points: 100,
    bugs: [
        "Missing form closing tag",
        "Button type issue",
        "Table border styling issue"
    ],
    hint: "Ensure forms and tables are properly structured.",
    html: `<form>
<input placeholder="Name">
<button type="submit">Register</button>
</form>`,

    css: `table{
border:1px solid black;
}`,

    validate: (html, css) =>
        html.includes("</form>") &&
        html.includes('type="submit"')
},
{
    level: 3,
    title: "Product Gallery",
    description: "Fix CSS Grid layout and card design.",
    mission: "Make products display correctly using grid.",
    points: 150,
    bugs: [
        "Grid layout missing",
        "Card spacing issue",
        "Broken image styling"
    ],
    hint: "Look for display:grid and grid-template-columns.",
    html: `<div class="gallery">
<div class="card">Product 1</div>
<div class="card">Product 2</div>
</div>`,

    css: `.gallery{
display:grid;
grid-template-columns:repeat(2,1fr);
gap:15px;
}`,

    validate: (html, css) =>
        css.includes("display:grid") ||
        css.includes("display: grid")
},
{
    level: 4,
    title: "Responsive Navigation",
    description: "Fix Flexbox and responsive behaviour.",
    mission: "Repair navigation layout on desktop and mobile.",
    points: 200,
    bugs: [
        "Broken Flexbox",
        "Missing media query",
        "Alignment issue"
    ],
    hint: "Use display:flex and @media rules.",
    html: `<nav>
<a>Home</a>
<a>About</a>
<a>Contact</a>
</nav>`,

    css: `nav{
display:flex;
justify-content:space-between;
}

@media(max-width:600px){
nav{
flex-direction:column;
}
}`,

    validate: (html, css) =>
        css.includes("display:flex") ||
        css.includes("display: flex")
},
{
    level: 5,
    title: "Student Dashboard",
    description: "Fix advanced responsive dashboard layout.",
    mission: "Use grid layout and responsiveness correctly.",
    points: 250,
    bugs: [
        "Broken dashboard grid",
        "Responsive issue",
        "Incorrect sizing"
    ],
    hint: "Dashboard should use CSS Grid.",
    html: `<div class="dashboard">
<div>Students</div>
<div>Courses</div>
<div>Projects</div>
</div>`,

    css: `.dashboard{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:20px;
}`,

    validate: (html, css) =>
        css.includes("grid-template-columns")
}
];

let currentChallenge = 0;
let score = 0;
let completed = [];

const challengeList = document.getElementById("challengeList");
const htmlEditor = document.getElementById("htmlEditor");
const cssEditor = document.getElementById("cssEditor");
const preview = document.getElementById("preview");
const feedback = document.getElementById("feedback");
const hintBtn = document.getElementById("hintBtn");
const hintText = document.getElementById("hintText");
const nextBtn = document.getElementById("nextBtn");

function loadChallenge(index) {
    const challenge = challenges[index];

    document.getElementById("levelLabel").textContent =
        `LEVEL ${challenge.level}`;

    document.getElementById("challengeTitle").textContent =
        challenge.title;

    document.getElementById("challengeDescription").textContent =
        challenge.description;

    document.getElementById("mission").textContent =
        challenge.mission;

    document.querySelector(".points").textContent =
        `⭐ ${challenge.points} POINTS`;

    htmlEditor.value = challenge.html;
    cssEditor.value = challenge.css;

    hintText.classList.add("hidden");
    hintText.textContent = challenge.hint;

    const bugList = document.getElementById("bugList");
    bugList.innerHTML = challenge.bugs
        .map(bug => `<div class="bug-item">${bug}</div>`)
        .join("");

    renderChallengeList();
    runPreview();

    nextBtn.disabled = true;
}

function renderChallengeList() {
    challengeList.innerHTML = challenges.map((c, index) => `
        <button
            class="challenge-item
            ${index===currentChallenge ? "active" : ""}
            ${completed.includes(index) ? "done" : ""}"
            onclick="selectChallenge(${index})">
            <strong>Level ${c.level}</strong>
            <small>${c.title}</small>
        </button>
    `).join("");
}

function selectChallenge(index){
    currentChallenge = index;
    loadChallenge(index);
}

function runPreview() {
    const html = htmlEditor.value;
    const css = cssEditor.value;

    const documentContent = `
    <html>
    <head>
    <style>${css}</style>
    </head>
    <body>
    ${html}
    </body>
    </html>
    `;

    preview.srcdoc = documentContent;
}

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

function checkSolution() {

    const challenge = challenges[currentChallenge];

    const valid = challenge.validate(
        htmlEditor.value,
        cssEditor.value
    );

    if(valid){

        if(!completed.includes(currentChallenge)){

            completed.push(currentChallenge);
            score += challenge.points;

            saveLeaderboard();
        }

        feedback.className = "feedback success";
        feedback.textContent =
            "✅ Great job! Challenge completed.";

        updateStats();
        renderChallengeList();

        nextBtn.disabled = false;

    } else {

        feedback.className = "feedback error";
        feedback.textContent =
            "❌ Bugs still exist. Keep debugging.";
    }

    if(completed.length === challenges.length){

        feedback.className = "feedback success";

        feedback.innerHTML =
        `🏆 Congratulations! You completed all challenges with ${score} points!`;
    }
}

function resetChallenge(){

    const challenge = challenges[currentChallenge];

    htmlEditor.value = challenge.html;
    cssEditor.value = challenge.css;

    runPreview();

    feedback.className = "feedback";
    feedback.textContent =
        "Challenge reset successfully.";
}

function saveLeaderboard(){

    const name =
        document.getElementById("internName").value.trim()
        || "Anonymous";

    let leaderboard =
        JSON.parse(localStorage.getItem("bughuntLeaderboard"))
        || [];

    leaderboard.push({
        name,
        score
    });

    leaderboard.sort((a,b)=>b.score-a.score);

    leaderboard = leaderboard.slice(0,10);

    localStorage.setItem(
        "bughuntLeaderboard",
        JSON.stringify(leaderboard)
    );

    renderLeaderboard();
}

function renderLeaderboard(){

    const leaderboard =
        JSON.parse(localStorage.getItem("bughuntLeaderboard"))
        || [];

    const container =
        document.getElementById("leaderboardList");

    if(leaderboard.length===0){
        container.textContent = "No scores yet.";
        return;
    }

    container.innerHTML =
        leaderboard.map(user=>`
            <div class="leader-row">
                <span>${user.name}</span>
                <strong>${user.score}</strong>
            </div>
        `).join("");
}

document
.getElementById("runBtn")
.addEventListener("click", runPreview);

document
.getElementById("checkBtn")
.addEventListener("click", checkSolution);

document
.getElementById("resetBtn")
.addEventListener("click", resetChallenge);

hintBtn.addEventListener("click", ()=>{
    hintText.classList.toggle("hidden");
});

nextBtn.addEventListener("click", ()=>{

    if(currentChallenge < challenges.length - 1){

        currentChallenge++;

        loadChallenge(currentChallenge);
    }
});

loadChallenge(0);
updateStats();
renderLeaderboard();
