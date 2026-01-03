// ============================
// Login / Logout
// ============================

// Logout button functionality
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
  });
}

// ============================
// Lesson / Learn Page
// ============================

// Sample lessons content
const lessons = {
  "HTML Basics": "HTML is the structure of web pages. Learn tags like <h1>, <p>, <a>.",
  "CSS Basics": "CSS styles your HTML. Learn selectors, colors, margins, and fonts.",
  "JavaScript Basics": "JS makes pages interactive. Learn variables, functions, and events."
};

// Display lesson content
function showLesson(name) {
  const title = document.getElementById('lessonTitle');
  const content = document.getElementById('lessonContent');
  const editor = document.getElementById('codeEditor');

  if (title && content && editor) {
    title.textContent = name;
    content.textContent = lessons[name];
    editor.value = "<!-- Try coding here -->";
  }
}

// Search lessons
function searchLessons() {
  const query = document.getElementById("lessonSearch").value.toLowerCase();
  const buttons = document.querySelectorAll(".lesson-menu button");
  buttons.forEach(btn => {
    btn.style.display = btn.textContent.toLowerCase().includes(query) ? "block" : "none";
  });
}

// ============================
// Try it Yourself / Practice
// ============================

// Save current lesson to practice
function practiceLesson() {
  const editor = document.getElementById("codeEditor");
  if (editor) {
    localStorage.setItem("practiceCode", editor.value);
    window.location.href = "practice.html";
  }
}

// Run HTML/JS code in iframe
function runCode() {
  const editor = document.getElementById("codeEditor") || document.getElementById("practiceEditor");
  const output = document.getElementById("output") || document.getElementById("practiceOutput");

  if (editor && output) {
    const doc = output.contentWindow.document;
    doc.open();
    doc.write(editor.value);
    doc.close();
  }
}

// ============================
// Code Helper AI
// ============================

const aiResponses = {
  "link": "Use <a href='url'>Link Text</a> to create links in HTML.",
  "heading": "HTML headings range from <h1> to <h6> for different sizes.",
  "paragraph": "Use <p>Your text</p> to create a paragraph.",
  "image": "Use <img src='image.jpg' alt='description'> to add images."
};

function askAI() {
  const input = document.getElementById("aiInput").value.toLowerCase();
  const response = aiResponses[input] || "Sorry, I don't have an answer for that yet!";
  const aiOutput = document.getElementById("aiResponse");
  if (aiOutput) {
    aiOutput.textContent = response;
  }
}

// ============================
// Practice Page - Python (Pyodide)
// ============================

let pyodideReady = false;
let pyodide;

async function loadPyodideAsync() {
  pyodide = await loadPyodide();
  pyodideReady = true;
}

// Call this on practice.html load
if (typeof loadPyodide !== "undefined") {
  loadPyodideAsync();
}

async function runPython() {
  if (!pyodideReady) {
    alert("Python is still loading, wait a few seconds!");
    return;
  }
  const code = document.getElementById("pythonCode").value;
  try {
    const output = await pyodide.runPythonAsync(code);
    document.getElementById("pythonOutput").textContent = output || "(No output)";
  } catch (err) {
    document.getElementById("pythonOutput").textContent = err;
  }
}
