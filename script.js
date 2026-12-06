
// 1. Get our HTML elements

const codingCheck = document.getElementById("coding-check");
const discoveryCheck = document.getElementById("discovery-check");
const sketchCheck = document.getElementById("sketch-check");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const dailyMessage = document.getElementById("daily-message");


// 2. Group our activities together

const tasks = [
    codingCheck,
    discoveryCheck,
    sketchCheck
];


// 3. Get today's date

const today = new Date();

const dateKey =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

const storageKey = "decemberDashboard-" + dateKey;


// 4. Load today's saved progress

const savedProgress = JSON.parse(
    localStorage.getItem(storageKey) || "{}"
);

tasks.forEach(task => {
    task.checked = savedProgress[task.id] || false;
});


// 5. Update the progress display

function updateProgress() {

    const completed = tasks.filter(
        task => task.checked
    ).length;

    const percentage = (completed / tasks.length) * 100;

    progressBar.style.width = percentage + "%";

    progressText.textContent =
        completed + " of 3 completed";


    // 6. Display an encouraging message

    if (completed === 0) {

        dailyMessage.textContent =
            "Every little step counts. Start wherever you like.";

    } else if (completed === 1) {

        dailyMessage.textContent =
            "One little win! You're getting started. 🌱";

    } else if (completed === 2) {

        dailyMessage.textContent =
            "Look at you! Two little wins already. ✨";

    } else {

        dailyMessage.textContent =
            "You showed up for yourself today. Well done! 💜";

    }


    // 7. Save today's progress

    const currentProgress = {};

    tasks.forEach(task => {
        currentProgress[task.id] = task.checked;
    });

    localStorage.setItem(
        storageKey,
        JSON.stringify(currentProgress)
    );

}


// 8. Listen for checkbox changes

tasks.forEach(task => {

    task.addEventListener("change", updateProgress);

});


// 9. Display the initial progress

updateProgress();

// DECEMBER CALENDAR FUNCTIONALITY

const calendarGrid = document.getElementById("calendar-grid");
const monthName = document.getElementById("month-name");

const selectedDateText = document.getElementById("selected-date");
const selectedMessage = document.getElementById("selected-message");
const dateProgress = document.getElementById("date-progress");

// Our calendar is for December 2026

const calendarYear = 2026;
const calendarMonth = 11; // December (months start at 0)

let selectedDate = new Date();

// Start by selecting today's date if we're in December.
// Otherwise, select December 1.

if (
    selectedDate.getFullYear() !== calendarYear ||
    selectedDate.getMonth() !== calendarMonth
) {
    selectedDate = new Date(calendarYear, calendarMonth, 1);
}


// Get the progress saved for a particular date

function getDayProgress(day) {

    const dateKey =
        calendarYear + "-" +
        String(calendarMonth + 1).padStart(2, "0") + "-" +
        String(day).padStart(2, "0");

    const saved = JSON.parse(
        localStorage.getItem("decemberDashboard-" + dateKey) || "{}"
    );

    const completed = Object.values(saved).filter(Boolean).length;

    return {
        saved,
        completed
    };
}


// Display the selected date's information

function showDateDetails(day) {

    const { saved, completed } = getDayProgress(day);

    selectedDateText.textContent =
        "December " + day + ", 2026";

    const currentDate = new Date(
        calendarYear,
        calendarMonth,
        day
    );

    const isFuture = currentDate > new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate()
    );

    if (isFuture) {

        selectedMessage.textContent =
            "This day is still waiting for you. 🌱";

        dateProgress.textContent =
            "Your little wins will appear here.";

        return;
    }

    if (completed === 0) {

        selectedMessage.textContent =
            "Every day is a fresh opportunity.";

    } else {

        selectedMessage.textContent =
            "Look at the little things you accomplished!";

    }

    dateProgress.innerHTML = `
        💻 Coding: ${saved["coding-check"] ? "Completed ✓" : "Not completed"}
        <br>
        🌍 Discover: ${saved["discovery-check"] ? "Completed ✓" : "Not completed"}
        <br>
        ✏️ Sketch: ${saved["sketch-check"] ? "Completed ✓" : "Not completed"}
        <br><br>
        <strong>${completed} out of 3 activities completed</strong>
    `;
}


