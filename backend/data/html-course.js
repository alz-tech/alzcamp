const htmlCourse = {
  slug: 'html',
  title: 'HTML Tutorial',
  description: 'Learn HTML from scratch — the language of every webpage.',
  icon: '🌐',
  color: '#e44d26',
  level: 'Beginner',
  pages: [
    // ── INTRODUCTION ──────────────────────────────────────
    {
      slug: 'intro',
      title: 'HTML Introduction',
      group: 'Introduction',
      content: `
<h1>HTML Introduction</h1>
<p>HTML is the standard language for creating web pages. Every website you see — Google, Facebook, YouTube — is built with HTML at its core.</p>

<div class="note">
  <strong>What is HTML?</strong>
  <ul>
    <li>HTML stands for <strong>HyperText Markup Language</strong></li>
    <li>HTML describes the <strong>structure</strong> of a web page</li>
    <li>HTML elements are the building blocks of HTML pages</li>
    <li>HTML elements are represented by <strong>tags</strong></li>
    <li>Browsers read HTML tags and display the content correctly</li>
  </ul>
</div>

<h2>A Simple HTML Document</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

  &lt;h1&gt;My First Heading&lt;/h1&gt;
  &lt;p&gt;My first paragraph.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>

<h2>Example Explained</h2>
<table class="ref-table">
  <tr><th>Tag</th><th>What it does</th></tr>
  <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Declares this is an HTML5 document</td></tr>
  <tr><td><code>&lt;html&gt;</code></td><td>The root element — wraps the whole page</td></tr>
  <tr><td><code>&lt;head&gt;</code></td><td>Contains meta info (not visible on page)</td></tr>
  <tr><td><code>&lt;title&gt;</code></td><td>Sets the browser tab title</td></tr>
  <tr><td><code>&lt;body&gt;</code></td><td>Everything visible to users goes here</td></tr>
  <tr><td><code>&lt;h1&gt;</code></td><td>A large heading</td></tr>
  <tr><td><code>&lt;p&gt;</code></td><td>A paragraph of text</td></tr>
</table>

<div class="tip">
  💡 <strong>Note:</strong> The content inside <code>&lt;body&gt;</code> is what appears on the screen. The content inside <code>&lt;head&gt;</code> is information <em>about</em> the page.
</div>

<h2>What is a Web Browser?</h2>
<p>A web browser (Chrome, Firefox, Edge, Safari) reads HTML files and displays them as web pages. The browser does not display the HTML tags — it uses them to figure out how to show the content.</p>

<h2>HTML History</h2>
<table class="ref-table">
  <tr><th>Year</th><th>Version</th></tr>
  <tr><td>1991</td><td>HTML 1.0</td></tr>
  <tr><td>1995</td><td>HTML 2.0</td></tr>
  <tr><td>1999</td><td>HTML 4.01</td></tr>
  <tr><td>2012</td><td>HTML5 (modern standard)</td></tr>
  <tr><td>Now</td><td>HTML Living Standard</td></tr>
</table>
      `
    },
    {
      slug: 'editors',
      title: 'HTML Editors',
      group: 'Introduction',
      content: `
<h1>HTML Editors</h1>
<p>HTML pages are text files. You can write them in any text editor — but a good code editor makes it much easier.</p>

<h2>Recommended Editors</h2>

<div class="note">
  <strong>Best editors for beginners:</strong>
  <ul>
    <li>🆚 <strong>VS Code</strong> — Free, fast, by Microsoft. Best choice.</li>
    <li>📝 <strong>Notepad++</strong> — Lightweight, good for Windows</li>
    <li>🌐 <strong>CodePen.io</strong> — Online, no install needed</li>
    <li>📱 <strong>On Android:</strong> Acode or QuickEdit</li>
  </ul>
</div>

<h2>How to Create Your First HTML File</h2>
<ol>
  <li>Open VS Code (or Notepad)</li>
  <li>Type or paste this code:</li>
</ol>

<div class="example">
  <div class="example-label">index.html</div>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;

&lt;h1&gt;Hello, World!&lt;/h1&gt;
&lt;p&gt;I am learning HTML.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>

<ol start="3">
  <li>Save as <code>index.html</code> (make sure the extension is .html)</li>
  <li>Open the file in your browser (Chrome, Firefox)</li>
</ol>

<div class="tip">💡 In VS Code, install the <strong>Live Server</strong> extension — it auto-refreshes your browser whenever you save your file. Very useful!</div>

<h2>Tip: Use the ! Shortcut in VS Code</h2>
<p>In VS Code, open a new <code>.html</code> file, type <code>!</code> and press <kbd>Tab</kbd>. It auto-generates the full HTML boilerplate for you instantly.</p>
      `
    },
    {
      slug: 'basic',
      title: 'HTML Basic',
      group: 'Introduction',
      content: `
<h1>HTML Basic Examples</h1>
<p>Let's look at the most basic and most used HTML elements, so you can start building pages straight away.</p>

<h2>HTML Documents</h2>
<p>All HTML documents must start with a document type declaration: <code>&lt;!DOCTYPE html&gt;</code></p>
<p>The HTML document itself begins with <code>&lt;html&gt;</code> and ends with <code>&lt;/html&gt;</code>.</p>
<p>The visible part of the HTML document is between <code>&lt;body&gt;</code> and <code>&lt;/body&gt;</code>.</p>

<h2>HTML Headings</h2>
<p>HTML headings are defined with the <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> tags:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1&gt;Heading 1 — Biggest&lt;/h1&gt;
&lt;h2&gt;Heading 2&lt;/h2&gt;
&lt;h3&gt;Heading 3&lt;/h3&gt;
&lt;h4&gt;Heading 4&lt;/h4&gt;
&lt;h5&gt;Heading 5&lt;/h5&gt;
&lt;h6&gt;Heading 6 — Smallest&lt;/h6&gt;</code></pre>
</div>
<div class="render-box">
  <h1 style="font-size:1.4rem;margin:0 0 .3rem">Heading 1 — Biggest</h1>
  <h2 style="font-size:1.2rem;margin:0 0 .3rem">Heading 2</h2>
  <h3 style="font-size:1.05rem;margin:0 0 .3rem">Heading 3</h3>
  <h4 style="font-size:.95rem;margin:0 0 .3rem">Heading 4</h4>
  <h5 style="font-size:.85rem;margin:0 0 .3rem">Heading 5</h5>
  <h6 style="font-size:.78rem;margin:0">Heading 6 — Smallest</h6>
</div>

<h2>HTML Paragraphs</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;This is a paragraph.&lt;/p&gt;
&lt;p&gt;This is another paragraph.&lt;/p&gt;</code></pre>
</div>

<h2>HTML Links</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="https://www.alzcamp.com"&gt;Visit ALZ CodeCamp&lt;/a&gt;</code></pre>
</div>
<p>The <code>href</code> attribute specifies the link's destination URL.</p>

<h2>HTML Images</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img src="photo.jpg" alt="My photo" width="300" height="200"&gt;</code></pre>
</div>
<p>Images have no closing tag. The <code>src</code> attribute gives the image path and <code>alt</code> gives a text description.</p>

<div class="tip">💡 Always use lowercase for tag names and attribute values. It's the modern standard.</div>
      `
    },

    // ── HTML ELEMENTS ──────────────────────────────────────
    {
      slug: 'elements',
      title: 'HTML Elements',
      group: 'HTML Elements',
      content: `
<h1>HTML Elements</h1>
<p>An HTML element is everything from the opening tag to the closing tag — including the content in between.</p>

<div class="note">
  <pre style="background:none;border:none;padding:0;margin:0;"><code style="color:var(--text-primary);">&lt;tagname&gt; Content goes here &lt;/tagname&gt;</code></pre>
</div>

<h2>Examples of HTML Elements</h2>
<table class="ref-table">
  <tr><th>Opening tag</th><th>Content</th><th>Closing tag</th></tr>
  <tr><td><code>&lt;h1&gt;</code></td><td>My First Heading</td><td><code>&lt;/h1&gt;</code></td></tr>
  <tr><td><code>&lt;p&gt;</code></td><td>My first paragraph.</td><td><code>&lt;/p&gt;</code></td></tr>
  <tr><td><code>&lt;br&gt;</code></td><td>none</td><td>none (self-closing)</td></tr>
</table>

<h2>Nested HTML Elements</h2>
<p>HTML elements can contain other HTML elements. All elements are nested inside <code>&lt;html&gt;</code>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;

  &lt;h1&gt;My first heading&lt;/h1&gt;
  &lt;p&gt;My first &lt;strong&gt;paragraph&lt;/strong&gt;.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>

<h2>Never Skip the Closing Tag</h2>
<p>Always close your tags. Some tags work without closing tags, but it causes unexpected results and bugs.</p>
<div class="example bad">
  <div class="example-label" style="background:#c0392b;">Bad Practice</div>
  <pre><code>&lt;p&gt;This paragraph has no closing tag
&lt;p&gt;This one does.&lt;/p&gt;</code></pre>
</div>

<h2>Empty HTML Elements</h2>
<p>Some elements have no content and no closing tag. They are called <strong>empty elements</strong> or <strong>void elements</strong>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;br&gt;    &lt;!-- Line break --&gt;
&lt;hr&gt;    &lt;!-- Horizontal line --&gt;
&lt;img src="photo.jpg" alt="Photo"&gt;
&lt;input type="text"&gt;</code></pre>
</div>

<div class="tip">💡 HTML is <strong>not case sensitive</strong> — <code>&lt;P&gt;</code> is the same as <code>&lt;p&gt;</code>. But always use lowercase. It's the professional standard.</div>
      `
    },
    {
      slug: 'attributes',
      title: 'HTML Attributes',
      group: 'HTML Elements',
      content: `
<h1>HTML Attributes</h1>
<p>Attributes provide extra information about HTML elements. They are always placed in the <strong>opening tag</strong>.</p>

<div class="note">
  Attributes usually come in name/value pairs: <code>name="value"</code>
</div>

<h2>The href Attribute</h2>
<p>The <code>&lt;a&gt;</code> tag uses <code>href</code> to define the link destination:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="https://alzcamp.com"&gt;Visit ALZ CodeCamp&lt;/a&gt;</code></pre>
</div>

<h2>The src Attribute</h2>
<p>The <code>&lt;img&gt;</code> tag uses <code>src</code> to specify the image path:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img src="photo.jpg"&gt;</code></pre>
</div>

<h2>Width and Height Attributes</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img src="photo.jpg" width="500" height="300"&gt;</code></pre>
</div>

<h2>The alt Attribute</h2>
<p>The <code>alt</code> attribute specifies text to show if the image fails to load:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img src="photo.jpg" alt="A photo of Lagos island"&gt;</code></pre>
</div>
<div class="tip">⚠️ Always include <code>alt</code> on images. It is required for accessibility (screen readers) and good SEO.</div>

<h2>The style Attribute</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p style="color:red; font-size:20px;"&gt;This text is red.&lt;/p&gt;</code></pre>
</div>

<h2>The lang Attribute</h2>
<p>Always declare the page language inside <code>&lt;html&gt;</code> — it helps search engines and screen readers:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;html lang="en"&gt;</code></pre>
</div>

<h2>The title Attribute</h2>
<p>The <code>title</code> attribute shows a tooltip when you hover over an element:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p title="I am a tooltip"&gt;Hover over me.&lt;/p&gt;</code></pre>
</div>

<h2>Always Quote Attribute Values</h2>
<div class="example bad">
  <div class="example-label" style="background:#c0392b;">Avoid this</div>
  <pre><code>&lt;p title=I am a tooltip&gt;Wrong&lt;/p&gt;</code></pre>
</div>
<div class="example">
  <div class="example-label">Correct</div>
  <pre><code>&lt;p title="I am a tooltip"&gt;Correct&lt;/p&gt;</code></pre>
</div>
      `
    },

    // ── HEADINGS ──────────────────────────────────────────
    {
      slug: 'headings',
      title: 'HTML Headings',
      group: 'Text',
      content: `
<h1>HTML Headings</h1>
<p>Headings are defined with <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>. <code>&lt;h1&gt;</code> is the most important (biggest). <code>&lt;h6&gt;</code> is the least important (smallest).</p>

<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1&gt;Heading 1&lt;/h1&gt;
&lt;h2&gt;Heading 2&lt;/h2&gt;
&lt;h3&gt;Heading 3&lt;/h3&gt;
&lt;h4&gt;Heading 4&lt;/h4&gt;
&lt;h5&gt;Heading 5&lt;/h5&gt;
&lt;h6&gt;Heading 6&lt;/h6&gt;</code></pre>
</div>

<div class="render-box">
  <h1 style="font-size:1.5rem;margin:.1rem 0">Heading 1</h1>
  <h2 style="font-size:1.25rem;margin:.1rem 0">Heading 2</h2>
  <h3 style="font-size:1.1rem;margin:.1rem 0">Heading 3</h3>
  <h4 style="font-size:1rem;margin:.1rem 0">Heading 4</h4>
  <h5 style="font-size:.9rem;margin:.1rem 0">Heading 5</h5>
  <h6 style="font-size:.8rem;margin:.1rem 0">Heading 6</h6>
</div>

<div class="tip">⚠️ <strong>Important:</strong> Use only ONE <code>&lt;h1&gt;</code> per page. It's your main title. Search engines use it to understand your page topic.</div>

<h2>Headings Are Important</h2>
<ul>
  <li>Search engines (Google) use headings to index your page structure</li>
  <li>Users skim pages using headings</li>
  <li>Screen readers use headings for navigation</li>
</ul>

<h2>Headings Have Default Sizes</h2>
<p>You can change heading size with CSS. But do not use headings just to make text big — use them to structure your content:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1 style="font-size:60px;"&gt;Very big heading&lt;/h1&gt;</code></pre>
</div>

<div class="tip">💡 Good rule: <code>&lt;h1&gt;</code> = page title, <code>&lt;h2&gt;</code> = section titles, <code>&lt;h3&gt;</code> = sub-sections.</div>
      `
    },
    {
      slug: 'paragraphs',
      title: 'HTML Paragraphs',
      group: 'Text',
      content: `
<h1>HTML Paragraphs</h1>
<p>A paragraph starts with <code>&lt;p&gt;</code> and ends with <code>&lt;/p&gt;</code>. Browsers automatically add space before and after each paragraph.</p>

<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;This is a paragraph.&lt;/p&gt;
&lt;p&gt;This is another paragraph.&lt;/p&gt;</code></pre>
</div>

<h2>HTML Display</h2>
<p>You cannot control how HTML is displayed. Extra spaces and extra lines are ignored by the browser:</p>
<div class="example">
  <div class="example-label">This code...</div>
  <pre><code>&lt;p&gt;My     favourite
           subject
is HTML.&lt;/p&gt;</code></pre>
</div>
<div class="render-box">
  <p style="margin:0">My favourite subject is HTML.</p>
</div>
<p>The browser collapses all extra spaces and newlines into one.</p>

<h2>The HTML br Element</h2>
<p>Use <code>&lt;br&gt;</code> to add a line break without starting a new paragraph:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;Line one.&lt;br&gt;Line two still in same paragraph.&lt;/p&gt;</code></pre>
</div>

<h2>The HTML hr Element</h2>
<p>The <code>&lt;hr&gt;</code> tag draws a horizontal line (thematic break) to separate content:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h2&gt;Section One&lt;/h2&gt;
&lt;p&gt;Some content.&lt;/p&gt;
&lt;hr&gt;
&lt;h2&gt;Section Two&lt;/h2&gt;
&lt;p&gt;More content.&lt;/p&gt;</code></pre>
</div>

<h2>The HTML pre Element</h2>
<p><code>&lt;pre&gt;</code> preserves spaces and line breaks — useful for code or poems:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;pre&gt;
  My name is   Emeka
  I am from    Lagos
  I love       HTML
&lt;/pre&gt;</code></pre>
</div>
<div class="render-box">
<pre style="margin:0;font-size:.85rem">  My name is   Emeka
  I am from    Lagos
  I love       HTML</pre>
</div>
      `
    },
    {
      slug: 'styles',
      title: 'HTML Styles',
      group: 'Text',
      content: `
<h1>HTML Styles</h1>
<p>The HTML <code>style</code> attribute is used to add styles directly to an element — like color, font, size.</p>

<div class="note">
  <strong>Syntax:</strong><br>
  <code>&lt;tagname style="<em>property</em>:<em>value</em>;"&gt;</code>
</div>

<h2>Background Color</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p style="background-color:yellow;"&gt;Yellow background&lt;/p&gt;</code></pre>
</div>

<h2>Text Color</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1 style="color:blue;"&gt;Blue heading&lt;/h1&gt;
&lt;p style="color:red;"&gt;Red paragraph&lt;/p&gt;</code></pre>
</div>

<h2>Font Family</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1 style="font-family:Arial, sans-serif;"&gt;This uses Arial&lt;/h1&gt;</code></pre>
</div>

<h2>Font Size</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1 style="font-size:40px;"&gt;40px heading&lt;/h1&gt;
&lt;p style="font-size:14px;"&gt;Small paragraph&lt;/p&gt;</code></pre>
</div>

<h2>Text Alignment</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1 style="text-align:center;"&gt;Centered Heading&lt;/h1&gt;
&lt;p style="text-align:right;"&gt;Right-aligned text&lt;/p&gt;</code></pre>
</div>

<div class="tip">💡 Inline styles are fine for learning. In real projects, you'll put all styles in a separate <code>.css</code> file — that's what the CSS course covers!</div>
      `
    },
    {
      slug: 'formatting',
      title: 'HTML Text Formatting',
      group: 'Text',
      content: `
<h1>HTML Text Formatting</h1>
<p>HTML has special elements for defining text with a special meaning — bold, italic, highlighted, deleted, etc.</p>

<h2>Common Formatting Elements</h2>
<table class="ref-table">
  <tr><th>Tag</th><th>Result</th><th>Purpose</th></tr>
  <tr><td><code>&lt;b&gt;</code></td><td><b>Bold text</b></td><td>Visual bold (no meaning)</td></tr>
  <tr><td><code>&lt;strong&gt;</code></td><td><strong>Important text</strong></td><td>Semantic — this text is important</td></tr>
  <tr><td><code>&lt;i&gt;</code></td><td><i>Italic text</i></td><td>Visual italic</td></tr>
  <tr><td><code>&lt;em&gt;</code></td><td><em>Emphasized text</em></td><td>Semantic emphasis</td></tr>
  <tr><td><code>&lt;mark&gt;</code></td><td><mark style="background:yellow;color:#000">Highlighted</mark></td><td>Mark/highlight</td></tr>
  <tr><td><code>&lt;small&gt;</code></td><td><small>Small text</small></td><td>Fine print</td></tr>
  <tr><td><code>&lt;del&gt;</code></td><td><del>Deleted text</del></td><td>Strikethrough / removed</td></tr>
  <tr><td><code>&lt;ins&gt;</code></td><td><ins>Inserted text</ins></td><td>Underline / inserted</td></tr>
  <tr><td><code>&lt;sub&gt;</code></td><td>H<sub>2</sub>O</td><td>Subscript</td></tr>
  <tr><td><code>&lt;sup&gt;</code></td><td>x<sup>2</sup></td><td>Superscript</td></tr>
</table>

<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;This is &lt;b&gt;bold&lt;/b&gt; text.&lt;/p&gt;
&lt;p&gt;This is &lt;strong&gt;important&lt;/strong&gt; text.&lt;/p&gt;
&lt;p&gt;This is &lt;i&gt;italic&lt;/i&gt; text.&lt;/p&gt;
&lt;p&gt;This is &lt;mark&gt;highlighted&lt;/mark&gt; text.&lt;/p&gt;
&lt;p&gt;This is &lt;del&gt;deleted&lt;/del&gt; text.&lt;/p&gt;
&lt;p&gt;Water = H&lt;sub&gt;2&lt;/sub&gt;O&lt;/p&gt;
&lt;p&gt;Area = m&lt;sup&gt;2&lt;/sup&gt;&lt;/p&gt;</code></pre>
</div>

<div class="tip">💡 Use <code>&lt;strong&gt;</code> instead of <code>&lt;b&gt;</code> when the text is genuinely important. It carries semantic meaning that helps search engines.</div>
      `
    },
    {
      slug: 'quotations',
      title: 'HTML Quotations',
      group: 'Text',
      content: `
<h1>HTML Quotations</h1>
<p>HTML has special elements to mark up quoted text and citations correctly.</p>

<h2>The blockquote Element</h2>
<p>Use <code>&lt;blockquote&gt;</code> for a section quoted from another source:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;blockquote cite="https://source.com"&gt;
  The best way to learn to code is to build real projects.
&lt;/blockquote&gt;</code></pre>
</div>
<div class="render-box">
  <blockquote style="border-left:4px solid var(--accent-violet);margin:0;padding:.5rem 1rem;color:var(--text-secondary);font-style:italic">The best way to learn to code is to build real projects.</blockquote>
</div>

<h2>The q Element (Inline Quote)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;Sarg once said: &lt;q&gt;Ship early, improve always.&lt;/q&gt;&lt;/p&gt;</code></pre>
</div>
<div class="render-box">
  <p style="margin:0">Sarg once said: <q>"Ship early, improve always."</q></p>
</div>
<p>Browsers automatically add quotation marks around <code>&lt;q&gt;</code>.</p>

<h2>The abbr Element</h2>
<p>Defines abbreviations or acronyms — hover over it to see the full meaning:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;&lt;abbr title="HyperText Markup Language"&gt;HTML&lt;/abbr&gt; is fun.&lt;/p&gt;</code></pre>
</div>

<h2>The address Element</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;address&gt;
  Written by Sarg Tech&lt;br&gt;
  Lagos, Nigeria
&lt;/address&gt;</code></pre>
</div>

<h2>The cite Element</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p&gt;&lt;cite&gt;Things Fall Apart&lt;/cite&gt; was written by Chinua Achebe.&lt;/p&gt;</code></pre>
</div>
      `
    },

    // ── LINKS ──────────────────────────────────────────────
    {
      slug: 'links',
      title: 'HTML Links',
      group: 'Links & Images',
      content: `
<h1>HTML Links</h1>
<p>Links let users navigate between pages. They are defined with the <code>&lt;a&gt;</code> tag.</p>

<div class="note">
  <strong>Syntax:</strong><br>
  <code>&lt;a href="<em>url</em>"&gt;link text&lt;/a&gt;</code>
</div>

<h2>The href Attribute</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="https://alzcamp.com"&gt;Visit ALZ CodeCamp&lt;/a&gt;</code></pre>
</div>
<div class="render-box">
  <a href="#" style="color:#7c3aed">Visit ALZ CodeCamp</a>
</div>

<h2>Open Link in New Tab</h2>
<p>The <code>target</code> attribute specifies where to open the link:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="https://alzcamp.com" target="_blank"&gt;Open in new tab&lt;/a&gt;</code></pre>
</div>

<table class="ref-table">
  <tr><th>target value</th><th>Opens in</th></tr>
  <tr><td><code>_self</code></td><td>Same tab (default)</td></tr>
  <tr><td><code>_blank</code></td><td>New tab or window</td></tr>
</table>

<h2>Absolute vs Relative URLs</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;!-- Absolute URL (full address) --&gt;
&lt;a href="https://alzcamp.com/courses"&gt;Courses&lt;/a&gt;

&lt;!-- Relative URL (within your own site) --&gt;
&lt;a href="about.html"&gt;About Page&lt;/a&gt;
&lt;a href="/courses/html.html"&gt;HTML Course&lt;/a&gt;</code></pre>
</div>

<h2>Link to Page Section (Anchor)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;!-- The link --&gt;
&lt;a href="#contact"&gt;Jump to Contact section&lt;/a&gt;

&lt;!-- The target --&gt;
&lt;section id="contact"&gt;
  &lt;h2&gt;Contact Us&lt;/h2&gt;
&lt;/section&gt;</code></pre>
</div>

<h2>Link as Button (with CSS)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="/signup" style="
  background:#7c3aed;
  color:white;
  padding:10px 20px;
  border-radius:8px;
  text-decoration:none;
"&gt;Sign Up&lt;/a&gt;</code></pre>
</div>

<h2>Email Link</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="mailto:hello@alzcamp.com"&gt;Email us&lt;/a&gt;</code></pre>
</div>

<div class="tip">💡 Always add <code>rel="noopener noreferrer"</code> when using <code>target="_blank"</code> — it's a security best practice.</div>
      `
    },
    {
      slug: 'images',
      title: 'HTML Images',
      group: 'Links & Images',
      content: `
<h1>HTML Images</h1>
<p>Images make pages more visually engaging. The <code>&lt;img&gt;</code> tag embeds an image — it is a self-closing tag (no closing tag needed).</p>

<div class="note">
  <strong>Syntax:</strong><br>
  <code>&lt;img src="<em>url</em>" alt="<em>description</em>"&gt;</code>
</div>

<h2>Required Attributes</h2>
<table class="ref-table">
  <tr><th>Attribute</th><th>Purpose</th></tr>
  <tr><td><code>src</code></td><td>Path or URL to the image file</td></tr>
  <tr><td><code>alt</code></td><td>Alternate text if image fails to load (also for screen readers)</td></tr>
</table>

<h2>Image Size</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img src="photo.jpg" alt="Lagos" width="500" height="300"&gt;</code></pre>
</div>
<p>Always specify width and height — it prevents page "jumping" as images load.</p>

<h2>Images from the Internet</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img
  src="https://placekitten.com/400/250"
  alt="A cute kitten"
  width="400"
  height="250"
&gt;</code></pre>
</div>

<h2>Image as a Link</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;a href="https://alzcamp.com"&gt;
  &lt;img src="logo.png" alt="ALZ CodeCamp Logo"&gt;
&lt;/a&gt;</code></pre>
</div>

<h2>The figure and figcaption Elements</h2>
<p>Use <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code> to add a caption to an image:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;figure&gt;
  &lt;img src="lagos.jpg" alt="Lagos Island"&gt;
  &lt;figcaption&gt;Fig 1 — Lagos Island skyline at night.&lt;/figcaption&gt;
&lt;/figure&gt;</code></pre>
</div>

<h2>Common Image Formats</h2>
<table class="ref-table">
  <tr><th>Format</th><th>Best for</th></tr>
  <tr><td>.jpg / .jpeg</td><td>Photos (small file size)</td></tr>
  <tr><td>.png</td><td>Graphics with transparency</td></tr>
  <tr><td>.svg</td><td>Logos and icons (scales perfectly)</td></tr>
  <tr><td>.webp</td><td>Modern format — smaller than jpg/png</td></tr>
  <tr><td>.gif</td><td>Simple animations</td></tr>
</table>
      `
    },

    // ── LISTS ──────────────────────────────────────────────
    {
      slug: 'lists',
      title: 'HTML Lists',
      group: 'Lists & Tables',
      content: `
<h1>HTML Lists</h1>
<p>HTML supports three types of lists: unordered, ordered, and description lists.</p>

<h2>Unordered List</h2>
<p>An unordered list starts with <code>&lt;ul&gt;</code>. Each item uses <code>&lt;li&gt;</code>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;ul&gt;
  &lt;li&gt;HTML&lt;/li&gt;
  &lt;li&gt;CSS&lt;/li&gt;
  &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ul&gt;</code></pre>
</div>
<div class="render-box">
  <ul style="margin:0 0 0 1.5rem;padding:0;color:var(--text-secondary)">
    <li>HTML</li><li>CSS</li><li>JavaScript</li>
  </ul>
</div>

<h2>Ordered List</h2>
<p>An ordered list starts with <code>&lt;ol&gt;</code>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;ol&gt;
  &lt;li&gt;Learn HTML&lt;/li&gt;
  &lt;li&gt;Learn CSS&lt;/li&gt;
  &lt;li&gt;Learn JavaScript&lt;/li&gt;
  &lt;li&gt;Get a Job&lt;/li&gt;
&lt;/ol&gt;</code></pre>
</div>
<div class="render-box">
  <ol style="margin:0 0 0 1.5rem;padding:0;color:var(--text-secondary)">
    <li>Learn HTML</li><li>Learn CSS</li><li>Learn JavaScript</li><li>Get a Job</li>
  </ol>
</div>

<h2>Nested Lists</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;ul&gt;
  &lt;li&gt;Frontend Dev
    &lt;ul&gt;
      &lt;li&gt;HTML&lt;/li&gt;
      &lt;li&gt;CSS&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/li&gt;
  &lt;li&gt;Backend Dev
    &lt;ul&gt;
      &lt;li&gt;Node.js&lt;/li&gt;
      &lt;li&gt;PHP&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/li&gt;
&lt;/ul&gt;</code></pre>
</div>

<h2>Description List</h2>
<p>A description list (<code>&lt;dl&gt;</code>) contains terms (<code>&lt;dt&gt;</code>) and descriptions (<code>&lt;dd&gt;</code>):</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;dl&gt;
  &lt;dt&gt;HTML&lt;/dt&gt;
  &lt;dd&gt;The structure language of the web.&lt;/dd&gt;
  &lt;dt&gt;CSS&lt;/dt&gt;
  &lt;dd&gt;The styling language of the web.&lt;/dd&gt;
&lt;/dl&gt;</code></pre>
</div>

<h2>List Markers (CSS)</h2>
<p>Use <code>list-style-type</code> to change the bullet style:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;ul style="list-style-type:square;"&gt;...&lt;/ul&gt;
&lt;ul style="list-style-type:none;"&gt;...&lt;/ul&gt;  &lt;!-- no bullet --&gt;
&lt;ol style="list-style-type:upper-roman;"&gt;...&lt;/ol&gt;</code></pre>
</div>
      `
    },
    {
      slug: 'tables',
      title: 'HTML Tables',
      group: 'Lists & Tables',
      content: `
<h1>HTML Tables</h1>
<p>Tables let you display data in rows and columns — like a spreadsheet inside your webpage.</p>

<h2>Basic Table Structure</h2>
<table class="ref-table" style="margin-bottom:.5rem">
  <tr><th>Tag</th><th>Purpose</th></tr>
  <tr><td><code>&lt;table&gt;</code></td><td>Defines the table</td></tr>
  <tr><td><code>&lt;tr&gt;</code></td><td>Table row</td></tr>
  <tr><td><code>&lt;th&gt;</code></td><td>Header cell (bold, centered)</td></tr>
  <tr><td><code>&lt;td&gt;</code></td><td>Data cell</td></tr>
</table>

<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Name&lt;/th&gt;
    &lt;th&gt;City&lt;/th&gt;
    &lt;th&gt;Score&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Emeka&lt;/td&gt;
    &lt;td&gt;Lagos&lt;/td&gt;
    &lt;td&gt;95&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Amaka&lt;/td&gt;
    &lt;td&gt;Abuja&lt;/td&gt;
    &lt;td&gt;88&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
</div>

<h2>Table Sections: thead, tbody, tfoot</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;table&gt;
  &lt;thead&gt;
    &lt;tr&gt;&lt;th&gt;Name&lt;/th&gt;&lt;th&gt;Score&lt;/th&gt;&lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;&lt;td&gt;Emeka&lt;/td&gt;&lt;td&gt;95&lt;/td&gt;&lt;/tr&gt;
    &lt;tr&gt;&lt;td&gt;Amaka&lt;/td&gt;&lt;td&gt;88&lt;/td&gt;&lt;/tr&gt;
  &lt;/tbody&gt;
  &lt;tfoot&gt;
    &lt;tr&gt;&lt;td&gt;Average&lt;/td&gt;&lt;td&gt;91.5&lt;/td&gt;&lt;/tr&gt;
  &lt;/tfoot&gt;
&lt;/table&gt;</code></pre>
</div>

<h2>Colspan and Rowspan</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th colspan="2"&gt;Name&lt;/th&gt;  &lt;!-- spans 2 columns --&gt;
    &lt;th&gt;Age&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Emeka&lt;/td&gt;
    &lt;td&gt;Obi&lt;/td&gt;
    &lt;td rowspan="2"&gt;22&lt;/td&gt;  &lt;!-- spans 2 rows --&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
</div>

<h2>Adding a Caption</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;table&gt;
  &lt;caption&gt;Student Scores — Term 1&lt;/caption&gt;
  &lt;tr&gt;&lt;th&gt;Name&lt;/th&gt;&lt;th&gt;Score&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Emeka&lt;/td&gt;&lt;td&gt;95&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
</div>

<div class="tip">💡 Add borders with CSS: <code>table, th, td &#123; border: 1px solid black; &#125;</code></div>
      `
    },

    // ── FORMS ──────────────────────────────────────────────
    {
      slug: 'forms',
      title: 'HTML Forms',
      group: 'Forms',
      content: `
<h1>HTML Forms</h1>
<p>An HTML form collects input from the user — like a login form, signup form, or contact form.</p>

<div class="note">
  <strong>Syntax:</strong>
  <pre style="background:none;border:none;padding:0;margin:.5rem 0 0"><code style="color:var(--text-primary)">&lt;form action="/submit" method="POST"&gt;
  ...inputs...
&lt;/form&gt;</code></pre>
</div>

<table class="ref-table">
  <tr><th>Attribute</th><th>Purpose</th></tr>
  <tr><td><code>action</code></td><td>Where to send the form data (URL)</td></tr>
  <tr><td><code>method</code></td><td><code>GET</code> or <code>POST</code> — how to send data</td></tr>
</table>

<h2>The input Element</h2>
<p><code>&lt;input&gt;</code> is the most important form element. The <code>type</code> attribute controls what kind of input:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;input type="text" placeholder="Your name"&gt;
&lt;input type="email" placeholder="Email address"&gt;
&lt;input type="password" placeholder="Password"&gt;
&lt;input type="number" min="1" max="100"&gt;
&lt;input type="tel" placeholder="08012345678"&gt;
&lt;input type="date"&gt;
&lt;input type="file"&gt;
&lt;input type="checkbox"&gt; I agree
&lt;input type="radio" name="gender" value="male"&gt; Male
&lt;input type="submit" value="Send"&gt;</code></pre>
</div>

<h2>Labels</h2>
<p>Always connect a <code>&lt;label&gt;</code> to its input using <code>for</code> + <code>id</code>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;label for="email"&gt;Email:&lt;/label&gt;
&lt;input type="email" id="email" name="email"&gt;</code></pre>
</div>
<p>Clicking the label now focuses the input — important for mobile and accessibility.</p>

<h2>Textarea</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;label for="msg"&gt;Message:&lt;/label&gt;
&lt;textarea id="msg" name="msg" rows="5" cols="40"
  placeholder="Write your message..."&gt;&lt;/textarea&gt;</code></pre>
</div>

<h2>Select Dropdown</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;label for="state"&gt;State:&lt;/label&gt;
&lt;select id="state" name="state"&gt;
  &lt;option value=""&gt;-- Select --&lt;/option&gt;
  &lt;option value="lagos"&gt;Lagos&lt;/option&gt;
  &lt;option value="abuja"&gt;Abuja&lt;/option&gt;
  &lt;option value="ph"&gt;Port Harcourt&lt;/option&gt;
&lt;/select&gt;</code></pre>
</div>

<h2>A Complete Login Form</h2>
<div class="example">
  <div class="example-label">Full Example</div>
  <pre><code>&lt;form action="/login" method="POST"&gt;

  &lt;label for="email"&gt;Email:&lt;/label&gt;&lt;br&gt;
  &lt;input type="email" id="email" name="email" required&gt;&lt;br&gt;&lt;br&gt;

  &lt;label for="pass"&gt;Password:&lt;/label&gt;&lt;br&gt;
  &lt;input type="password" id="pass" name="pass" required&gt;&lt;br&gt;&lt;br&gt;

  &lt;input type="submit" value="Login"&gt;

&lt;/form&gt;</code></pre>
</div>
      `
    },
    {
      slug: 'form-attributes',
      title: 'HTML Form Attributes',
      group: 'Forms',
      content: `
<h1>HTML Form Attributes</h1>
<p>Form inputs have many attributes that add validation, hints, and behaviour.</p>

<h2>Important Input Attributes</h2>
<table class="ref-table">
  <tr><th>Attribute</th><th>Purpose</th><th>Example</th></tr>
  <tr><td><code>required</code></td><td>Field must be filled</td><td><code>&lt;input required&gt;</code></td></tr>
  <tr><td><code>placeholder</code></td><td>Hint text inside field</td><td><code>placeholder="Enter name"</code></td></tr>
  <tr><td><code>value</code></td><td>Default value</td><td><code>value="Nigeria"</code></td></tr>
  <tr><td><code>disabled</code></td><td>Field is grayed out</td><td><code>&lt;input disabled&gt;</code></td></tr>
  <tr><td><code>readonly</code></td><td>User can't edit</td><td><code>&lt;input readonly&gt;</code></td></tr>
  <tr><td><code>min</code> / <code>max</code></td><td>Number range</td><td><code>min="1" max="100"</code></td></tr>
  <tr><td><code>maxlength</code></td><td>Max characters</td><td><code>maxlength="50"</code></td></tr>
  <tr><td><code>pattern</code></td><td>Regex validation</td><td><code>pattern="[0-9]{11}"</code></td></tr>
  <tr><td><code>autofocus</code></td><td>Auto-focus on load</td><td><code>&lt;input autofocus&gt;</code></td></tr>
</table>

<div class="example">
  <div class="example-label">Example — Phone validation</div>
  <pre><code>&lt;label for="phone"&gt;Nigerian Phone Number:&lt;/label&gt;
&lt;input
  type="tel"
  id="phone"
  name="phone"
  placeholder="08012345678"
  pattern="0[7-9][0-1][0-9]{8}"
  maxlength="11"
  required
&gt;</code></pre>
</div>

<h2>The name Attribute</h2>
<p><code>name</code> is essential — it's the key used to identify the data on the server:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;input type="text" name="fullName"&gt;
&lt;input type="email" name="email"&gt;
&lt;!-- Server receives: fullName=Emeka&email=e@mail.com --&gt;</code></pre>
</div>
<div class="tip">⚠️ An input without a <code>name</code> attribute will NOT be sent when the form is submitted.</div>

<h2>autocomplete</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;form autocomplete="on"&gt;
  &lt;input type="email" name="email" autocomplete="email"&gt;
  &lt;input type="password" name="pass" autocomplete="current-password"&gt;
&lt;/form&gt;</code></pre>
</div>
      `
    },

    // ── SEMANTIC ──────────────────────────────────────────
    {
      slug: 'semantic',
      title: 'HTML Semantic Elements',
      group: 'Semantic HTML',
      content: `
<h1>HTML Semantic Elements</h1>
<p>Semantic elements have a clear meaning — both for the browser and the developer.</p>

<div class="note">
  <strong>Non-semantic:</strong> <code>&lt;div&gt;</code>, <code>&lt;span&gt;</code> — tells you nothing about content<br>
  <strong>Semantic:</strong> <code>&lt;header&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code> — clearly describes content
</div>

<h2>Why Semantic HTML Matters</h2>
<ul>
  <li>🔍 <strong>SEO:</strong> Google understands your page structure better</li>
  <li>♿ <strong>Accessibility:</strong> Screen readers can navigate properly</li>
  <li>👨‍💻 <strong>Readability:</strong> Other developers understand your code faster</li>
</ul>

<h2>Common Semantic Elements</h2>
<table class="ref-table">
  <tr><th>Element</th><th>Use it for</th></tr>
  <tr><td><code>&lt;header&gt;</code></td><td>Page header or section header (logo, nav)</td></tr>
  <tr><td><code>&lt;nav&gt;</code></td><td>Navigation links</td></tr>
  <tr><td><code>&lt;main&gt;</code></td><td>The main unique content of the page</td></tr>
  <tr><td><code>&lt;section&gt;</code></td><td>A thematic grouping of content</td></tr>
  <tr><td><code>&lt;article&gt;</code></td><td>Self-contained content (blog post, news item)</td></tr>
  <tr><td><code>&lt;aside&gt;</code></td><td>Sidebar content (related links, ads)</td></tr>
  <tr><td><code>&lt;footer&gt;</code></td><td>Page footer (copyright, links)</td></tr>
  <tr><td><code>&lt;figure&gt;</code></td><td>Image with caption</td></tr>
  <tr><td><code>&lt;figcaption&gt;</code></td><td>Caption for a figure</td></tr>
  <tr><td><code>&lt;time&gt;</code></td><td>Date or time</td></tr>
  <tr><td><code>&lt;mark&gt;</code></td><td>Highlighted/relevant text</td></tr>
</table>

<h2>Semantic Page Layout</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;title&gt;My Website&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

  &lt;header&gt;
    &lt;nav&gt;
      &lt;a href="/"&gt;Home&lt;/a&gt;
      &lt;a href="/about"&gt;About&lt;/a&gt;
    &lt;/nav&gt;
  &lt;/header&gt;

  &lt;main&gt;
    &lt;section&gt;
      &lt;h2&gt;Latest Articles&lt;/h2&gt;
      &lt;article&gt;
        &lt;h3&gt;How to Learn HTML Fast&lt;/h3&gt;
        &lt;p&gt;Published &lt;time datetime="2026-01-01"&gt;Jan 1, 2026&lt;/time&gt;&lt;/p&gt;
        &lt;p&gt;Article content here...&lt;/p&gt;
      &lt;/article&gt;
    &lt;/section&gt;
    &lt;aside&gt;
      &lt;h3&gt;Related Links&lt;/h3&gt;
    &lt;/aside&gt;
  &lt;/main&gt;

  &lt;footer&gt;
    &lt;p&gt;&amp;copy; 2026 ALZ CodeCamp&lt;/p&gt;
  &lt;/footer&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>
      `
    },
    {
      slug: 'classes-ids',
      title: 'HTML Classes & IDs',
      group: 'Semantic HTML',
      content: `
<h1>HTML Classes and IDs</h1>
<p>Classes and IDs are the two most-used attributes in HTML. They let CSS and JavaScript target specific elements.</p>

<h2>The class Attribute</h2>
<p>Classes are reusable. Multiple elements can share the same class:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;p class="highlight"&gt;First important point.&lt;/p&gt;
&lt;p class="highlight"&gt;Second important point.&lt;/p&gt;
&lt;p&gt;Normal paragraph.&lt;/p&gt;</code></pre>
</div>

<p>CSS to style them all at once:</p>
<div class="example">
  <div class="example-label">CSS</div>
  <pre><code>.highlight {
  background-color: yellow;
  font-weight: bold;
}</code></pre>
</div>

<h2>Multiple Classes</h2>
<p>An element can have multiple classes (space-separated):</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;div class="card featured large"&gt;...&lt;/div&gt;</code></pre>
</div>

<h2>The id Attribute</h2>
<p>IDs are unique — only ONE element per page should have a given id:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;h1 id="page-title"&gt;ALZ CodeCamp&lt;/h1&gt;
&lt;section id="contact"&gt;...&lt;/section&gt;</code></pre>
</div>

<table class="ref-table">
  <tr><th></th><th>class</th><th>id</th></tr>
  <tr><td>Unique?</td><td>❌ Can repeat</td><td>✅ Must be unique</td></tr>
  <tr><td>CSS selector</td><td><code>.classname</code></td><td><code>#idname</code></td></tr>
  <tr><td>JS selector</td><td><code>querySelectorAll(".x")</code></td><td><code>getElementById("x")</code></td></tr>
  <tr><td>Link anchor</td><td>❌</td><td>✅ <code>href="#idname"</code></td></tr>
</table>

<h2>Real-World Usage</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;nav id="main-nav"&gt;
  &lt;a class="nav-link active" href="/"&gt;Home&lt;/a&gt;
  &lt;a class="nav-link" href="/courses"&gt;Courses&lt;/a&gt;
  &lt;a class="nav-link" href="/contact"&gt;Contact&lt;/a&gt;
&lt;/nav&gt;

&lt;div class="card"&gt;...&lt;/div&gt;
&lt;div class="card featured"&gt;...&lt;/div&gt;</code></pre>
</div>
      `
    },

    // ── ADVANCED ──────────────────────────────────────────
    {
      slug: 'head',
      title: 'HTML Head Element',
      group: 'Advanced',
      content: `
<h1>The HTML &lt;head&gt; Element</h1>
<p>The <code>&lt;head&gt;</code> element is a container for metadata. Metadata is not displayed on the page — it is used by browsers and search engines.</p>

<h2>What Goes Inside head?</h2>
<table class="ref-table">
  <tr><th>Element</th><th>Purpose</th></tr>
  <tr><td><code>&lt;title&gt;</code></td><td>Browser tab title (required)</td></tr>
  <tr><td><code>&lt;meta&gt;</code></td><td>Charset, viewport, description, OG tags</td></tr>
  <tr><td><code>&lt;link&gt;</code></td><td>Link to CSS files, favicon</td></tr>
  <tr><td><code>&lt;style&gt;</code></td><td>Inline CSS styles</td></tr>
  <tr><td><code>&lt;script&gt;</code></td><td>JavaScript (or link to JS file)</td></tr>
</table>

<h2>Charset</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;meta charset="UTF-8"&gt;</code></pre>
</div>
<p>UTF-8 supports all characters — including Yoruba, Igbo, Hausa special characters and emojis. Always include it.</p>

<h2>Viewport (Mobile-Friendly)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>
</div>
<p>Without this, your page looks tiny on mobile phones.</p>

<h2>Description (SEO)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;meta name="description"
  content="Free HTML course for Nigerian developers. Learn HTML from scratch."&gt;</code></pre>
</div>
<p>Google shows this text in search results under your page title.</p>

<h2>Favicon</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;link rel="icon" type="image/png" href="/images/favicon.png"&gt;
&lt;!-- Or emoji favicon (no image needed) --&gt;
&lt;link rel="icon" href="data:image/svg+xml,&lt;svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'&gt;&lt;text y='.9em' font-size='90'&gt;🏕&lt;/text&gt;&lt;/svg&gt;"&gt;</code></pre>
</div>

<h2>OG Tags (WhatsApp / Facebook Preview)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;meta property="og:title" content="ALZ CodeCamp"&gt;
&lt;meta property="og:description" content="Free coding for Nigerian developers"&gt;
&lt;meta property="og:image" content="/img/og-cover.png"&gt;
&lt;meta property="og:type" content="website"&gt;</code></pre>
</div>

<h2>Full head Template</h2>
<div class="example">
  <div class="example-label">Best Practice Template</div>
  <pre><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="Page description here"&gt;
  &lt;title&gt;Page Title — Site Name&lt;/title&gt;
  &lt;link rel="icon" href="/favicon.ico"&gt;
  &lt;link rel="stylesheet" href="/css/style.css"&gt;
&lt;/head&gt;</code></pre>
</div>
      `
    },
    {
      slug: 'layout',
      title: 'HTML Layout',
      group: 'Advanced',
      content: `
<h1>HTML Layout</h1>
<p>A webpage layout defines how content sections are arranged. There are several ways to create layouts in HTML/CSS.</p>

<h2>Typical Page Layout</h2>
<div class="render-box" style="font-size:.82rem;padding:1rem">
  <div style="background:rgba(124,58,237,.2);border:1px solid rgba(124,58,237,.3);text-align:center;padding:.5rem;border-radius:6px;margin-bottom:.4rem">Header / Nav</div>
  <div style="display:grid;grid-template-columns:1fr 3fr;gap:.4rem;margin-bottom:.4rem">
    <div style="background:rgba(124,58,237,.1);border:1px solid rgba(124,58,237,.2);text-align:center;padding:1.5rem .5rem;border-radius:6px">Sidebar / Nav</div>
    <div style="background:rgba(124,58,237,.1);border:1px solid rgba(124,58,237,.2);text-align:center;padding:1.5rem .5rem;border-radius:6px">Main Content</div>
  </div>
  <div style="background:rgba(124,58,237,.2);border:1px solid rgba(124,58,237,.3);text-align:center;padding:.5rem;border-radius:6px">Footer</div>
</div>

<h2>Using Semantic Elements for Layout</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;header&gt;Header&lt;/header&gt;
&lt;nav&gt;Navigation&lt;/nav&gt;
&lt;main&gt;
  &lt;section&gt;Main content&lt;/section&gt;
  &lt;aside&gt;Sidebar&lt;/aside&gt;
&lt;/main&gt;
&lt;footer&gt;Footer&lt;/footer&gt;</code></pre>
</div>

<h2>CSS Flexbox Layout</h2>
<p>Flexbox is the most common modern layout method:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;style&gt;
.container {
  display: flex;
  gap: 20px;
}
.sidebar { width: 250px; }
.main { flex: 1; }
&lt;/style&gt;

&lt;div class="container"&gt;
  &lt;aside class="sidebar"&gt;Sidebar&lt;/aside&gt;
  &lt;main class="main"&gt;Main content&lt;/main&gt;
&lt;/div&gt;</code></pre>
</div>

<h2>CSS Grid Layout</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;style&gt;
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}
&lt;/style&gt;

&lt;div class="grid"&gt;
  &lt;div&gt;Card 1&lt;/div&gt;
  &lt;div&gt;Card 2&lt;/div&gt;
  &lt;div&gt;Card 3&lt;/div&gt;
&lt;/div&gt;</code></pre>
</div>

<div class="tip">💡 Layouts are mostly done with CSS, not HTML. This is just the structure — you'll learn all the layout power in the CSS course!</div>
      `
    },
    {
      slug: 'responsive',
      title: 'HTML Responsive',
      group: 'Advanced',
      content: `
<h1>HTML Responsive Web Design</h1>
<p>Responsive design means your page looks good on ALL screen sizes — desktop, tablet, and mobile phone.</p>

<h2>The Viewport Meta Tag</h2>
<p>This one tag makes your website mobile-friendly. Always include it:</p>
<div class="example">
  <div class="example-label">Always include this in &lt;head&gt;</div>
  <pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>
</div>

<h2>Responsive Images</h2>
<p>Use <code>max-width: 100%</code> so images never overflow their container:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;img src="photo.jpg" alt="Photo"
  style="max-width:100%; height:auto;"&gt;</code></pre>
</div>

<h2>CSS Media Queries</h2>
<p>Media queries change styles based on screen size:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;style&gt;
/* Default (mobile first) */
.nav-menu { display: none; }

/* Tablet and up */
@media (min-width: 768px) {
  .nav-menu { display: flex; }
}

/* Desktop */
@media (min-width: 1024px) {
  .container { max-width: 1200px; margin: 0 auto; }
}
&lt;/style&gt;</code></pre>
</div>

<h2>Responsive Grid with CSS</h2>
<div class="example">
  <div class="example-label">Example — 3 columns on desktop, 1 on mobile</div>
  <pre><code>&lt;style&gt;
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
&lt;/style&gt;

&lt;div class="cards"&gt;
  &lt;div class="card"&gt;Card 1&lt;/div&gt;
  &lt;div class="card"&gt;Card 2&lt;/div&gt;
  &lt;div class="card"&gt;Card 3&lt;/div&gt;
&lt;/div&gt;</code></pre>
</div>

<div class="tip">💡 <code>repeat(auto-fit, minmax(250px, 1fr))</code> is a magic CSS trick — it automatically creates as many columns as fit the screen!</div>

<h2>Testing Responsiveness</h2>
<ol>
  <li>Open Chrome DevTools (F12)</li>
  <li>Click the <strong>device toolbar</strong> icon (📱)</li>
  <li>Select a phone size (iPhone, Pixel, etc.)</li>
  <li>See how your page looks on mobile</li>
</ol>
      `
    },
    {
      slug: 'multimedia',
      title: 'HTML Multimedia',
      group: 'Advanced',
      content: `
<h1>HTML Multimedia</h1>
<p>Multimedia includes audio and video. HTML5 added native support for both — no plugins needed.</p>

<h2>HTML Video</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;video width="640" height="360" controls&gt;
  &lt;source src="video.mp4" type="video/mp4"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>
</div>

<table class="ref-table">
  <tr><th>Attribute</th><th>Effect</th></tr>
  <tr><td><code>controls</code></td><td>Shows play, pause, volume buttons</td></tr>
  <tr><td><code>autoplay</code></td><td>Plays automatically on load</td></tr>
  <tr><td><code>muted</code></td><td>Starts muted (required for autoplay)</td></tr>
  <tr><td><code>loop</code></td><td>Loops forever</td></tr>
  <tr><td><code>poster</code></td><td>Thumbnail image before play</td></tr>
  <tr><td><code>preload</code></td><td><code>auto</code>, <code>metadata</code>, or <code>none</code></td></tr>
</table>

<h2>Video with Poster (Thumbnail)</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;video
  width="640"
  height="360"
  controls
  poster="thumbnail.jpg"
  preload="metadata"
&gt;
  &lt;source src="lesson.mp4" type="video/mp4"&gt;
&lt;/video&gt;</code></pre>
</div>

<h2>HTML Audio</h2>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;audio controls&gt;
  &lt;source src="audio.mp3" type="audio/mpeg"&gt;
  Your browser does not support audio.
&lt;/audio&gt;</code></pre>
</div>

<h2>Embed YouTube Video</h2>
<p>The easiest way — use an <code>&lt;iframe&gt;</code>:</p>
<div class="example">
  <div class="example-label">Example</div>
  <pre><code>&lt;iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="YouTube video player"
  allow="accelerometer; autoplay; clipboard-write;
         encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
&gt;&lt;/iframe&gt;</code></pre>
</div>
<div class="tip">💡 Replace <code>VIDEO_ID</code> with the code after <code>?v=</code> in any YouTube URL.</div>
      `
    },

    // ── FINAL PROJECT ─────────────────────────────────────
    {
      slug: 'project',
      title: '🏆 Final Project',
      group: 'Project',
      content: `
<h1>HTML Final Project — Personal Portfolio</h1>
<p>You have learned everything you need. Now let's put it all together into a real project: your <strong>Personal Portfolio Page</strong>.</p>

<div class="note">
  <strong>What you will build:</strong>
  <ul>
    <li>✅ Proper HTML structure with semantic tags</li>
    <li>✅ Navigation bar with links</li>
    <li>✅ Hero section with your name and title</li>
    <li>✅ About section with image</li>
    <li>✅ Skills table</li>
    <li>✅ Projects section with links</li>
    <li>✅ Contact form</li>
    <li>✅ Footer</li>
  </ul>
</div>

<h2>The Complete Code</h2>
<div class="example">
  <div class="example-label">portfolio.html</div>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="Emeka Obi — Frontend Developer from Lagos, Nigeria"&gt;
  &lt;title&gt;Emeka Obi — Developer&lt;/title&gt;
  &lt;style&gt;
    body { font-family: Arial, sans-serif; margin: 0; color: #333; }
    nav { background: #1a1a2e; padding: 1rem 2rem; display: flex; gap: 2rem; }
    nav a { color: white; text-decoration: none; font-weight: 600; }
    nav a:hover { color: #a855f7; }
    .hero { background: #0f3460; color: white; text-align: center; padding: 5rem 2rem; }
    .hero h1 { font-size: 3rem; margin-bottom: 0.5rem; }
    .hero p { font-size: 1.2rem; opacity: 0.85; }
    section { padding: 3rem 2rem; max-width: 900px; margin: 0 auto; }
    h2 { border-bottom: 2px solid #a855f7; padding-bottom: 0.5rem; }
    table { width: 100%; border-collapse: collapse; }
    td, th { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background: #1a1a2e; color: white; }
    .projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
    .project-card { border: 1px solid #ddd; border-radius: 10px; padding: 1.2rem; }
    .project-card h3 { margin-top: 0; }
    form { display: flex; flex-direction: column; gap: 1rem; max-width: 500px; }
    input, textarea { padding: 0.7rem; border: 1px solid #ccc; border-radius: 6px; font-size: 1rem; }
    button { background: #a855f7; color: white; border: none; padding: 0.8rem 2rem; border-radius: 6px; font-size: 1rem; cursor: pointer; }
    footer { background: #1a1a2e; color: #aaa; text-align: center; padding: 1.5rem; margin-top: 3rem; }
    img { max-width: 100%; border-radius: 10px; }
  &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;

&lt;header&gt;
  &lt;nav&gt;
    &lt;a href="#about"&gt;About&lt;/a&gt;
    &lt;a href="#skills"&gt;Skills&lt;/a&gt;
    &lt;a href="#projects"&gt;Projects&lt;/a&gt;
    &lt;a href="#contact"&gt;Contact&lt;/a&gt;
  &lt;/nav&gt;
&lt;/header&gt;

&lt;main&gt;
  &lt;section class="hero"&gt;
    &lt;h1&gt;Hi, I&rsquo;m Emeka 👋&lt;/h1&gt;
    &lt;p&gt;Frontend Developer &amp;bull; Lagos, Nigeria&lt;/p&gt;
    &lt;p&gt;Building the web, one line of HTML at a time.&lt;/p&gt;
  &lt;/section&gt;

  &lt;section id="about"&gt;
    &lt;h2&gt;About Me&lt;/h2&gt;
    &lt;img src="me.jpg" alt="Photo of Emeka" width="200"&gt;
    &lt;p&gt;I am a self-taught developer from Lagos, Nigeria. I learned
    HTML at &lt;a href="https://alzcamp.com"&gt;ALZ CodeCamp&lt;/a&gt;.
    I love building clean, fast websites.&lt;/p&gt;
  &lt;/section&gt;

  &lt;section id="skills"&gt;
    &lt;h2&gt;My Skills&lt;/h2&gt;
    &lt;table&gt;
      &lt;thead&gt;
        &lt;tr&gt;&lt;th&gt;Skill&lt;/th&gt;&lt;th&gt;Level&lt;/th&gt;&lt;th&gt;Status&lt;/th&gt;&lt;/tr&gt;
      &lt;/thead&gt;
      &lt;tbody&gt;
        &lt;tr&gt;&lt;td&gt;HTML&lt;/td&gt;&lt;td&gt;Advanced&lt;/td&gt;&lt;td&gt;✅ Certified&lt;/td&gt;&lt;/tr&gt;
        &lt;tr&gt;&lt;td&gt;CSS&lt;/td&gt;&lt;td&gt;Intermediate&lt;/td&gt;&lt;td&gt;📚 Learning&lt;/td&gt;&lt;/tr&gt;
        &lt;tr&gt;&lt;td&gt;JavaScript&lt;/td&gt;&lt;td&gt;Beginner&lt;/td&gt;&lt;td&gt;🔜 Next up&lt;/td&gt;&lt;/tr&gt;
      &lt;/tbody&gt;
    &lt;/table&gt;
  &lt;/section&gt;

  &lt;section id="projects"&gt;
    &lt;h2&gt;My Projects&lt;/h2&gt;
    &lt;div class="projects"&gt;
      &lt;div class="project-card"&gt;
        &lt;h3&gt;Personal Portfolio&lt;/h3&gt;
        &lt;p&gt;Built with pure HTML and CSS. My first website!&lt;/p&gt;
        &lt;a href="#"&gt;View Project &rarr;&lt;/a&gt;
      &lt;/div&gt;
      &lt;div class="project-card"&gt;
        &lt;h3&gt;Restaurant Menu Page&lt;/h3&gt;
        &lt;p&gt;A nice page for a local food business.&lt;/p&gt;
        &lt;a href="#"&gt;View Project &rarr;&lt;/a&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  &lt;/section&gt;

  &lt;section id="contact"&gt;
    &lt;h2&gt;Contact Me&lt;/h2&gt;
    &lt;form action="/contact" method="POST"&gt;
      &lt;label for="name"&gt;Name:&lt;/label&gt;
      &lt;input type="text" id="name" name="name" placeholder="Your name" required&gt;

      &lt;label for="email"&gt;Email:&lt;/label&gt;
      &lt;input type="email" id="email" name="email" placeholder="email@example.com" required&gt;

      &lt;label for="message"&gt;Message:&lt;/label&gt;
      &lt;textarea id="message" name="message" rows="5"
        placeholder="Write your message..."&gt;&lt;/textarea&gt;

      &lt;button type="submit"&gt;Send Message&lt;/button&gt;
    &lt;/form&gt;
  &lt;/section&gt;
&lt;/main&gt;

&lt;footer&gt;
  &lt;p&gt;&amp;copy; 2026 Emeka Obi &amp;middot; Built with HTML at ALZ CodeCamp 🏕&lt;/p&gt;
&lt;/footer&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>

<div class="note" style="text-align:center;padding:2rem">
  <div style="font-size:3rem;margin-bottom:1rem">🎉</div>
  <h3>You Did It!</h3>
  <p>You have completed the <strong>HTML Fundamentals</strong> course. You now understand the building blocks of every website on the internet.</p>
  <p style="margin-top:1rem"><strong>Next step:</strong> CSS Tutorial — make your pages beautiful!</p>
</div>
      `
    }
  ]
};

// Build lookup maps
htmlCourse.totalPages = htmlCourse.pages.length;
htmlCourse.pageMap = {};
htmlCourse.pages.forEach((p, i) => {
  p.index = i;
  p.prev = i > 0 ? htmlCourse.pages[i - 1] : null;
  p.next = i < htmlCourse.pages.length - 1 ? htmlCourse.pages[i + 1] : null;
  htmlCourse.pageMap[p.slug] = p;
});

module.exports = htmlCourse;
