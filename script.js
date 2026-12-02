const challenges = [
{
    level: 1,
    title: "Personal Profile Page",
    description: "Fix HTML structure and CSS styling issues.",
    mission: "Repair the personal profile webpage so that headings and profile styling work correctly.",
    points: 50,
    bugs: [
        "Missing closing heading tag",
        "Paragraph incorrectly placed inside heading",
        "Invalid HTML structure"
    ],
    hint: "Check heading tags and HTML nesting carefully.",
    html: `<h1>John Doe
<p>Frontend Developer<p>`,
    css: `h1{
font-color:blue;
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
    hint: "Ensure forms are properly closed and CSS properties are spelled correctly.",
    html: `<form>
<input placeholder="Name">
<button>Register</button>`,
    css: `table{
boder:1px solid black;
}`,
    validate: (html, css) =>
        html.includes("</form>") &&
        html.includes('type="submit"') &&
        css.includes("border")
},

{
    level: 3,
    title: "Product Gallery",
    description: "Fix CSS Grid layout and gallery design.",
    mission: "Make products display correctly using CSS Grid.",
    points: 150,
    bugs: [
        "Grid layout missing",
        "Missing grid-template-columns",
        "Gallery items not arranged correctly"
    ],
    hint: "Look for display:grid and grid-template-columns.",
    html: `<div class="gallery">
<div class="card">Product 1</div>
<div class="card">Product 2</div>
</div>`,
    css: `.gallery{
display:block;
}`,
    validate: (html, css) =>
        (css.includes("display:grid") ||
         css.includes("display: grid")) &&
        css.includes("grid-template-columns")
},

{
    level: 4,
    title: "Responsive Navigation",
    description: "Fix Flexbox and responsive behaviour.",
    mission: "Repair navigation layout on desktop and mobile.",
    points: 200,
    bugs: [
        "Flexbox layout missing",
        "Missing responsive media query",
        "Navigation items not aligned properly"
    ],
    hint: "Use display:flex and @media rules.",
    html: `<nav>
<a href="#">Home</a>
<a href="#">About</a>
<a href="#">Contact</a>
</nav>`,
    css: `nav{
display:block;
}

a{
margin-right:10px;
}`,
    validate: (html, css) =>
        (css.includes("display:flex") ||
         css.includes("display: flex")) &&
        css.includes("@media")
},

{
    level: 5,
    title: "Student Dashboard",
    description: "Fix advanced responsive dashboard layout.",
    mission: "Use grid layout and responsiveness correctly.",
    points: 250,
    bugs: [
        "Dashboard grid missing",
        "Responsive layout missing",
        "Missing spacing between dashboard cards"
    ],
    hint: "Dashboard should use CSS Grid and adapt to smaller screens.",
    html: `<div class="dashboard">
<div>Students</div>
<div>Courses</div>
<div>Projects</div>
</div>`,
    css: `.dashboard{
display:block;
}`,
    validate: (html, css) =>
        css.includes("grid-template-columns") &&
        css.includes("display:grid")
}
];