// Build the calendar

function renderCalendar() {

    calendarGrid.innerHTML = `
        <div class="weekday">MON</div>
        <div class="weekday">TUE</div>
        <div class="weekday">WED</div>
        <div class="weekday">THU</div>
        <div class="weekday">FRI</div>
        <div class="weekday">SAT</div>
        <div class="weekday">SUN</div>
    `;

    monthName.textContent = "December 2026";

    // Find the first weekday of December.
    // Convert Sunday-based numbering to Monday-based numbering.

    const firstDay = new Date(
        calendarYear,
        calendarMonth,
        1
    ).getDay();

    const startingPosition = (firstDay + 6) % 7;

    // Add empty spaces before December 1

    for (let i = 0; i < startingPosition; i++) {

        const empty = document.createElement("div");

        empty.className = "calendar-day empty";

        calendarGrid.appendChild(empty);

    }


    // Create all 31 days

    const totalDays = new Date(
        calendarYear,
        calendarMonth + 1,
        0
    ).getDate();

    for (let day = 1; day <= totalDays; day++) {

        const button = document.createElement("button");

        button.className = "calendar-day";

        const today = new Date();

        if (
            today.getFullYear() === calendarYear &&
            today.getMonth() === calendarMonth &&
            today.getDate() === day
        ) {
            button.classList.add("today");
        }

        if (selectedDate.getDate() === day) {
            button.classList.add("selected");
        }

        const { completed } = getDayProgress(day);

        button.innerHTML = `
            <span class="day-number">${day}</span>

            <span class="day-indicator">
                ${[0, 1, 2].map(i => `
                    <span class="${i < completed ? "done" : ""}"></span>
                `).join("")}
            </span>
        `;

        // Select a date when clicked

        button.addEventListener("click", () => {

            selectedDate = new Date(
                calendarYear,
                calendarMonth,
                day
            );

            renderCalendar();

            showDateDetails(day);
            renderDiscovery();

        });

        calendarGrid.appendChild(button);

    }

}


// Refresh the calendar whenever a task changes

tasks.forEach(task => {

    task.addEventListener("change", renderCalendar);

});


// Display the calendar

renderCalendar();

showDateDetails(selectedDate.getDate());

// =====================================
// DISCOVERY CORNER
// =====================================

// Each date has its own documentary topic and facts.
// December 6 is the first topic.

