const jsCourse = {
  slug: 'javascript',
  title: 'JavaScript Tutorial',
  description: 'Learn JavaScript — the language that makes the web interactive.',
  icon: '⚡',
  color: '#f7df1e',
  level: 'Beginner',
  pages: [
    // ── INTRODUCTION ──
    {
      slug: 'intro',
      title: 'JS Introduction',
      group: 'Introduction',
      content: `
<h1>JavaScript Introduction</h1>
<p>JavaScript is the programming language of the Web. It's what makes websites interactive — buttons that respond, forms that validate, animations that move.</p>
<div class="note">
  <strong>What can JavaScript do?</strong>
  <ul>
    <li>Change HTML content and styles dynamically</li>
    <li>React to user actions (clicks, typing, scrolling)</li>
    <li>Send and receive data from servers</li>
    <li>Build full applications — from games to social networks</li>
  </ul>
</div>
<h2>JavaScript in a Web Page</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
  &lt;h1 id="demo"&gt;My First JavaScript&lt;/h1&gt;
  &lt;button onclick="changeText()"&gt;Click me&lt;/button&gt;
  &lt;script&gt;
    function changeText() {
      document.getElementById("demo").innerHTML = "Hello World!";
    }
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>
<div class="tip">💡 <strong>Note:</strong> JavaScript code goes inside <code>&lt;script&gt;</code> tags, or in a separate <code>.js</code> file linked with <code>&lt;script src="app.js"&gt;&lt;/script&gt;</code>.</div>
<h2>Where JavaScript Runs</h2>
<table class="ref-table">
  <tr><th>Place</th><th>Where</th></tr>
  <tr><td>Browser</td><td>Inside web pages (Chrome, Firefox, Safari)</td></tr>
  <tr><td>Server</td><td>Node.js — runs JS outside the browser</td></tr>
  <tr><td>Mobile</td><td>React Native, Ionic apps</td></tr>
</table>
      `
    },
    {
      slug: 'output',
      title: 'JS Output',
      group: 'Introduction',
      content: `
<h1>JavaScript Output</h1>
<p>JavaScript can display output in several ways:</p>
<table class="ref-table">
  <tr><th>Method</th><th>What it does</th></tr>
  <tr><td><code>document.getElementById().innerHTML</code></td><td>Write into an HTML element</td></tr>
  <tr><td><code>document.write()</code></td><td>Write to the HTML page (testing only)</td></tr>
  <tr><td><code>window.alert()</code></td><td>Show a pop-up dialog</td></tr>
  <tr><td><code>console.log()</code></td><td>Write to the browser console</td></tr>
</table>
<div class="example">
  <div class="example-label">Example — innerHTML</div>
  <pre><code>document.getElementById("demo").innerHTML = "Hello, World!";</code></pre>
</div>
<div class="example">
  <div class="example-label">Example — console.log</div>
  <pre><code>console.log("This goes to the browser console");</code></pre>
</div>
<div class="tip">💡 <strong>Tip:</strong> <code>console.log()</code> is your best friend for debugging. Open DevTools with <kbd>F12</kbd> to see it.</div>
      `
    },
    {
      slug: 'statements',
      title: 'JS Statements',
      group: 'Basics',
      content: `
<h1>JavaScript Statements</h1>
<p>A JavaScript program is a list of <strong>statements</strong> — instructions for the browser to execute, one by one.</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>let x = 5;
let y = 10;
let result = x + y;
console.log(result); // 15</code></pre>
</div>
<h2>Semicolons</h2>
<p>Statements end with a semicolon <code>;</code>. It's optional in modern JS, but good practice to include them.</p>
<h2>Code Blocks</h2>
<p>Statements can be grouped in blocks using <code>{ }</code>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>if (x > 3) {
  console.log("x is big");
  console.log("still in the block");
}</code></pre>
</div>
<div class="note"><strong>Rule:</strong> JavaScript is <strong>case-sensitive</strong>. <code>myVar</code> and <code>myvar</code> are two different variables.</div>
      `
    },
    {
      slug: 'variables',
      title: 'JS Variables',
      group: 'Basics',
      content: `
<h1>JavaScript Variables</h1>
<p>Variables are containers for storing data. In modern JavaScript, use <code>let</code> or <code>const</code>.</p>
<table class="ref-table">
  <tr><th>Keyword</th><th>Can change?</th><th>When to use</th></tr>
  <tr><td><code>const</code></td><td>No</td><td>Values that never change</td></tr>
  <tr><td><code>let</code></td><td>Yes</td><td>Values that will change</td></tr>
  <tr><td><code>var</code></td><td>Yes</td><td>Old way — avoid it</td></tr>
</table>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>const name = "Viper";     // won't change
let score = 0;            // will change
score = score + 10;
console.log(name, score); // Viper 10</code></pre>
</div>
<h2>Naming Rules</h2>
<div class="note">
  <ul>
    <li>Must start with a letter, <code>$</code>, or <code>_</code></li>
    <li>Cannot contain spaces or hyphens</li>
    <li>Case-sensitive: <code>Score</code> ≠ <code>score</code></li>
    <li>Use camelCase by convention: <code>myVariableName</code></li>
  </ul>
</div>
      `
    },
    {
      slug: 'datatypes',
      title: 'JS Data Types',
      group: 'Basics',
      content: `
<h1>JavaScript Data Types</h1>
<p>JavaScript has 8 data types. The most common ones:</p>
<table class="ref-table">
  <tr><th>Type</th><th>Example</th><th>Description</th></tr>
  <tr><td>String</td><td><code>"Hello"</code></td><td>Text, wrapped in quotes</td></tr>
  <tr><td>Number</td><td><code>42</code>, <code>3.14</code></td><td>Any number</td></tr>
  <tr><td>Boolean</td><td><code>true</code>, <code>false</code></td><td>Yes or No</td></tr>
  <tr><td>Array</td><td><code>[1, 2, 3]</code></td><td>List of items</td></tr>
  <tr><td>Object</td><td><code>{name: "Viper"}</code></td><td>Key-value pairs</td></tr>
  <tr><td>null</td><td><code>null</code></td><td>Intentionally empty</td></tr>
  <tr><td>undefined</td><td><code>undefined</code></td><td>Not yet assigned</td></tr>
</table>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>const name = "ALZ Camp";      // String
const version = 4;             // Number
const isAwesome = true;        // Boolean
const courses = ["HTML","JS"]; // Array
const user = { name: "Viper", age: 20 }; // Object</code></pre>
</div>
<div class="tip">💡 Use <code>typeof</code> to check what type a value is: <code>typeof "hello"</code> → <code>"string"</code></div>
      `
    },
    {
      slug: 'functions',
      title: 'JS Functions',
      group: 'Functions',
      content: `
<h1>JavaScript Functions</h1>
<p>A function is a reusable block of code. You define it once, then call it anywhere.</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Viper")); // Hello, Viper!
console.log(greet("ALZ"));   // Hello, ALZ!</code></pre>
</div>
<h2>Arrow Functions (Modern Style)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>const greet = (name) => "Hello, " + name + "!";
console.log(greet("Viper")); // Hello, Viper!</code></pre>
</div>
<h2>Parameters vs Arguments</h2>
<div class="note">
  <ul>
    <li><strong>Parameter:</strong> the placeholder in the function definition (<code>name</code>)</li>
    <li><strong>Argument:</strong> the actual value you pass when calling (<code>"Viper"</code>)</li>
  </ul>
</div>
      `
    },
    {
      slug: 'conditions',
      title: 'JS Conditions',
      group: 'Control Flow',
      content: `
<h1>JavaScript Conditions</h1>
<p>Conditions let your code make decisions.</p>
<div class="example">
  <div class="example-label">if / else if / else</div>
  <pre><code>const score = 75;

if (score >= 90) {
  console.log("A — Excellent!");
} else if (score >= 70) {
  console.log("B — Good job!");
} else {
  console.log("Keep studying!");
}</code></pre>
</div>
<h2>Comparison Operators</h2>
<table class="ref-table">
  <tr><th>Operator</th><th>Meaning</th><th>Example</th></tr>
  <tr><td><code>===</code></td><td>Strictly equal</td><td><code>5 === 5</code> → true</td></tr>
  <tr><td><code>!==</code></td><td>Not equal</td><td><code>5 !== 4</code> → true</td></tr>
  <tr><td><code>&gt;</code></td><td>Greater than</td><td><code>10 &gt; 5</code> → true</td></tr>
  <tr><td><code>&lt;</code></td><td>Less than</td><td><code>3 &lt; 7</code> → true</td></tr>
  <tr><td><code>&gt;=</code></td><td>Greater or equal</td><td><code>5 &gt;= 5</code> → true</td></tr>
</table>
<div class="tip">💡 Always use <code>===</code> (triple equals) instead of <code>==</code> — it's strict and avoids bugs.</div>
      `
    },
    {
      slug: 'loops',
      title: 'JS Loops',
      group: 'Control Flow',
      content: `
<h1>JavaScript Loops</h1>
<p>Loops repeat code. Instead of writing the same thing 10 times, use a loop.</p>
<div class="example">
  <div class="example-label">for loop</div>
  <pre><code>for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
// Count: 1, Count: 2, ... Count: 5</code></pre>
</div>
<div class="example">
  <div class="example-label">while loop</div>
  <pre><code>let i = 0;
while (i < 3) {
  console.log("Loop " + i);
  i++;
}</code></pre>
</div>
<div class="example">
  <div class="example-label">Loop through an array</div>
  <pre><code>const fruits = ["mango", "banana", "pear"];
for (const fruit of fruits) {
  console.log(fruit);
}</code></pre>
</div>
<div class="note"><strong>Tip:</strong> Use <code>for...of</code> for arrays, <code>for...in</code> for object keys.</div>
      `
    },
    {
      slug: 'arrays',
      title: 'JS Arrays',
      group: 'Data Structures',
      content: `
<h1>JavaScript Arrays</h1>
<p>Arrays store multiple values in one variable.</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>const courses = ["HTML", "CSS", "JavaScript"];
console.log(courses[0]); // HTML (index starts at 0)
console.log(courses.length); // 3</code></pre>
</div>
<h2>Useful Array Methods</h2>
<table class="ref-table">
  <tr><th>Method</th><th>What it does</th><th>Example</th></tr>
  <tr><td><code>.push()</code></td><td>Add to end</td><td><code>arr.push("Python")</code></td></tr>
  <tr><td><code>.pop()</code></td><td>Remove from end</td><td><code>arr.pop()</code></td></tr>
  <tr><td><code>.includes()</code></td><td>Check if item exists</td><td><code>arr.includes("CSS")</code></td></tr>
  <tr><td><code>.map()</code></td><td>Transform each item</td><td><code>arr.map(x => x.toUpperCase())</code></td></tr>
  <tr><td><code>.filter()</code></td><td>Keep items that pass a test</td><td><code>arr.filter(x => x.length > 3)</code></td></tr>
  <tr><td><code>.join()</code></td><td>Join to string</td><td><code>arr.join(", ")</code></td></tr>
</table>
      `
    },
    {
      slug: 'objects',
      title: 'JS Objects',
      group: 'Data Structures',
      content: `
<h1>JavaScript Objects</h1>
<p>Objects store data as key-value pairs — like a real-world object with properties.</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>const student = {
  name: "Viper",
  age: 20,
  courses: ["HTML", "JS"],
  greet: function() {
    return "Hi, I'm " + this.name;
  }
};

console.log(student.name);     // Viper
console.log(student["age"]);   // 20
console.log(student.greet());  // Hi, I'm Viper</code></pre>
</div>
<h2>Object Destructuring (Modern Style)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>const { name, age } = student;
console.log(name); // Viper
console.log(age);  // 20</code></pre>
</div>
      `
    },
    {
      slug: 'dom',
      title: 'JS DOM',
      group: 'Browser & DOM',
      content: `
<h1>JavaScript DOM</h1>
<p>The DOM (Document Object Model) is JavaScript's way of talking to HTML. Every HTML element becomes an object you can control with JS.</p>
<div class="example">
  <div class="example-label">Selecting Elements</div>
  <pre><code>// By ID
const title = document.getElementById("title");

// By class (returns a list)
const cards = document.querySelectorAll(".card");

// By CSS selector (first match)
const btn = document.querySelector("button");</code></pre>
</div>
<div class="example">
  <div class="example-label">Changing Content & Style</div>
  <pre><code>title.innerHTML = "New Title!";
title.style.color = "purple";
title.classList.add("active");
title.classList.remove("hidden");</code></pre>
</div>
<div class="tip">💡 <strong>Most important method:</strong> <code>document.querySelector()</code> — use CSS selectors just like in CSS.</div>
      `
    },
    {
      slug: 'events',
      title: 'JS Events',
      group: 'Browser & DOM',
      content: `
<h1>JavaScript Events</h1>
<p>Events are things that happen in the browser — a click, a keypress, a page loading. JavaScript listens and responds.</p>
<div class="example">
  <div class="example-label">Adding Event Listeners</div>
  <pre><code>const btn = document.getElementById("myBtn");

btn.addEventListener("click", function() {
  alert("Button clicked!");
});

// Arrow function style
btn.addEventListener("click", () => {
  console.log("Clicked!");
});</code></pre>
</div>
<h2>Common Events</h2>
<table class="ref-table">
  <tr><th>Event</th><th>Fires when...</th></tr>
  <tr><td><code>click</code></td><td>User clicks something</td></tr>
  <tr><td><code>input</code></td><td>User types in a field</td></tr>
  <tr><td><code>submit</code></td><td>Form is submitted</td></tr>
  <tr><td><code>keydown</code></td><td>Key is pressed</td></tr>
  <tr><td><code>DOMContentLoaded</code></td><td>Page is ready</td></tr>
  <tr><td><code>mouseover</code></td><td>Mouse enters an element</td></tr>
</table>
      `
    },
    {
      slug: 'fetch',
      title: 'JS Fetch API',
      group: 'Advanced',
      content: `
<h1>JavaScript Fetch API</h1>
<p>The Fetch API lets your webpage communicate with servers — getting data, posting data, all without refreshing the page.</p>
<div class="example">
  <div class="example-label">GET request</div>
  <pre><code>fetch("https://api.example.com/users")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error("Error:", error);
  });</code></pre>
</div>
<div class="example">
  <div class="example-label">POST request (async/await style)</div>
  <pre><code>async function sendData() {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "viper@alz.ng", password: "pass123" })
  });
  const data = await response.json();
  console.log(data);
}</code></pre>
</div>
<div class="tip">💡 Always handle errors with <code>.catch()</code> or a <code>try/catch</code> block. Networks fail!</div>
      `
    },
    {
      slug: 'async',
      title: 'Async / Await',
      group: 'Advanced',
      content: `
<h1>Async / Await</h1>
<p>JavaScript is asynchronous — some things take time (fetching data, reading files). <code>async/await</code> lets you write async code that looks clean and reads like normal code.</p>
<div class="example">
  <div class="example-label">Without async/await (messy)</div>
  <pre><code>fetch("/api/data")
  .then(r => r.json())
  .then(data => {
    process(data);
  });</code></pre>
</div>
<div class="example">
  <div class="example-label">With async/await (clean)</div>
  <pre><code>async function loadData() {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();
    process(data);
  } catch (err) {
    console.error("Failed:", err);
  }
}</code></pre>
</div>
<div class="note">
  <strong>Rules:</strong>
  <ul>
    <li><code>await</code> can only be used inside an <code>async</code> function</li>
    <li>Always wrap in <code>try/catch</code> to handle errors</li>
    <li><code>await</code> pauses that function — not the whole page</li>
  </ul>
</div>
      `
    },
  ]
};

// Build maps
jsCourse.totalPages = jsCourse.pages.length;
jsCourse.pageMap = {};
jsCourse.pages.forEach((p, i) => {
  p.index = i;
  p.prev = jsCourse.pages[i - 1] || null;
  p.next = jsCourse.pages[i + 1] || null;
  jsCourse.pageMap[p.slug] = p;
});

module.exports = jsCourse;