const discoveryTopics = [
    {
        title: "Why Do We Dream?",
        description: "Explore the mysterious world of dreams and the science behind them.",
        question: "What happens in your brain while you're dreaming?",
        facts: [
            "Dreams can happen during different stages of sleep, not only REM sleep.",
            "Sleep plays an important role in learning and memory."
        ]
    },
    {
        title: "The Deepest Parts of the Ocean",
        description: "Discover the strange environments hidden beneath the ocean surface.",
        question: "How do living things survive in the deep sea?",
        facts: [
            "The deep ocean has extremely high water pressure.",
            "Some deep-sea animals produce their own light through bioluminescence."
        ]
    },
    {
        title: "Our Solar System",
        description: "Travel through the planets, moons and other objects around our Sun.",
        question: "Why are the planets so different from one another?",
        facts: [
            "Sunlight takes about 8 minutes and 20 seconds to reach Earth.",
            "Jupiter is the largest planet in our solar system."
        ]
    },
    {
        title: "Ancient Egypt",
        description: "Explore the pyramids, pharaohs and everyday life in ancient Egypt.",
        question: "How did ancient Egyptians organize such large building projects?",
        facts: [
            "Ancient Egyptians used hieroglyphs as one of their writing systems.",
            "The Great Pyramid of Giza is the only surviving wonder of the ancient world's traditional Seven Wonders."
        ]
    },
    {
        title: "The Secret Life of Octopuses",
        description: "Meet one of the ocean's most unusual and intelligent animals.",
        question: "How do octopuses solve problems?",
        facts: [
            "Octopuses have three hearts.",
            "An octopus has most of its neurons distributed throughout its arms."
        ]
    },
    {
        title: "How Habits Shape Us",
        description: "Discover how routines form and how the brain learns repeated behaviours.",
        question: "Why do some activities eventually feel automatic?",
        facts: [
            "Repeating an action in a consistent situation can help make it habitual.",
            "Small environmental cues can influence what we do."
        ]
    },
    {
        title: "The Moving Earth",
        description: "Discover tectonic plates, earthquakes and how landscapes change.",
        question: "What happens when two tectonic plates meet?",
        facts: [
            "Earth's outer shell is divided into large tectonic plates.",
            "The movement of tectonic plates helps form mountains and ocean basins."
        ]
    },
    {
        title: "How the Internet Works",
        description: "Follow the journey of information across the internet.",
        question: "How does a message travel from one computer to another?",
        facts: [
            "Internet data is commonly divided into smaller units called packets.",
            "Routers help direct data through computer networks."
        ]
    },
    {
        title: "Great Zimbabwe",
        description: "Explore the history and impressive stone architecture of this African kingdom.",
        question: "What made Great Zimbabwe an important historical centre?",
        facts: [
            "Great Zimbabwe was an important centre of trade in southern Africa.",
            "Its famous stone walls were built without mortar."
        ]
    },
    {
        title: "The Hidden World of Fungi",
        description: "Discover mushrooms, moulds and the important role fungi play in nature.",
        question: "How do fungi help ecosystems?",
        facts: [
            "Fungi help break down dead organic matter and recycle nutrients.",
            "Some fungi form partnerships with plant roots."
        ]
    },
    {
        title: "How Buildings Stand",
        description: "Explore the engineering principles behind bridges and tall buildings.",
        question: "How do engineers make structures stable?",
        facts: [
            "Engineers consider forces such as gravity and wind when designing buildings.",
            "Triangles are commonly used in structures because they help resist changes in shape."
        ]
    },
    {
        title: "The Human Brain",
        description: "Explore memory, attention and the organ that helps us understand the world.",
        question: "How does the brain form memories?",
        facts: [
            "The human brain contains billions of neurons.",
            "Remembering something involves networks of brain cells working together."
        ]
    },
    {
        title: "Exploring Mars",
        description: "Discover the robotic missions studying the surface of the Red Planet.",
        question: "What are scientists hoping to learn from Mars?",
        facts: [
            "Mars has the largest volcano known in the solar system, Olympus Mons.",
            "Robotic rovers have explored the surface of Mars."
        ]
    },
    {
        title: "The Science of Food",
        description: "Discover the chemistry and biology behind the food we eat.",
        question: "Why does bread rise?",
        facts: [
            "Yeast releases carbon dioxide as it ferments sugars in bread dough.",
            "Fermentation is used to make foods such as yoghurt and some cheeses."
        ]
    },
    {
        title: "The Work of Archaeologists",
        description: "Discover how researchers use objects and sites to understand the past.",
        question: "How can an object reveal information about an ancient society?",
        facts: [
            "Archaeologists study material remains such as tools, buildings and pottery.",
            "Radiocarbon dating can help estimate the age of certain once-living materials."
        ]
    },
    {
        title: "How Weather Works",
        description: "Explore clouds, storms, rainfall and the atmosphere.",
        question: "What conditions help thunderstorms develop?",
        facts: [
            "Warm, moist air rising into the atmosphere can help thunderstorms form.",
            "Weather describes short-term atmospheric conditions."
        ]
    },
    {
        title: "Coral Reefs",
        description: "Discover the colourful ecosystems built by tiny marine animals.",
        question: "Why are coral reefs important to ocean life?",
        facts: [
            "Corals are animals, not plants.",
            "Coral bleaching can happen when stressed corals lose the algae living in their tissues."
        ]
    },
    {
        title: "How Money Moves",
        description: "Explore banks, payments, trade and the systems behind modern economies.",
        question: "What happens when you make a digital payment?",
        facts: [
            "Digital payments involve communication between financial systems.",
            "Central banks manage important parts of a country's monetary system."
        ]
    },
    {
        title: "Inventions That Changed Life",
        description: "Explore inventions that changed communication, transport and everyday life.",
        question: "How does an invention move from an idea into everyday use?",
        facts: [
            "The microwave oven's development was connected to research involving radar technology.",
            "Many inventions are improved through repeated testing and redesign."
        ]
    },
    {
        title: "Cultures Around the World",
        description: "Discover how language, food, music and traditions vary across societies.",
        question: "How do traditions change over generations?",
        facts: [
            "Languages change over time as communities use and adapt them.",
            "Food traditions are often influenced by geography, history and trade."
        ]
    },
    {
        title: "The Science of Forensics",
        description: "Explore how scientific methods can help investigate questions about evidence.",
        question: "How can DNA evidence help an investigation?",
        facts: [
            "DNA profiling can help compare biological samples.",
            "Scientific evidence must be interpreted carefully and in context."
        ]
    },
    {
        title: "How Artificial Intelligence Learns",
        description: "Discover how computers identify patterns and make predictions.",
        question: "How does a machine-learning model learn from examples?",
        facts: [
            "Machine-learning systems use data to identify patterns.",
            "A model's results depend partly on the quality and suitability of its training data."
        ]
    },
    {
        title: "How Mountains Are Formed",
        description: "Explore the geological forces that shape Earth's landscapes.",
        question: "Why do some mountains continue to rise?",
        facts: [
            "Some mountain ranges form when tectonic plates collide.",
            "Volcanic activity can also create mountains."
        ]
    },
    {
        title: "The History of Agriculture",
        description: "Discover how farming transformed human societies.",
        question: "How did farming change the way people lived?",
        facts: [
            "Agriculture allowed many communities to produce food in one place.",
            "Selective breeding has helped people develop crops with useful characteristics."
        ]
    },
    {
        title: "Animal Migration",
        description: "Follow the remarkable journeys animals make across the planet.",
        question: "How do migrating animals find their way?",
        facts: [
            "Some migrating birds use the Sun, stars and Earth's magnetic field as navigation cues.",
            "Migration can help animals find food or suitable breeding conditions."
        ]
    },
    {
        title: "Your Choice: Curiosity Day",
        description: "Choose any subject that made you curious this month and explore it further.",
        question: "What is one thing you've always wanted to understand?",
        facts: [
            "Curiosity encourages people to ask questions and explore new information.",
            "Learning something new can lead to even more interesting questions."
        ]
    }
];

// Get the discovery section's HTML elements
const discoveryTitle = document.getElementById("discovery-title");
const discoveryDescription = document.getElementById("discovery-description");
const discoveryQuestion = document.getElementById("discovery-question");
const factButton = document.getElementById("fact-button");
const randomFact = document.getElementById("random-fact");
const watchedButton = document.getElementById("watched-button");
const watchedMessage = document.getElementById("watched-message");

// Create a unique storage key for each selected date
function getDiscoveryKey() {
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const day = String(selectedDate.getDate()).padStart(2, "0");

    return "discoveryWatched-" + year + "-" + month + "-" + day;
}

// Display the topic belonging to the selected calendar date
function renderDiscovery() {
    const day = selectedDate.getDate();
    const topicIndex = day - 6;

    randomFact.style.display = "none";
    randomFact.textContent = "";

    // Dates before December 6 have no scheduled topic
    if (topicIndex < 0 || topicIndex >= discoveryTopics.length) {
        discoveryTitle.textContent = "Your discovery journey awaits";
        discoveryDescription.textContent = "Your December topics begin on December 6.";
        discoveryQuestion.textContent = "What would you like to explore?";
        factButton.disabled = true;
        watchedButton.disabled = true;
        watchedMessage.textContent = "";
        return;
    }

    const topic = discoveryTopics[topicIndex];

    discoveryTitle.textContent = topic.title;
    discoveryDescription.textContent = topic.description;
    discoveryQuestion.textContent = topic.question;

    factButton.disabled = false;
    watchedButton.disabled = false;

    // Check whether this date has already been marked as watched
    const isWatched = localStorage.getItem(getDiscoveryKey()) === "true";

    watchedButton.textContent = isWatched
        ? "Mark as not watched"
        : "Mark today's discovery as watched ✓";

    watchedMessage.textContent = isWatched
        ? "This discovery is saved as watched. 🌱"
        : "Your discovery is waiting for you.";
}

// Reveal a random fact from the selected topic
factButton.addEventListener("click", function () {
    const topicIndex = selectedDate.getDate() - 6;

    if (topicIndex < 0 || topicIndex >= discoveryTopics.length) {
        return;
    }

    const facts = discoveryTopics[topicIndex].facts;
    const randomIndex = Math.floor(Math.random() * facts.length);

    randomFact.textContent = "✨ " + facts[randomIndex];
    randomFact.style.display = "block";
});

// Save or undo the watched status
watchedButton.addEventListener("click", function () {
    const topicIndex = selectedDate.getDate() - 6;

    if (topicIndex < 0 || topicIndex >= discoveryTopics.length) {
        return;
    }

    const currentlyWatched =
        localStorage.getItem(getDiscoveryKey()) === "true";

    localStorage.setItem(getDiscoveryKey(), String(!currentlyWatched));

    renderDiscovery();
});

// Show the correct topic when the page opens
renderDiscovery();

// =====================================
// SKETCHBOOK CORNER
// =====================================

// 1. Get the HTML elements
const sketchPrompt = document.getElementById("sketch-prompt");
const sketchDescription = document.getElementById("sketch-description");
const newPromptButton = document.getElementById("new-prompt-button");
const sketchNotesInput = document.getElementById("sketch-notes-input");
const saveSketchNote = document.getElementById("save-sketch-note");
const sketchSaveMessage = document.getElementById("sketch-save-message");

// 2. Create our collection of drawing ideas
const sketchPrompts = [
    {
        title: "Draw your favourite cup or mug.",
        description: "Pay attention to its shape, handle and little details."
    },
    {
        title: "Draw a plant in a pot.",
        description: "Look at the leaves and how they grow in different directions."
    },
    {
        title: "Draw a pair of shoes.",
        description: "Notice the different shapes, patterns and textures."
    },
    {
        title: "Draw a window with a view.",
        description: "Imagine what someone might see when looking outside."
    },
    {
        title: "Draw your study desk.",
        description: "Include the objects that make your workspace yours."
    },
    {
        title: "Draw a cute little house.",
        description: "Experiment with windows, doors and roof shapes."
    },
    {
        title: "Draw a fruit bowl.",
        description: "Try drawing overlapping circles and different fruit shapes."
    },
    {
        title: "Draw a butterfly.",
        description: "Explore the patterns and symmetry of its wings."
    },
    {
        title: "Draw a book and a pair of glasses.",
        description: "Try adding shadows to make the objects look three-dimensional."
    },
    {
        title: "Draw your dream bedroom.",
        description: "Arrange the furniture and decorations however you like."
    },
    {
        title: "Draw a simple landscape.",
        description: "Include a few trees, hills or clouds."
    },
    {
        title: "Draw a little street café.",
        description: "Add chairs, tables and a sign above the door."
    },
    {
        title: "Draw your favourite flower.",
        description: "Focus on the petals and the centre of the flower."
    },
    {
        title: "Draw a pair of headphones.",
        description: "Notice the curves, circles and small details."
    },
    {
        title: "Draw a little robot.",
        description: "Give it a personality through its shape and expression."
    }
];

// 3. Choose a random drawing prompt
function showRandomPrompt() {
    const randomIndex = Math.floor(Math.random() * sketchPrompts.length);

    const chosenPrompt = sketchPrompts[randomIndex];

    sketchPrompt.textContent = chosenPrompt.title;
    sketchDescription.textContent = chosenPrompt.description;
}

// 4. Make the button work
newPromptButton.addEventListener("click", showRandomPrompt);

// 5. Create a unique notes key for each day
const sketchToday = new Date();

const sketchDateKey =
    sketchToday.getFullYear() + "-" +
    String(sketchToday.getMonth() + 1).padStart(2, "0") + "-" +
    String(sketchToday.getDate()).padStart(2, "0");

const sketchStorageKey = "sketchNotes-" + sketchDateKey;

// 6. Load previously saved notes
sketchNotesInput.value =
    localStorage.getItem(sketchStorageKey) || "";

// 7. Save the notes when the button is clicked
saveSketchNote.addEventListener("click", function () {
    const note = sketchNotesInput.value.trim();

    localStorage.setItem(sketchStorageKey, note);

    sketchSaveMessage.textContent =
        "Your little drawing note has been saved. 🌷";
});

// =====================================
// MONTHLY MEMORIES
// =====================================

// 1. Get the HTML elements
const codingDaysText = document.getElementById("coding-days");
const discoveryDaysText = document.getElementById("discovery-days");
const sketchDaysText = document.getElementById("sketch-days");

const monthlyPercentage = document.getElementById("monthly-percentage");
const monthlyProgressBar = document.getElementById("monthly-progress-bar");
const monthlyMessage = document.getElementById("monthly-message");

// 2. Calculate the monthly statistics
function updateMonthlyMemories() {

    let codingDays = 0;
    let discoveryDays = 0;
    let sketchDays = 0;

    // December has 31 days
    for (let day = 1; day <= 31; day++) {

        // Create the storage key for each date
        const dateKey =
            "2026-12-" + String(day).padStart(2, "0");

        // Get saved daily activity progress
        const dailyData = JSON.parse(
            localStorage.getItem("decemberDashboard-" + dateKey) || "{}"
        );

        // Count completed activities
        if (dailyData["coding-check"]) {
            codingDays++;
        }

        if (dailyData["discovery-check"]) {
            discoveryDays++;
        }

        if (dailyData["sketch-check"]) {
            sketchDays++;
        }

        // Count documentary days
        if (localStorage.getItem("discoveryWatched-" + dateKey) === "true") {
            discoveryDays++;
        }

        // Count days with saved sketch notes
        const savedNote = localStorage.getItem("sketchNotes-" + dateKey);

        if (savedNote && savedNote.trim() !== "") {
            sketchDays++;
        }
    }

    // 3. Display the totals
    codingDaysText.textContent = codingDays;
    discoveryDaysText.textContent = discoveryDays;
    sketchDaysText.textContent = sketchDays;
    
    // 4. Calculate the overall percentage
    const totalCompleted = codingDays + discoveryDays + sketchDays;
    const maximumActivities = 31 * 3;

    const percentage = Math.round(
        (totalCompleted / maximumActivities) * 100
    );

    monthlyPercentage.textContent = percentage + "%";
    monthlyProgressBar.style.width = percentage + "%";

    // 5. Display an encouraging message
    if (totalCompleted === 0) {
        monthlyMessage.textContent =
            "Your December story is just beginning. 🌱";
    } else if (percentage < 30) {
        monthlyMessage.textContent =
            "Every little effort is becoming part of your story. 💜";
    } else if (percentage < 70) {
        monthlyMessage.textContent =
            "Look at all the little things you've been exploring! ✨";
    } else {
        monthlyMessage.textContent =
            "What a month of learning and creating! 🌷";
    }
}

// 6. Run the function when the page loads
updateMonthlyMemories();
