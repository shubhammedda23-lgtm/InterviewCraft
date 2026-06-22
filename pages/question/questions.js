const QUESTION_BANK = {

  HR: {
    Easy: [
      {
        q: "Tell me about yourself.",
        answer: "Give a concise professional summary: your background, key skills, relevant experience, and why you're excited about this role. Keep it under 2 minutes.",
        keywords: ["background", "experience", "skills", "professional", "role"]
      },
      {
        q: "Why do you want to work here?",
        answer: "Research the company's values, products, and culture. Mention specific aspects that align with your career goals and how you can contribute.",
        keywords: ["company", "values", "goals", "contribute", "culture"]
      },
      {
        q: "What are your greatest strengths?",
        answer: "Choose 2–3 strengths relevant to the job, provide concrete examples of how they've helped you achieve results, and tie them to the role.",
        keywords: ["strength", "example", "results", "relevant", "role"]
      },
      {
        q: "What are your greatest weaknesses?",
        answer: "Choose a genuine weakness that is not a core job requirement, explain how you recognized it, and describe the steps you're taking to improve.",
        keywords: ["weakness", "improve", "steps", "honest", "growth"]
      },
      {
        q: "Where do you see yourself in five years?",
        answer: "Show ambition aligned with the company's trajectory. Mention growth within the organization, skill development, and leadership aspirations if relevant.",
        keywords: ["growth", "goals", "ambition", "company", "future"]
      },
      {
        q: "Why are you leaving your current job?",
        answer: "Be honest but positive. Focus on seeking new challenges, growth opportunities, or a better culture fit—never badmouth a previous employer.",
        keywords: ["growth", "opportunity", "positive", "challenge", "move"]
      },
      {
        q: "What motivates you?",
        answer: "Align motivation with the job's core activities—problem solving, helping others, learning, or achieving results. Back it up with a specific example.",
        keywords: ["motivation", "passion", "goals", "example", "drive"]
      },
      {
        q: "How do you handle stress and pressure?",
        answer: "Describe specific techniques such as prioritizing tasks, breaking work into milestones, mindfulness, or asking for help when needed.",
        keywords: ["stress", "prioritize", "techniques", "calm", "manage"]
      },
      {
        q: "Describe your ideal work environment.",
        answer: "Tailor your answer to what the company offers—mention collaboration, autonomy, learning culture, or dynamic pacing as appropriate.",
        keywords: ["environment", "collaborate", "culture", "team", "learn"]
      },
      {
        q: "What salary are you expecting?",
        answer: "Research market rates for the role and location. Give a range based on your skills and experience and express flexibility for the right opportunity.",
        keywords: ["salary", "range", "market", "research", "flexible"]
      },
      {
        q: "Do you prefer working alone or in a team?",
        answer: "Express comfort in both settings. Give an example of a successful solo project and a successful team collaboration to demonstrate versatility.",
        keywords: ["team", "solo", "collaborate", "versatile", "example"]
      },
      {
        q: "How would your previous colleagues describe you?",
        answer: "Choose positive, verifiable traits—reliable, communicative, supportive—and back each with a brief real example from past work.",
        keywords: ["colleagues", "reliable", "communicative", "describe", "example"]
      },
      {
        q: "What is your greatest professional achievement?",
        answer: "Use the STAR method (Situation, Task, Action, Result) to describe a measurable impact you made in a previous role.",
        keywords: ["achievement", "STAR", "result", "impact", "measurable"]
      },
      {
        q: "Are you willing to relocate or travel for this job?",
        answer: "Answer honestly. If open to it, express willingness and any conditions. If not, mention your flexibility in remote or local options.",
        keywords: ["relocate", "travel", "flexible", "willing", "remote"]
      },
      {
        q: "How do you prioritize your tasks?",
        answer: "Mention specific methods like the Eisenhower Matrix, time-blocking, to-do lists, or project management tools. Give an example of meeting a deadline.",
        keywords: ["prioritize", "method", "deadline", "organize", "tasks"]
      },
      {
        q: "What makes you the right candidate for this job?",
        answer: "Connect your unique combination of skills, experience, and cultural fit directly to the job description. Be specific and confident.",
        keywords: ["skills", "experience", "fit", "unique", "qualified"]
      },
    ],
    Medium: [
      {
        q: "Describe a time you handled a difficult coworker.",
        answer: "Use STAR method. Focus on empathy, communication, finding common ground, and maintaining professionalism throughout the situation.",
        keywords: ["difficult", "communication", "empathy", "resolve", "professional"]
      },
      {
        q: "Tell me about a time you failed and what you learned.",
        answer: "Choose a real failure, own it, describe what went wrong, what you learned, and how you applied that lesson afterward.",
        keywords: ["failure", "learn", "lesson", "own", "improve"]
      },
      {
        q: "Describe a situation where you had to meet a tight deadline.",
        answer: "Use STAR method—outline the scope, your plan, how you managed your time, any obstacles, and the successful outcome.",
        keywords: ["deadline", "plan", "time management", "outcome", "pressure"]
      },
      {
        q: "How do you deal with conflicting priorities from multiple managers?",
        answer: "Explain your approach: communicate openly with all stakeholders, clarify urgency and impact, and agree on a priority order collaboratively.",
        keywords: ["conflict", "prioritize", "communicate", "stakeholders", "collaborate"]
      },
      {
        q: "Give an example of when you took initiative.",
        answer: "Describe a situation where you identified an opportunity or problem proactively and acted without being asked, resulting in a positive outcome.",
        keywords: ["initiative", "proactive", "opportunity", "action", "outcome"]
      },
      {
        q: "How do you handle constructive criticism?",
        answer: "Express openness to feedback—explain that you listen fully, ask clarifying questions, reflect on it, and use it to improve your performance.",
        keywords: ["feedback", "listen", "reflect", "improve", "open"]
      },
      {
        q: "Tell me about a time you led a team.",
        answer: "Describe the team size, goal, your leadership style, how you delegated and motivated members, and the outcome achieved.",
        keywords: ["lead", "team", "delegate", "motivate", "outcome"]
      },
      {
        q: "How do you stay updated with industry trends?",
        answer: "Mention specific sources: industry blogs, newsletters, LinkedIn, conferences, online courses, or professional communities.",
        keywords: ["trends", "blogs", "courses", "LinkedIn", "community"]
      },
      {
        q: "Describe a time you made a decision with incomplete information.",
        answer: "Explain how you gathered available data, weighed risks, consulted stakeholders if time allowed, and made an informed judgment call.",
        keywords: ["decision", "data", "risk", "judgment", "incomplete"]
      },
      {
        q: "What strategies do you use for building relationships at work?",
        answer: "Mention active listening, empathy, regular check-ins, offering help proactively, and celebrating team successes.",
        keywords: ["relationship", "listen", "empathy", "collaboration", "trust"]
      },
      {
        q: "How do you ensure quality in your work?",
        answer: "Describe practices like peer reviews, checklists, testing, seeking feedback, and iterating based on results.",
        keywords: ["quality", "review", "checklist", "testing", "feedback"]
      },
      {
        q: "Tell me about a time you went above and beyond for a customer or client.",
        answer: "Use STAR method—describe the client need, the extra effort you put in, and the tangible positive result or relationship outcome.",
        keywords: ["customer", "extra effort", "client", "result", "satisfaction"]
      },
      {
        q: "Describe your approach to setting and achieving goals.",
        answer: "Mention SMART goals framework, breaking goals into milestones, tracking progress, and adjusting plans as needed.",
        keywords: ["SMART", "goals", "milestones", "track", "adjust"]
      },
      {
        q: "How do you handle working with people from different backgrounds?",
        answer: "Emphasize respect, curiosity, active listening, valuing diverse perspectives, and focusing on shared objectives.",
        keywords: ["diversity", "respect", "listen", "perspectives", "inclusive"]
      },
      {
        q: "Tell me about a project you're proud of and your role in it.",
        answer: "Use STAR method—describe scope, your specific contributions, challenges overcome, and the measurable impact.",
        keywords: ["project", "contribution", "proud", "impact", "role"]
      },
      {
        q: "How do you manage your time when working on multiple projects?",
        answer: "Mention tools like Trello, Asana, or calendars; describe techniques like time-blocking, daily standup habits, and weekly reviews.",
        keywords: ["time management", "tools", "multiple", "organize", "schedule"]
      },
    ],
    Hard: [
      {
        q: "Describe a time you disagreed with your manager's decision and how you handled it.",
        answer: "Express the disagreement respectfully in private, back your position with data, listen to their reasoning, and ultimately support the decision professionally.",
        keywords: ["disagree", "respect", "data", "professional", "support"]
      },
      {
        q: "Tell me about a time you had to influence without authority.",
        answer: "Describe how you built relationships, appealed to shared goals, used data and storytelling, and rallied stakeholders without a direct reporting line.",
        keywords: ["influence", "stakeholders", "data", "relationships", "goals"]
      },
      {
        q: "How have you handled a situation where a project was failing?",
        answer: "Describe how you identified the root cause, escalated appropriately, brought the team together to course-correct, and communicated transparently.",
        keywords: ["failing", "root cause", "escalate", "course-correct", "transparent"]
      },
      {
        q: "Tell me about the most complex problem you've solved professionally.",
        answer: "Use STAR method—detail the complexity, your analytical approach, collaboration with others, innovative solutions, and final measurable results.",
        keywords: ["complex", "analytical", "innovative", "collaborate", "results"]
      },
      {
        q: "How would you handle discovering that a colleague is acting unethically?",
        answer: "Address it directly with the colleague first if safe to do so, then escalate to management or HR using documented evidence. Prioritize integrity and process.",
        keywords: ["unethical", "integrity", "escalate", "document", "HR"]
      },
      {
        q: "Describe how you've driven significant change in an organization.",
        answer: "Explain how you identified the need for change, built a coalition of support, communicated the vision, managed resistance, and measured outcomes.",
        keywords: ["change", "vision", "coalition", "resistance", "outcomes"]
      },
      {
        q: "How do you balance long-term strategic thinking with short-term execution?",
        answer: "Describe a system for keeping daily work aligned to long-term goals—quarterly OKRs, regular strategy reviews, and agile sprint planning.",
        keywords: ["strategic", "long-term", "OKR", "sprint", "align"]
      },
      {
        q: "Tell me about a time you had to make an unpopular decision.",
        answer: "Explain the context, why you made the decision, how you communicated it with empathy and transparency, and how you managed the fallout.",
        keywords: ["unpopular", "transparent", "empathy", "communicate", "decision"]
      },
      {
        q: "How do you evaluate and manage risk in your work?",
        answer: "Describe risk identification frameworks, impact/likelihood matrices, mitigation strategies, contingency planning, and stakeholder communication.",
        keywords: ["risk", "mitigation", "framework", "contingency", "stakeholders"]
      },
      {
        q: "Describe a situation where you had to rapidly learn a new skill to complete a task.",
        answer: "Explain the urgency, how you structured your learning (courses, mentors, documentation), applied it immediately, and validated the outcome.",
        keywords: ["learn", "rapid", "skill", "mentor", "apply"]
      },
      {
        q: "How do you mentor and develop junior team members?",
        answer: "Describe your approach: pairing, regular 1-on-1s, setting stretch goals, giving constructive feedback, and celebrating their growth.",
        keywords: ["mentor", "junior", "feedback", "growth", "1-on-1"]
      },
      {
        q: "Tell me about a time you had to rebuild trust after a mistake.",
        answer: "Own the mistake fully, communicate proactively, demonstrate corrective action with consistency over time, and follow through on every commitment.",
        keywords: ["trust", "mistake", "own", "corrective", "consistent"]
      },
      {
        q: "How do you handle situations where resources are insufficient for the goals set?",
        answer: "Prioritize ruthlessly, negotiate for resources with data, propose phased delivery, and communicate trade-offs clearly to stakeholders.",
        keywords: ["resources", "prioritize", "negotiate", "trade-offs", "phased"]
      },
      {
        q: "Describe your approach to managing high-stakes presentations or meetings.",
        answer: "Prepare thoroughly, know the audience's concerns, structure for clarity, rehearse with feedback, anticipate questions, and follow up in writing.",
        keywords: ["presentation", "prepare", "audience", "structure", "follow-up"]
      },
      {
        q: "How do you handle burnout—in yourself or on your team?",
        answer: "Recognize early signs, encourage open conversation, redistribute workload, advocate for sustainable pace, and model healthy boundaries yourself.",
        keywords: ["burnout", "recognize", "workload", "sustainable", "boundaries"]
      },
      {
        q: "What is your philosophy on giving and receiving feedback?",
        answer: "Believe in timely, specific, behavior-focused feedback. Receive it with curiosity. Use frameworks like SBI (Situation-Behavior-Impact) for giving it.",
        keywords: ["feedback", "SBI", "specific", "timely", "behavior"]
      },
    ]
  },

  HTML: {
    Easy: [
      {
        q: "What does HTML stand for?",
        answer: "HTML stands for HyperText Markup Language. It is the standard language used to create and structure content on the web.",
        keywords: ["HyperText", "Markup", "Language", "structure", "web"]
      },
      {
        q: "What is the purpose of the `<!DOCTYPE html>` declaration?",
        answer: "It tells the browser which version of HTML the page is written in. `<!DOCTYPE html>` specifies HTML5, enabling standards mode rendering.",
        keywords: ["doctype", "HTML5", "browser", "standards", "rendering"]
      },
      {
        q: "What is the difference between block-level and inline elements?",
        answer: "Block-level elements (e.g., `<div>`, `<p>`) start on a new line and take up the full width. Inline elements (e.g., `<span>`, `<a>`) flow within text content.",
        keywords: ["block", "inline", "div", "span", "width"]
      },
      {
        q: "What is the `<head>` element used for?",
        answer: "The `<head>` element contains metadata about the document—title, character set, linked stylesheets, scripts, and SEO meta tags. It is not rendered on the page.",
        keywords: ["head", "metadata", "title", "stylesheet", "meta"]
      },
      {
        q: "What are semantic HTML elements? Give examples.",
        answer: "Semantic elements clearly describe their meaning to both the browser and the developer. Examples: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`.",
        keywords: ["semantic", "header", "nav", "article", "section"]
      },
      {
        q: "What is the difference between `<div>` and `<span>`?",
        answer: "`<div>` is a block-level container used for grouping large sections. `<span>` is an inline container used for styling small portions of text or content.",
        keywords: ["div", "span", "block", "inline", "container"]
      },
      {
        q: "How do you create a hyperlink in HTML?",
        answer: "Using the `<a>` (anchor) tag with the `href` attribute: `<a href='https://example.com'>Link Text</a>`. Use `target='_blank'` to open in a new tab.",
        keywords: ["anchor", "href", "link", "target", "blank"]
      },
      {
        q: "What is the purpose of the `alt` attribute on images?",
        answer: "The `alt` attribute provides alternative text for an image if it cannot be displayed. It is also critical for accessibility (screen readers) and SEO.",
        keywords: ["alt", "accessibility", "screen reader", "SEO", "image"]
      },
      {
        q: "What are HTML attributes?",
        answer: "Attributes provide additional information about HTML elements. They appear inside the opening tag as name-value pairs, e.g., `class='btn'` or `id='header'`.",
        keywords: ["attributes", "name-value", "tag", "class", "id"]
      },
      {
        q: "Explain the difference between `<strong>` and `<b>`, and `<em>` and `<i>`.",
        answer: "`<strong>` indicates strong importance (semantic); `<b>` is purely bold styling. `<em>` indicates stressed emphasis (semantic); `<i>` is italic styling only.",
        keywords: ["strong", "bold", "em", "italic", "semantic"]
      },
      {
        q: "What is an HTML form and what are its key attributes?",
        answer: "A `<form>` element collects user input. Key attributes: `action` (URL to submit to), `method` (GET or POST), `enctype` (encoding type for file uploads).",
        keywords: ["form", "action", "method", "POST", "input"]
      },
      {
        q: "What is the difference between `id` and `class` attributes?",
        answer: "`id` must be unique per page and identifies a single element. `class` can be shared by multiple elements and is used for styling groups of elements.",
        keywords: ["id", "class", "unique", "shared", "selector"]
      },
      {
        q: "What are void/self-closing elements in HTML?",
        answer: "Void elements cannot have children and don't need a closing tag. Examples: `<br>`, `<hr>`, `<img>`, `<input>`, `<link>`, `<meta>`.",
        keywords: ["void", "self-closing", "br", "img", "input"]
      },
      {
        q: "What is the purpose of the `<meta charset='UTF-8'>` tag?",
        answer: "It specifies the character encoding for the HTML document. UTF-8 covers nearly all characters from all languages, preventing encoding issues.",
        keywords: ["charset", "UTF-8", "encoding", "characters", "meta"]
      },
      {
        q: "What is the difference between `<ol>` and `<ul>`?",
        answer: "`<ol>` is an ordered list (numbered); `<ul>` is an unordered list (bulleted). Both use `<li>` for list items.",
        keywords: ["ol", "ul", "ordered", "unordered", "list"]
      },
      {
        q: "What is the HTML5 `data-*` attribute used for?",
        answer: "`data-*` attributes store custom data on HTML elements that can be accessed via JavaScript using `element.dataset`. They keep the DOM clean and semantic.",
        keywords: ["data-", "dataset", "custom", "JavaScript", "attribute"]
      },
    ],
    Medium: [
      {
        q: "What is the difference between `<section>`, `<article>`, and `<div>`?",
        answer: "`<section>` groups thematically related content with a heading. `<article>` is self-contained content that could stand alone (blog post). `<div>` is a non-semantic generic container.",
        keywords: ["section", "article", "div", "semantic", "content"]
      },
      {
        q: "Explain the HTML5 Canvas element.",
        answer: "`<canvas>` provides a pixel-based drawing surface controlled entirely by JavaScript using the Canvas 2D API. Used for games, charts, and visualizations.",
        keywords: ["canvas", "drawing", "JavaScript", "2D", "pixel"]
      },
      {
        q: "What are ARIA roles and why are they important?",
        answer: "ARIA (Accessible Rich Internet Applications) roles add semantic meaning to elements for screen readers. They're critical when HTML semantics alone aren't sufficient for accessibility.",
        keywords: ["ARIA", "accessibility", "screen reader", "role", "semantic"]
      },
      {
        q: "How does the HTML5 `<video>` element work?",
        answer: "The `<video>` element embeds video with attributes like `src`, `controls`, `autoplay`, `loop`, and `muted`. Multiple `<source>` tags provide fallback formats.",
        keywords: ["video", "controls", "src", "source", "format"]
      },
      {
        q: "What is the difference between `GET` and `POST` form methods?",
        answer: "GET appends data to the URL (visible, bookmarkable, limited size, cacheable). POST sends data in the request body (hidden, larger payloads, not cached). Use POST for sensitive data.",
        keywords: ["GET", "POST", "URL", "body", "sensitive"]
      },
      {
        q: "Explain the `<picture>` element and when to use it.",
        answer: "`<picture>` allows specifying multiple image sources for responsive images. The browser picks the best source based on media queries or format support.",
        keywords: ["picture", "responsive", "source", "media query", "format"]
      },
      {
        q: "What is the difference between `<script>` placement in `<head>` vs end of `<body>`?",
        answer: "Scripts in `<head>` block HTML parsing. In `<body>` end they run after DOM is ready. Use `defer` (in `<head>`) to parse HTML first and execute after, which is the modern best practice.",
        keywords: ["script", "defer", "parsing", "head", "body"]
      },
      {
        q: "What is HTML templating and what is the `<template>` element?",
        answer: "The `<template>` element holds HTML that is not rendered on load. JavaScript clones and inserts it dynamically, enabling client-side templating without frameworks.",
        keywords: ["template", "clone", "dynamic", "render", "JavaScript"]
      },
      {
        q: "Explain the `srcset` attribute on `<img>` elements.",
        answer: "`srcset` provides multiple image sources at different resolutions. The browser picks the best one based on screen density and viewport size, optimizing bandwidth.",
        keywords: ["srcset", "responsive", "resolution", "density", "bandwidth"]
      },
      {
        q: "What are custom elements (Web Components) in HTML?",
        answer: "Web Components allow creating reusable custom HTML elements using the Custom Elements API, Shadow DOM, and HTML templates—encapsulating structure, style, and behavior.",
        keywords: ["custom elements", "web components", "Shadow DOM", "reusable", "encapsulate"]
      },
      {
        q: "How does the `contenteditable` attribute work?",
        answer: "`contenteditable='true'` makes any element's content editable directly in the browser. Used for rich text editors and inline editing features.",
        keywords: ["contenteditable", "editable", "rich text", "browser", "inline"]
      },
      {
        q: "What is the difference between `<link>` and `<a>` tags?",
        answer: "`<link>` in `<head>` defines relationships between the document and external resources (CSS, icons). `<a>` creates clickable hyperlinks for navigation.",
        keywords: ["link", "anchor", "stylesheet", "hyperlink", "head"]
      },
      {
        q: "Explain HTML tables and their accessibility considerations.",
        answer: "Use `<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`. For accessibility add `scope`, `caption`, and `summary` attributes; use CSS for visual layout instead.",
        keywords: ["table", "thead", "th", "scope", "accessibility"]
      },
      {
        q: "What is the purpose of the `<base>` element?",
        answer: "`<base>` sets the base URL for all relative URLs in the document, and optionally the default `target` for all links. Only one `<base>` element is allowed per page.",
        keywords: ["base", "URL", "relative", "target", "href"]
      },
      {
        q: "What are the new input types in HTML5?",
        answer: "HTML5 added: `email`, `url`, `tel`, `number`, `range`, `date`, `time`, `datetime-local`, `month`, `week`, `color`, `search`. They provide native validation and mobile keyboard optimization.",
        keywords: ["input", "email", "date", "number", "HTML5"]
      },
      {
        q: "What is lazy loading and how is it implemented in HTML?",
        answer: "Lazy loading defers loading of off-screen resources. Add `loading='lazy'` to `<img>` or `<iframe>` elements. The browser loads them only when near the viewport.",
        keywords: ["lazy loading", "loading", "img", "iframe", "viewport"]
      },
    ],
    Hard: [
      {
        q: "Explain the critical rendering path in the browser.",
        answer: "Browser: 1) Downloads HTML → builds DOM. 2) Downloads CSS → builds CSSOM. 3) Combines into Render Tree. 4) Layout (computes positions). 5) Paint (draws pixels). Blocking JS/CSS delays this.",
        keywords: ["DOM", "CSSOM", "render tree", "layout", "paint"]
      },
      {
        q: "What is the Shadow DOM and how does it provide encapsulation?",
        answer: "Shadow DOM attaches a separate, encapsulated DOM tree to an element. Styles inside don't leak out; external styles don't leak in. Fundamental to Web Components.",
        keywords: ["Shadow DOM", "encapsulation", "styles", "web components", "isolated"]
      },
      {
        q: "How do you optimize HTML for Core Web Vitals (LCP, FID, CLS)?",
        answer: "LCP: preload key images, optimize server response. FID/INP: minimize main thread blocking, defer JS. CLS: set explicit width/height on images, avoid dynamic content injection above fold.",
        keywords: ["LCP", "CLS", "INP", "preload", "defer"]
      },
      {
        q: "Explain how browser caching works with HTML resource loading.",
        answer: "Browsers cache resources based on HTTP headers (Cache-Control, ETag, Last-Modified). HTML should be no-cache; static assets use long max-age with content-hash filenames.",
        keywords: ["cache", "Cache-Control", "ETag", "headers", "content-hash"]
      },
      {
        q: "What is the Intersection Observer API and how is it used with HTML?",
        answer: "Intersection Observer watches when elements enter/leave the viewport without scroll events. Used for lazy loading, infinite scroll, and animation triggers—much more performant than scroll listeners.",
        keywords: ["Intersection Observer", "viewport", "lazy loading", "scroll", "performance"]
      },
      {
        q: "How does HTML handle cross-origin resource sharing (CORS)?",
        answer: "CORS is controlled by server headers (Access-Control-Allow-Origin). HTML triggers CORS for fetch/XHR, fonts, scripts with `crossorigin` attribute. Preflight OPTIONS requests check complex requests.",
        keywords: ["CORS", "cross-origin", "headers", "crossorigin", "preflight"]
      },
      {
        q: "What is the difference between server-side rendering (SSR) and static site generation (SSG)?",
        answer: "SSR generates HTML on each request (fresh data, slower TTFB). SSG generates HTML at build time (fast, CDN-friendly, stale data). ISR combines both—regenerate pages on demand.",
        keywords: ["SSR", "SSG", "ISR", "TTFB", "CDN"]
      },
      {
        q: "Explain the `<meta>` viewport tag and its role in responsive design.",
        answer: "`<meta name='viewport' content='width=device-width, initial-scale=1'>` tells mobile browsers not to scale down the page. Essential for responsive CSS media queries to work correctly.",
        keywords: ["viewport", "mobile", "responsive", "meta", "initial-scale"]
      },
      {
        q: "What is Content Security Policy (CSP) and how is it set via HTML?",
        answer: "CSP prevents XSS by specifying which sources the browser may load content from. Set via `<meta http-equiv='Content-Security-Policy'>` or (preferred) the HTTP `Content-Security-Policy` header.",
        keywords: ["CSP", "XSS", "security", "policy", "header"]
      },
      {
        q: "How do browser rendering engines handle HTML parsing errors?",
        answer: "HTML5 specifies a deterministic error-handling algorithm. Browsers use error recovery rules (not strict parsing) so malformed HTML is corrected predictably—unlike XML's fail-fast approach.",
        keywords: ["parsing", "error recovery", "HTML5", "deterministic", "malformed"]
      },
      {
        q: "Explain the `defer` vs `async` attributes on `<script>` tags in detail.",
        answer: "`async`: downloads in parallel, executes immediately when ready (blocks parsing, order not guaranteed). `defer`: downloads in parallel, executes after HTML parsed, in document order. `defer` is preferred for most scripts.",
        keywords: ["defer", "async", "script", "parsing", "order"]
      },
      {
        q: "What are MutationObservers and how are they useful?",
        answer: "MutationObserver watches for DOM changes (attribute changes, child additions/removals, text changes) asynchronously. Replaces deprecated `DOMSubtreeModified` events. Used in virtual DOM implementations and dynamic UIs.",
        keywords: ["MutationObserver", "DOM", "changes", "asynchronous", "watch"]
      },
      {
        q: "Explain the HTML5 History API and its relationship to single-page applications.",
        answer: "`history.pushState()` and `history.replaceState()` update the URL without page reload. `popstate` event fires on back/forward. SPAs use this to implement client-side routing.",
        keywords: ["History API", "pushState", "popstate", "SPA", "routing"]
      },
      {
        q: "What is the `<dialog>` element and how does it improve accessibility?",
        answer: "`<dialog>` provides a native modal/dialog with built-in accessibility (focus trapping, `role='dialog'`, Escape key closing). Use `.showModal()` for modal behavior. Reduces ARIA implementation burden.",
        keywords: ["dialog", "modal", "focus trap", "showModal", "accessibility"]
      },
      {
        q: "How does the Fetch Metadata Request Headers specification improve security?",
        answer: "Fetch Metadata headers (`Sec-Fetch-Site`, `Sec-Fetch-Mode`, etc.) let servers verify the context of a request to prevent CSRF, XSSI, and information leakage attacks.",
        keywords: ["Fetch Metadata", "Sec-Fetch", "CSRF", "XSSI", "security"]
      },
      {
        q: "Describe the accessibility tree and how it relates to the DOM.",
        answer: "The accessibility tree is a parallel structure derived from the DOM that assistive technologies use. Each node has role, name, state, and value. Semantic HTML naturally populates it; ARIA supplements it.",
        keywords: ["accessibility tree", "DOM", "ARIA", "role", "assistive"]
      },
    ]
  },

  CSS: {
    Easy: [
      {
        q: "What does CSS stand for and what is its purpose?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style and lay out HTML documents—controlling colors, fonts, spacing, positioning, and responsiveness.",
        keywords: ["Cascading", "Style Sheets", "layout", "color", "font"]
      },
      {
        q: "What is the difference between a class and an ID selector in CSS?",
        answer: "ID selector (`#id`) has higher specificity and should be unique per page. Class selector (`.class`) can be used on multiple elements and is preferred for reusable styles.",
        keywords: ["class", "ID", "specificity", "unique", "selector"]
      },
      {
        q: "Explain the CSS box model.",
        answer: "Every element is a box with: content, padding (inside border), border, and margin (outside border). `box-sizing: border-box` makes width include padding and border.",
        keywords: ["box model", "content", "padding", "border", "margin"]
      },
      {
        q: "What are CSS pseudo-classes? Give three examples.",
        answer: "Pseudo-classes select elements based on state or position. Examples: `:hover` (mouse over), `:focus` (keyboard focus), `:nth-child(n)` (positional), `:disabled`, `:checked`.",
        keywords: ["pseudo-class", "hover", "focus", "nth-child", "state"]
      },
      {
        q: "What is the difference between `display: none` and `visibility: hidden`?",
        answer: "`display: none` removes the element from the layout completely. `visibility: hidden` hides it visually but it still occupies space in the layout.",
        keywords: ["display", "visibility", "layout", "hidden", "space"]
      },
      {
        q: "What is the CSS `position` property? Explain its values.",
        answer: "`static` (default), `relative` (offset from normal position), `absolute` (positioned relative to nearest positioned ancestor), `fixed` (relative to viewport), `sticky` (relative until scroll threshold).",
        keywords: ["position", "relative", "absolute", "fixed", "sticky"]
      },
      {
        q: "What is the difference between `margin` and `padding`?",
        answer: "Margin is the space outside the border between elements. Padding is the space inside the border between the content and the border. Background color applies to padding but not margin.",
        keywords: ["margin", "padding", "border", "space", "background"]
      },
      {
        q: "How do you center an element horizontally in CSS?",
        answer: "Block elements: `margin: 0 auto` (must have a width). Inline/inline-block: `text-align: center` on parent. Flexbox: `display: flex; justify-content: center`. Grid: `place-items: center`.",
        keywords: ["center", "margin auto", "flexbox", "justify-content", "grid"]
      },
      {
        q: "What are CSS pseudo-elements? Give two examples.",
        answer: "Pseudo-elements style specific parts of an element. Examples: `::before` (insert content before element), `::after` (after element), `::first-line`, `::placeholder`, `::selection`.",
        keywords: ["pseudo-element", "before", "after", "content", "::"]
      },
      {
        q: "What is specificity in CSS?",
        answer: "Specificity determines which rule applies when multiple rules target the same element. Order (lowest to highest): type → class/pseudo-class/attribute → ID → inline styles → !important.",
        keywords: ["specificity", "inline", "class", "ID", "!important"]
      },
      {
        q: "What is the `z-index` property and when does it work?",
        answer: "`z-index` controls stacking order of overlapping elements. It only works on positioned elements (`position` is not `static`). Higher values appear on top.",
        keywords: ["z-index", "stacking", "positioned", "overlap", "order"]
      },
      {
        q: "What are CSS custom properties (variables)?",
        answer: "Custom properties are defined with `--name: value` and used with `var(--name)`. They cascade, can be overridden in child elements, and enable powerful theming.",
        keywords: ["custom properties", "variables", "--", "var()", "theming"]
      },
      {
        q: "What is the difference between `em` and `rem` units?",
        answer: "`em` is relative to the font-size of the parent element (can compound). `rem` is relative to the root element's font-size (`<html>`), making it more predictable for scaling.",
        keywords: ["em", "rem", "relative", "root", "font-size"]
      },
      {
        q: "What are CSS transitions?",
        answer: "Transitions animate property changes smoothly over a duration. Syntax: `transition: property duration timing-function delay`. Example: `transition: background 0.3s ease`.",
        keywords: ["transition", "animate", "duration", "timing", "ease"]
      },
      {
        q: "What is the difference between `inline`, `block`, and `inline-block`?",
        answer: "`inline`: flows in text, no width/height settable. `block`: full-width, starts new line. `inline-block`: flows in text but respects width/height and vertical margin.",
        keywords: ["inline", "block", "inline-block", "display", "width"]
      },
      {
        q: "What is a CSS media query?",
        answer: "Media queries apply styles conditionally based on device characteristics like screen width, height, or orientation. Syntax: `@media (max-width: 768px) { ... }`",
        keywords: ["media query", "responsive", "breakpoint", "width", "@media"]
      },
    ],
    Medium: [
      {
        q: "Explain CSS Flexbox and its key properties.",
        answer: "Flexbox is a 1D layout system. Container: `display: flex`, `flex-direction`, `justify-content`, `align-items`, `flex-wrap`. Items: `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`, `order`.",
        keywords: ["flexbox", "justify-content", "align-items", "flex-direction", "flex-grow"]
      },
      {
        q: "Explain CSS Grid and how it differs from Flexbox.",
        answer: "Grid is a 2D layout system (rows AND columns simultaneously). Use `display: grid`, `grid-template-columns`, `grid-template-rows`, `gap`, `grid-area`. Flexbox is 1D (row OR column).",
        keywords: ["grid", "flexbox", "2D", "grid-template-columns", "rows"]
      },
      {
        q: "What is the CSS `calc()` function?",
        answer: "`calc()` performs math with mixed units: `width: calc(100% - 80px)`. Supports `+`, `-`, `*`, `/`. Extremely useful for responsive layouts combining percentages and fixed values.",
        keywords: ["calc()", "math", "mixed units", "responsive", "percentage"]
      },
      {
        q: "What are CSS keyframe animations?",
        answer: "Defined with `@keyframes name { from/to or percentages }` and applied with `animation: name duration timing fill-mode iteration`. More powerful than transitions (multiple steps, looping).",
        keywords: ["keyframes", "@keyframes", "animation", "fill-mode", "iteration"]
      },
      {
        q: "What is the difference between `absolute` and `fixed` positioning?",
        answer: "`absolute` is positioned relative to the nearest positioned ancestor and scrolls with the page. `fixed` is always relative to the viewport and stays in place during scrolling.",
        keywords: ["absolute", "fixed", "positioned ancestor", "viewport", "scroll"]
      },
      {
        q: "Explain the CSS `transform` property and common functions.",
        answer: "`transform` modifies an element visually without affecting layout. Common functions: `translate(x,y)`, `rotate(deg)`, `scale(n)`, `skew()`, `matrix()`. Triggers GPU compositing for performance.",
        keywords: ["transform", "translate", "rotate", "scale", "GPU"]
      },
      {
        q: "What are CSS combinators?",
        answer: "Descendant (space): `.a .b`. Child (`>`): `.a > .b`. Adjacent sibling (`+`): `.a + .b`. General sibling (`~`): `.a ~ .b`. Each selects different relational positions in the DOM.",
        keywords: ["combinator", "descendant", "child", "sibling", "selector"]
      },
      {
        q: "What is the BEM naming methodology?",
        answer: "BEM (Block-Element-Modifier): `.block`, `.block__element`, `.block--modifier`. It provides a predictable, scalable class naming convention that avoids specificity conflicts.",
        keywords: ["BEM", "block", "element", "modifier", "naming"]
      },
      {
        q: "What is the CSS `clamp()` function?",
        answer: "`clamp(min, preferred, max)` constrains a value between a minimum and maximum. Example: `font-size: clamp(1rem, 2.5vw, 2rem)` creates fluid typography without media queries.",
        keywords: ["clamp()", "min", "max", "fluid", "typography"]
      },
      {
        q: "What is CSS specificity calculation?",
        answer: "Specificity score: (a, b, c) where a=inline styles, b=IDs, c=classes+pseudo-classes+attributes, types counted separately. `#nav .item:hover` = (0,1,1+1) = (0,1,2).",
        keywords: ["specificity", "calculation", "inline", "ID", "class"]
      },
      {
        q: "Explain the `will-change` CSS property.",
        answer: "`will-change` hints to the browser that an element will be animated, allowing it to optimize in advance (promoting to a compositor layer). Use sparingly as it consumes GPU memory.",
        keywords: ["will-change", "optimize", "compositor", "GPU", "animate"]
      },
      {
        q: "What is a CSS stacking context?",
        answer: "A stacking context is a 3D rendering layer. Created by: `position` (not static) + `z-index`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`. Child z-indexes are relative to their stacking context.",
        keywords: ["stacking context", "z-index", "opacity", "transform", "isolation"]
      },
      {
        q: "What is the CSS `grid-template-areas` property?",
        answer: "It defines named grid areas in a visual ASCII-art layout. Assign elements with `grid-area: name`. Great for semantic, readable 2D layouts.",
        keywords: ["grid-template-areas", "grid-area", "layout", "named", "visual"]
      },
      {
        q: "What are logical properties in CSS?",
        answer: "Logical properties use writing-mode-relative terms instead of physical directions: `margin-inline-start` instead of `margin-left`, `block-size` instead of `height`. Essential for RTL/vertical text support.",
        keywords: ["logical properties", "writing-mode", "RTL", "inline", "block"]
      },
      {
        q: "What is the `aspect-ratio` CSS property?",
        answer: "`aspect-ratio: width / height` maintains an element's proportional dimensions. Example: `aspect-ratio: 16/9` on a video container keeps it widescreen regardless of its width.",
        keywords: ["aspect-ratio", "proportional", "width", "height", "responsive"]
      },
      {
        q: "Explain CSS `contain` property and its performance benefits.",
        answer: "`contain` limits the scope of browser layout/paint/style calculations. `contain: layout paint` prevents an element's internals from affecting the rest of the page layout, improving rendering performance.",
        keywords: ["contain", "layout", "paint", "performance", "rendering"]
      },
    ],
    Hard: [
      {
        q: "What is the CSS painting order (stacking order) algorithm?",
        answer: "Painting order per stacking context: 1) background+border, 2) negative z-index, 3) block flow, 4) floats, 5) inline flow, 6) z-index:0/auto positioned, 7) positive z-index. Understanding this prevents unexpected rendering.",
        keywords: ["painting order", "stacking", "z-index", "floats", "positioned"]
      },
      {
        q: "Explain how CSS `contain-intrinsic-size` works with `content-visibility`.",
        answer: "`content-visibility: auto` skips rendering off-screen content. `contain-intrinsic-size` gives the browser an estimated size so scroll height is correct before rendering. Together, they dramatically improve paint performance.",
        keywords: ["content-visibility", "contain-intrinsic-size", "render", "scroll", "performance"]
      },
      {
        q: "What are Houdini CSS APIs and what problems do they solve?",
        answer: "Houdini exposes CSS engine internals to JavaScript—Paint API, Layout API, Animation Worklet, Properties & Values API. Allows creating custom CSS properties with types, custom renderers, and high-performance animations.",
        keywords: ["Houdini", "Paint API", "Layout API", "Worklet", "custom"]
      },
      {
        q: "How does CSS cascade layering (`@layer`) work?",
        answer: "`@layer` defines explicit cascade layers with a priority order. Lower layers are overridden by higher ones regardless of specificity. Unlayered styles beat all layers. Solves the cascade conflict in large codebases.",
        keywords: ["@layer", "cascade", "specificity", "priority", "override"]
      },
      {
        q: "What is the CSS `@container` query and how does it differ from media queries?",
        answer: "`@container` queries style elements based on their parent container's size, not the viewport. Enables true component-level responsiveness. Requires `container-type: inline-size` on the parent.",
        keywords: ["container query", "@container", "parent", "viewport", "component"]
      },
      {
        q: "Explain GPU-accelerated compositing in CSS animations.",
        answer: "Animating `transform` and `opacity` skips layout and paint, running only the compositing step on the GPU. Animating other properties (e.g., `width`) triggers layout, causing reflow and jank. Stick to transform+opacity for 60fps animations.",
        keywords: ["GPU", "compositing", "transform", "opacity", "reflow"]
      },
      {
        q: "What is the Typed Object Model (CSS Typed OM)?",
        answer: "CSS Typed OM replaces string-based CSSOM with typed JavaScript objects (`CSSUnitValue`, `CSSKeywordValue`). Avoids string parsing, reduces errors, and improves animation performance via the Houdini Worklet APIs.",
        keywords: ["Typed OM", "CSSUnitValue", "Houdini", "typed", "CSSOM"]
      },
      {
        q: "How does CSS scope work with Shadow DOM vs `@scope`?",
        answer: "Shadow DOM provides hard encapsulation—styles don't pierce shadow boundaries. `@scope` (newer) provides soft scoping within regular DOM, limiting rule application to a subtree without Shadow DOM overhead.",
        keywords: ["@scope", "Shadow DOM", "encapsulation", "scoping", "subtree"]
      },
      {
        q: "What are CSS Subgrid and how does it solve alignment challenges?",
        answer: "Subgrid (`grid-template-columns: subgrid`) allows a grid item to use its parent's grid tracks for its own children. Solves the longstanding problem of aligning content across nested grid components.",
        keywords: ["subgrid", "grid", "align", "nested", "tracks"]
      },
      {
        q: "Explain critical CSS and how to identify and extract it.",
        answer: "Critical CSS is the minimum styles to render above-the-fold content. Extract using tools like Critical, Penthouse, or Puppeteer-based scripts. Inline in `<head>` to eliminate render-blocking, then load full CSS async.",
        keywords: ["critical CSS", "above-the-fold", "inline", "render-blocking", "async"]
      },
      {
        q: "What is the CSS Painting API (Houdini Paint Worklet)?",
        answer: "Paint Worklet lets you write custom CSS painting functions in JavaScript that are called like `background: paint(myPainter)`. Runs off main thread for performance. Enables custom backgrounds, borders, gradients.",
        keywords: ["Paint Worklet", "Houdini", "painting", "background", "off-thread"]
      },
      {
        q: "How does `overflow: clip` differ from `overflow: hidden`?",
        answer: "`overflow: hidden` creates a new BFC and scroll container. `overflow: clip` clips content without creating a scroll container or BFC, preventing the stacking context side effects of `hidden`.",
        keywords: ["overflow", "clip", "hidden", "BFC", "scroll container"]
      },
      {
        q: "Explain the CSS `isolation` property and when to use it.",
        answer: "`isolation: isolate` creates a new stacking context on an element without requiring `position` or `z-index`. Useful for preventing `mix-blend-mode` from affecting elements outside a component.",
        keywords: ["isolation", "stacking context", "mix-blend-mode", "isolate", "blend"]
      },
      {
        q: "What are relative color syntax and the `color()` function in modern CSS?",
        answer: "Relative color syntax: `hsl(from var(--base) h s calc(l - 20%))` derives colors from a base. `color()` accesses wide-gamut color spaces (display-p3, rec2020). Enables advanced color theming natively.",
        keywords: ["relative color", "color()", "display-p3", "wide-gamut", "theming"]
      },
      {
        q: "Explain CSS scroll-driven animations.",
        answer: "Scroll-driven animations use `animation-timeline: scroll()` or `view()` to link animation progress to scroll position or element visibility in the viewport—without any JavaScript. Introduced in Chrome 115+.",
        keywords: ["scroll-driven", "animation-timeline", "scroll()", "view()", "JavaScript-free"]
      },
      {
        q: "What is the CSS `@property` rule and how does it enable animation of custom properties?",
        answer: "`@property` (Houdini Properties API) registers a custom property with a type, initial value, and inheritance. Typed custom properties can be interpolated in transitions/animations, enabling gradient animations and more.",
        keywords: ["@property", "custom property", "typed", "interpolate", "animate"]
      },
    ]
  },

  JavaScript: {
    Easy: [
      {
        q: "What is JavaScript and what is it used for?",
        answer: "JavaScript is a high-level, interpreted, multi-paradigm programming language. It adds interactivity and dynamic behavior to web pages and runs in browsers and on servers (Node.js).",
        keywords: ["JavaScript", "interpreted", "dynamic", "browser", "Node.js"]
      },
      {
        q: "What is the difference between `var`, `let`, and `const`?",
        answer: "`var` is function-scoped, hoisted, and re-declarable. `let` is block-scoped, not re-declarable. `const` is block-scoped and cannot be reassigned (though object properties can still change).",
        keywords: ["var", "let", "const", "scope", "hoisting"]
      },
      {
        q: "What are the primitive data types in JavaScript?",
        answer: "JavaScript has 7 primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`. Everything else is an object (including functions and arrays).",
        keywords: ["primitive", "string", "number", "boolean", "null"]
      },
      {
        q: "What is the difference between `==` and `===`?",
        answer: "`==` (loose equality) performs type coercion before comparison. `===` (strict equality) compares both value and type without coercion. Always prefer `===` to avoid unexpected behavior.",
        keywords: ["==", "===", "strict", "coercion", "equality"]
      },
      {
        q: "What is a JavaScript function? Explain different ways to define one.",
        answer: "Functions encapsulate reusable code. Types: function declaration (`function foo(){}`), expression (`const foo = function(){}`), arrow function (`const foo = () => {}`), method shorthand.",
        keywords: ["function", "declaration", "expression", "arrow", "method"]
      },
      {
        q: "What is the DOM (Document Object Model)?",
        answer: "The DOM is a tree-like programming interface representing an HTML document. JavaScript uses it to dynamically read, add, modify, and delete elements and their content.",
        keywords: ["DOM", "tree", "document", "element", "manipulate"]
      },
      {
        q: "What is an array in JavaScript and how do you create one?",
        answer: "Arrays are ordered, zero-indexed collections. Create with literal `[]` or `new Array()`. Key methods: `push`, `pop`, `map`, `filter`, `reduce`, `find`, `forEach`, `slice`, `splice`.",
        keywords: ["array", "zero-indexed", "map", "filter", "reduce"]
      },
      {
        q: "What is an object in JavaScript?",
        answer: "Objects are collections of key-value pairs. Keys (properties) are strings or symbols; values can be any type. Created with `{}` literal, `new Object()`, or constructor functions.",
        keywords: ["object", "key-value", "property", "constructor", "literal"]
      },
      {
        q: "What are JavaScript events? Give three examples.",
        answer: "Events are actions that occur in the browser. Examples: `click`, `mouseover`, `keydown`, `submit`, `load`, `DOMContentLoaded`. Listen with `addEventListener('event', handler)`.",
        keywords: ["events", "click", "keydown", "addEventListener", "handler"]
      },
      {
        q: "What is `null` vs `undefined` in JavaScript?",
        answer: "`undefined` means a variable has been declared but not assigned. `null` is an intentional absence of value, explicitly set by the programmer. `typeof null === 'object'` is a historical bug.",
        keywords: ["null", "undefined", "declared", "intentional", "typeof"]
      },
      {
        q: "What is a JavaScript callback function?",
        answer: "A callback is a function passed as an argument to another function, to be executed later. Used for event handlers, timers, and asynchronous operations like fetch.",
        keywords: ["callback", "argument", "asynchronous", "event", "handler"]
      },
      {
        q: "What is `typeof` in JavaScript?",
        answer: "`typeof` is a unary operator that returns a string indicating the type of the operand: `'string'`, `'number'`, `'boolean'`, `'undefined'`, `'object'`, `'function'`, `'symbol'`, `'bigint'`.",
        keywords: ["typeof", "type", "string", "number", "operator"]
      },
      {
        q: "What is template literal syntax in JavaScript?",
        answer: "Template literals use backticks (`` ` ``) and support multi-line strings and embedded expressions with `${expression}`. Much more readable than string concatenation.",
        keywords: ["template literal", "backtick", "interpolation", "${}", "multi-line"]
      },
      {
        q: "What is `NaN` and how do you check for it?",
        answer: "`NaN` (Not a Number) results from invalid math operations like `0/0` or `parseInt('abc')`. `typeof NaN === 'number'`. Check with `Number.isNaN(value)` (not `isNaN()` which coerces).",
        keywords: ["NaN", "Number.isNaN", "typeof", "invalid", "check"]
      },
      {
        q: "What are `setTimeout` and `setInterval`?",
        answer: "`setTimeout(fn, ms)` runs a function once after a delay. `setInterval(fn, ms)` repeats it at the interval. Both return an ID; use `clearTimeout`/`clearInterval` to cancel.",
        keywords: ["setTimeout", "setInterval", "delay", "interval", "clearTimeout"]
      },
      {
        q: "What is the `console` object in JavaScript?",
        answer: "`console` provides debugging methods: `log`, `error`, `warn`, `info`, `table`, `group`, `time`/`timeEnd`, `assert`. Essential for development debugging in the browser's DevTools.",
        keywords: ["console", "log", "error", "debug", "DevTools"]
      },
    ],
    Medium: [
      {
        q: "Explain closures in JavaScript with an example.",
        answer: "A closure is a function that retains access to its outer scope's variables even after the outer function has returned. Used for data encapsulation, factory functions, and memoization.",
        keywords: ["closure", "scope", "outer", "retain", "encapsulation"]
      },
      {
        q: "What is the JavaScript event loop?",
        answer: "The event loop processes tasks from the call stack, micro-task queue (Promises, queueMicrotask), and macro-task queue (setTimeout, setInterval). Micro-tasks run before the next macro-task.",
        keywords: ["event loop", "call stack", "micro-task", "macro-task", "Promise"]
      },
      {
        q: "What is the difference between synchronous and asynchronous code?",
        answer: "Synchronous code executes line by line, blocking until each operation completes. Asynchronous code starts an operation and continues executing—callbacks/Promises/async-await handle completion.",
        keywords: ["synchronous", "asynchronous", "blocking", "Promise", "async-await"]
      },
      {
        q: "Explain Promises in JavaScript.",
        answer: "A Promise represents an eventual value from an async operation. States: pending, fulfilled, rejected. Methods: `.then()`, `.catch()`, `.finally()`. Composes with `Promise.all`, `.race`, `.allSettled`.",
        keywords: ["Promise", "fulfilled", "rejected", ".then()", "async"]
      },
      {
        q: "What is `async/await` and how does it work?",
        answer: "`async` functions always return a Promise. `await` pauses execution until a Promise resolves, making async code look synchronous. Must use `try/catch` for error handling.",
        keywords: ["async", "await", "Promise", "try-catch", "synchronous"]
      },
      {
        q: "What is prototypal inheritance in JavaScript?",
        answer: "Objects inherit from other objects via the prototype chain (`[[Prototype]]`). When a property is not found on an object, JavaScript walks up the chain until it reaches `null`.",
        keywords: ["prototype", "inheritance", "chain", "[[Prototype]]", "property"]
      },
      {
        q: "What is destructuring in JavaScript?",
        answer: "Destructuring extracts values from arrays or objects into variables. Object: `const { a, b } = obj`. Array: `const [x, y] = arr`. Supports defaults and renaming.",
        keywords: ["destructuring", "object", "array", "extract", "default"]
      },
      {
        q: "What is the spread `...` operator vs the rest parameter?",
        answer: "Spread: expands an iterable into individual elements (`...arr` in a call or literal). Rest: gathers remaining arguments into an array (in function parameters: `function(...args)`).",
        keywords: ["spread", "rest", "expand", "gather", "arguments"]
      },
      {
        q: "What is `this` in JavaScript?",
        answer: "In a method, `this` is the object. In a function (non-strict), `this` is `window`; in strict mode it's `undefined`. Arrow functions don't have their own `this`—they inherit from the enclosing scope.",
        keywords: ["this", "method", "strict mode", "arrow function", "context"]
      },
      {
        q: "What are higher-order functions?",
        answer: "Higher-order functions accept functions as arguments or return them. Examples: `Array.map`, `filter`, `reduce`, `sort`. They enable functional programming patterns.",
        keywords: ["higher-order", "map", "filter", "reduce", "functional"]
      },
      {
        q: "What is hoisting in JavaScript?",
        answer: "Hoisting moves declarations (not initializations) to the top of their scope. Function declarations are fully hoisted. `var` is hoisted but `undefined`. `let`/`const` enter the Temporal Dead Zone.",
        keywords: ["hoisting", "declarations", "var", "TDZ", "function"]
      },
      {
        q: "What is the difference between `call`, `apply`, and `bind`?",
        answer: "`call(ctx, arg1, arg2)`: invokes immediately with explicit `this`. `apply(ctx, [args])`: same but takes array. `bind(ctx)`: returns a new function permanently bound to `this`, not invoked immediately.",
        keywords: ["call", "apply", "bind", "this", "context"]
      },
      {
        q: "What is memoization?",
        answer: "Memoization caches the results of expensive function calls and returns the cached result for repeated inputs. Implemented with a closure holding a cache object.",
        keywords: ["memoization", "cache", "closure", "expensive", "optimization"]
      },
      {
        q: "What is the difference between `Map` and plain object in JavaScript?",
        answer: "`Map` can use any value as a key (not just strings), maintains insertion order, has a `size` property, and is iterable. Plain objects have prototype pollution risk and no guaranteed order.",
        keywords: ["Map", "object", "key", "insertion order", "iterable"]
      },
      {
        q: "What are generators in JavaScript?",
        answer: "Generators (`function*`) return an iterator that yields values one at a time with `yield`. They are lazy—computation only happens when `next()` is called. Used for infinite sequences and async iteration.",
        keywords: ["generator", "function*", "yield", "iterator", "lazy"]
      },
      {
        q: "What is the WeakMap and WeakSet?",
        answer: "`WeakMap` and `WeakSet` hold weak references to objects—entries are garbage collected when the key/value has no other references. Useful for caching DOM nodes without memory leaks.",
        keywords: ["WeakMap", "WeakSet", "weak reference", "garbage collection", "memory leak"]
      },
    ],
    Hard: [
      {
        q: "Explain the JavaScript engine's JIT compilation process.",
        answer: "Modern JS engines (V8) use: interpreter for initial bytecode, profiler to find hot code, JIT compiler to compile hot paths to machine code, deoptimization if assumptions break. This multi-tier approach balances startup and peak performance.",
        keywords: ["JIT", "bytecode", "V8", "profiler", "deoptimize"]
      },
      {
        q: "What is the difference between shallow and deep cloning in JavaScript?",
        answer: "Shallow clone copies top-level properties only (nested objects are still references): `Object.assign({}, obj)`, spread `{...obj}`. Deep clone copies recursively: `structuredClone()`, `JSON.parse(JSON.stringify())` (lossy), or libraries like Lodash.",
        keywords: ["shallow clone", "deep clone", "structuredClone", "reference", "recursive"]
      },
      {
        q: "Explain memory management and garbage collection in JavaScript.",
        answer: "V8 uses generational GC: new objects go to 'new space' (minor GC with Scavenge). Surviving objects promote to 'old space' (major GC with Mark-Sweep-Compact). Memory leaks occur from uncleared timers, closures, and detached DOM nodes.",
        keywords: ["garbage collection", "V8", "mark-sweep", "memory leak", "generational"]
      },
      {
        q: "What is the Temporal Dead Zone (TDZ)?",
        answer: "The TDZ is the period between entering a scope and the `let`/`const` declaration being initialized. Accessing the variable in TDZ throws a `ReferenceError`. It exists because `let`/`const` are hoisted but not initialized.",
        keywords: ["TDZ", "let", "const", "ReferenceError", "hoisting"]
      },
      {
        q: "What are JavaScript Proxy and Reflect and how are they used?",
        answer: "`Proxy` wraps an object and intercepts operations (`get`, `set`, `has`, `apply`, etc.) via handler traps. `Reflect` provides default implementations of the same operations. Together they power Vue 3's reactivity system.",
        keywords: ["Proxy", "Reflect", "trap", "intercept", "reactivity"]
      },
      {
        q: "Explain Observable pattern vs Promise: when to use each?",
        answer: "Promises are single-value, eager, and not cancellable. Observables (RxJS) are multi-value streams, lazy, cancellable, and composable with operators. Use Promises for one-time async ops; Observables for event streams, real-time data, and complex async pipelines.",
        keywords: ["Observable", "Promise", "stream", "cancellable", "RxJS"]
      },
      {
        q: "What is tree-shaking and how does JavaScript's module system enable it?",
        answer: "Tree-shaking eliminates dead code from bundles. ES modules (`import`/`export`) have static structure—bundlers (Rollup, Webpack) can statically analyze which exports are used and exclude the rest. CommonJS (`require`) is dynamic, preventing tree-shaking.",
        keywords: ["tree-shaking", "ES modules", "dead code", "bundler", "static"]
      },
      {
        q: "Explain the JavaScript Execution Context and scope chain.",
        answer: "Every function call creates an Execution Context with: Variable Environment, Lexical Environment, and `this`. Scope chain links each context to its outer environment's Lexical Environment, forming the chain used for identifier resolution.",
        keywords: ["execution context", "scope chain", "lexical environment", "identifier", "closure"]
      },
      {
        q: "What are Symbol and Symbol.iterator? How do you make a custom iterable?",
        answer: "Symbol is a unique, immutable primitive. `Symbol.iterator` is a well-known symbol defining the iterator protocol. Implement `[Symbol.iterator]()` returning `{ next() { return { value, done } } }` to make any object iterable.",
        keywords: ["Symbol", "Symbol.iterator", "iterable", "next()", "protocol"]
      },
      {
        q: "Explain event delegation and why it's useful.",
        answer: "Event delegation attaches one listener to a parent element, using event bubbling to catch events from descendants. Reduces memory usage for many elements, works for dynamically added elements.",
        keywords: ["event delegation", "bubbling", "parent", "dynamic", "memory"]
      },
      {
        q: "What are JavaScript design patterns? Explain Module and Observer patterns.",
        answer: "Module: uses closures/IIFE to create private state and expose a public API. Observer: a subject maintains a list of subscribers; when state changes, it notifies all. Pub-Sub is a decoupled variant.",
        keywords: ["design pattern", "module", "observer", "closure", "subscriber"]
      },
      {
        q: "What is the difference between microtask and macrotask queues?",
        answer: "Microtasks (Promise `.then`, `queueMicrotask`, MutationObserver): run after current task, before the next render/macro-task. Macro-tasks (setTimeout, setInterval, I/O): run one per event loop turn. Starving microtasks can block the UI.",
        keywords: ["microtask", "macrotask", "Promise", "event loop", "render"]
      },
      {
        q: "Explain how `async/await` error handling differs from Promise chains.",
        answer: "`async/await` uses `try/catch/finally` blocks—more readable for sequential async flows. Promise chains use `.catch()` at the end, which can miss intermediate rejections. Unhandled rejections should use `process.on('unhandledRejection')`.",
        keywords: ["async-await", "try-catch", "Promise chain", ".catch()", "rejection"]
      },
      {
        q: "What is web worker and how does it enable true parallelism in JavaScript?",
        answer: "Web Workers run scripts in background threads separate from the main thread. They communicate via `postMessage`/`onmessage`. No DOM access. Enables CPU-intensive tasks (image processing, compression) without blocking the UI.",
        keywords: ["web worker", "thread", "postMessage", "parallel", "DOM"]
      },
      {
        q: "Explain the concept of tail call optimization (TCO) in JavaScript.",
        answer: "TCO avoids creating a new stack frame when a function's last operation is a recursive call. Allows infinite recursion without stack overflow. Only guaranteed in strict mode per the ES6 spec, but rarely implemented by engines.",
        keywords: ["tail call", "TCO", "stack frame", "recursion", "strict mode"]
      },
      {
        q: "What are the performance implications of closure-heavy code?",
        answer: "Closures retain references to outer scopes, preventing garbage collection of those variables. In hot paths or large collections, this can cause memory bloat. Prefer class-based approaches for many instances; avoid unnecessary closures in loops.",
        keywords: ["closure", "memory", "garbage collection", "performance", "reference"]
      },
    ]
  },

  SQL: {
    Easy: [
      {
        q: "What does SQL stand for and what is it used for?",
        answer: "SQL stands for Structured Query Language. It is used for managing and querying relational databases—creating tables, inserting data, reading records, updating, and deleting data.",
        keywords: ["Structured Query Language", "relational", "database", "query", "manage"]
      },
      {
        q: "What is the difference between `SELECT`, `INSERT`, `UPDATE`, and `DELETE`?",
        answer: "`SELECT` retrieves data. `INSERT` adds new rows. `UPDATE` modifies existing rows. `DELETE` removes rows. These are the four core DML (Data Manipulation Language) statements.",
        keywords: ["SELECT", "INSERT", "UPDATE", "DELETE", "DML"]
      },
      {
        q: "What is a primary key in SQL?",
        answer: "A primary key is a column (or set of columns) that uniquely identifies each row in a table. It cannot be NULL and must be unique. Each table can have only one primary key.",
        keywords: ["primary key", "unique", "NULL", "identify", "row"]
      },
      {
        q: "What is a foreign key?",
        answer: "A foreign key is a column that references the primary key of another table, establishing a relationship between tables. It enforces referential integrity.",
        keywords: ["foreign key", "reference", "primary key", "relationship", "integrity"]
      },
      {
        q: "What is the `WHERE` clause?",
        answer: "`WHERE` filters rows based on a condition before grouping or selecting. Example: `SELECT * FROM employees WHERE department = 'Engineering'`. Used with comparison and logical operators.",
        keywords: ["WHERE", "filter", "condition", "row", "comparison"]
      },
      {
        q: "What is the difference between `WHERE` and `HAVING`?",
        answer: "`WHERE` filters rows before aggregation. `HAVING` filters groups after aggregation (used with `GROUP BY`). You cannot use aggregate functions in `WHERE` but can in `HAVING`.",
        keywords: ["WHERE", "HAVING", "GROUP BY", "aggregation", "filter"]
      },
      {
        q: "What does `ORDER BY` do in SQL?",
        answer: "`ORDER BY` sorts the result set by one or more columns. Default is `ASC` (ascending). Use `DESC` for descending order. Multiple columns can be specified: `ORDER BY last_name ASC, first_name DESC`.",
        keywords: ["ORDER BY", "sort", "ASC", "DESC", "ascending"]
      },
      {
        q: "What is a `NULL` value in SQL?",
        answer: "`NULL` represents missing or unknown data—it is NOT zero or an empty string. Use `IS NULL` or `IS NOT NULL` to check for it; `= NULL` does not work. NULL in arithmetic always returns NULL.",
        keywords: ["NULL", "IS NULL", "unknown", "missing", "comparison"]
      },
      {
        q: "What is the `LIKE` operator in SQL?",
        answer: "`LIKE` pattern-matches strings. Wildcards: `%` (any sequence of characters), `_` (any single character). Example: `WHERE name LIKE 'J%'` finds all names starting with J.",
        keywords: ["LIKE", "wildcard", "%", "_", "pattern"]
      },
      {
        q: "What is an aggregate function? Name five.",
        answer: "Aggregate functions compute a single result from a set of rows. Examples: `COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`. Used with `GROUP BY` to calculate per-group metrics.",
        keywords: ["aggregate", "COUNT", "SUM", "AVG", "GROUP BY"]
      },
      {
        q: "What is a SQL `JOIN`? Explain INNER JOIN.",
        answer: "A `JOIN` combines rows from two or more tables. `INNER JOIN` returns only rows where the condition matches in both tables. Other types: `LEFT JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`.",
        keywords: ["JOIN", "INNER JOIN", "tables", "match", "combine"]
      },
      {
        q: "What is `GROUP BY` in SQL?",
        answer: "`GROUP BY` groups rows that share a value in specified columns into summary rows. Typically used with aggregate functions to compute metrics per group.",
        keywords: ["GROUP BY", "aggregate", "group", "summary", "rows"]
      },
      {
        q: "What is the difference between `TRUNCATE` and `DELETE`?",
        answer: "`DELETE` removes rows one by one and can use `WHERE` to filter; it logs each deletion and can be rolled back. `TRUNCATE` removes all rows at once, faster, minimal logging, cannot use `WHERE`.",
        keywords: ["TRUNCATE", "DELETE", "WHERE", "rollback", "logging"]
      },
      {
        q: "What is a SQL `VIEW`?",
        answer: "A `VIEW` is a stored query that acts like a virtual table. It simplifies complex queries, enhances security by restricting column access, and provides a consistent interface to underlying data.",
        keywords: ["VIEW", "virtual table", "query", "security", "stored"]
      },
      {
        q: "What is the `DISTINCT` keyword in SQL?",
        answer: "`SELECT DISTINCT column` returns unique values, removing duplicates from the result set. Can be used on multiple columns to get distinct combinations.",
        keywords: ["DISTINCT", "unique", "duplicates", "SELECT", "values"]
      },
      {
        q: "What are DDL and DML in SQL?",
        answer: "DDL (Data Definition Language): `CREATE`, `ALTER`, `DROP`, `TRUNCATE`—defines schema. DML (Data Manipulation Language): `SELECT`, `INSERT`, `UPDATE`, `DELETE`—manipulates data.",
        keywords: ["DDL", "DML", "CREATE", "INSERT", "schema"]
      },
    ],
    Medium: [
      {
        q: "Explain the different types of SQL JOINs.",
        answer: "`INNER JOIN`: matching rows only. `LEFT JOIN`: all left rows + matching right. `RIGHT JOIN`: all right + matching left. `FULL OUTER JOIN`: all rows from both. `CROSS JOIN`: Cartesian product. `SELF JOIN`: table joined with itself.",
        keywords: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER", "CROSS JOIN"]
      },
      {
        q: "What are SQL subqueries and correlated subqueries?",
        answer: "A subquery is a query nested inside another. Correlated subquery references columns from the outer query and re-executes for each outer row (expensive). Non-correlated subquery executes once.",
        keywords: ["subquery", "correlated", "nested", "outer query", "execute"]
      },
      {
        q: "What are SQL window functions? Give an example.",
        answer: "Window functions compute values across a set of rows related to the current row without collapsing them. Examples: `ROW_NUMBER()`, `RANK()`, `LAG()`, `LEAD()`, `SUM() OVER(PARTITION BY ...)`. Used for rankings and running totals.",
        keywords: ["window function", "ROW_NUMBER", "PARTITION BY", "RANK", "LAG"]
      },
      {
        q: "What is database normalization and what are the first three normal forms?",
        answer: "Normalization organizes tables to reduce redundancy. 1NF: atomic columns, no repeating groups. 2NF: no partial dependencies (non-key columns depend on the full primary key). 3NF: no transitive dependencies.",
        keywords: ["normalization", "1NF", "2NF", "3NF", "redundancy"]
      },
      {
        q: "What are SQL indexes and how do they improve performance?",
        answer: "Indexes are data structures (usually B-trees) that allow the database to find rows quickly without a full table scan. They speed up `SELECT` but slow `INSERT`/`UPDATE`/`DELETE` due to maintenance overhead.",
        keywords: ["index", "B-tree", "performance", "full table scan", "SELECT"]
      },
      {
        q: "What is a CTE (Common Table Expression) and when would you use it?",
        answer: "A CTE is a named temporary result set defined with `WITH name AS (query)`. Makes complex queries more readable. Recursive CTEs solve hierarchical data problems (e.g., org charts, trees).",
        keywords: ["CTE", "WITH", "recursive", "hierarchical", "readable"]
      },
      {
        q: "What is the difference between OLTP and OLAP databases?",
        answer: "OLTP: optimized for high-volume, short transactions (inserts/updates/reads) with normalized schemas. OLAP: optimized for complex analytical queries on large datasets, often uses denormalized star/snowflake schemas.",
        keywords: ["OLTP", "OLAP", "normalized", "analytical", "star schema"]
      },
      {
        q: "What are SQL transactions and ACID properties?",
        answer: "A transaction is a unit of work executed atomically. ACID: Atomicity (all or nothing), Consistency (valid state), Isolation (transactions don't interfere), Durability (committed changes persist after crashes).",
        keywords: ["transaction", "ACID", "Atomicity", "Isolation", "Durability"]
      },
      {
        q: "Explain the difference between `UNION` and `UNION ALL`.",
        answer: "`UNION` combines result sets and removes duplicates (requires an extra sort/deduplicate step). `UNION ALL` combines them keeping all rows including duplicates—faster when duplicates are acceptable.",
        keywords: ["UNION", "UNION ALL", "duplicates", "combine", "performance"]
      },
      {
        q: "What is SQL injection and how do you prevent it?",
        answer: "SQL injection is an attack where malicious SQL is inserted into a query. Prevent with: parameterized queries/prepared statements, ORM frameworks, stored procedures, input validation, and least privilege database accounts.",
        keywords: ["SQL injection", "parameterized", "prepared statement", "ORM", "security"]
      },
      {
        q: "What is denormalization and when is it appropriate?",
        answer: "Denormalization introduces redundancy intentionally (combining tables, duplicating columns) to reduce costly JOINs and improve read performance in OLAP/reporting scenarios. Trade-off: harder data updates.",
        keywords: ["denormalization", "redundancy", "JOIN", "read performance", "OLAP"]
      },
      {
        q: "What are stored procedures and their advantages?",
        answer: "Stored procedures are compiled SQL programs stored in the database. Advantages: reusability, reduced network round-trips, server-side execution, security (parameterized), consistent business logic enforcement.",
        keywords: ["stored procedure", "compiled", "reusable", "network", "security"]
      },
      {
        q: "Explain database isolation levels.",
        answer: "Read Uncommitted → Read Committed → Repeatable Read → Serializable (increasing isolation, decreasing concurrency). Issues prevented: dirty reads, non-repeatable reads, phantom reads. SQL standard defines these levels.",
        keywords: ["isolation", "Read Committed", "Repeatable Read", "Serializable", "phantom read"]
      },
      {
        q: "What is the difference between clustered and non-clustered indexes?",
        answer: "Clustered index determines physical row order on disk (one per table, usually the PK). Non-clustered index is a separate structure with pointers to the actual data (many per table). Covering index includes all needed columns.",
        keywords: ["clustered index", "non-clustered", "physical order", "pointer", "covering"]
      },
      {
        q: "What is the `COALESCE` function?",
        answer: "`COALESCE(val1, val2, ...)` returns the first non-NULL value in the list. Useful for providing default values: `SELECT COALESCE(phone, email, 'No Contact') FROM users`.",
        keywords: ["COALESCE", "NULL", "default", "first", "non-null"]
      },
      {
        q: "What are triggers in SQL?",
        answer: "Triggers are procedures that automatically execute in response to `INSERT`, `UPDATE`, or `DELETE` events on a table. Used for auditing, enforcing business rules, or cascading updates.",
        keywords: ["trigger", "automatic", "INSERT", "audit", "event"]
      },
    ],
    Hard: [
      {
        q: "Explain query optimization techniques used by SQL databases.",
        answer: "The query optimizer generates an execution plan using statistics, index availability, and cost-based models. Techniques: index scans vs table scans, join reordering, predicate pushdown, materialization, hash vs merge joins. Use `EXPLAIN`/`EXPLAIN ANALYZE` to inspect plans.",
        keywords: ["query optimizer", "execution plan", "index", "EXPLAIN", "predicate pushdown"]
      },
      {
        q: "What is a deadlock in SQL and how do you prevent it?",
        answer: "Deadlock occurs when two transactions each hold a lock the other needs, creating a circular wait. Prevention: consistent lock ordering, short transactions, lower isolation levels, optimistic locking, and timeout settings.",
        keywords: ["deadlock", "lock", "circular wait", "transaction", "optimistic locking"]
      },
      {
        q: "Explain partitioning strategies in SQL databases.",
        answer: "Horizontal partitioning splits rows across partitions: range (by date), list (by category), hash (by ID). Vertical partitioning splits columns. Benefits: faster queries on partition key, easier archiving, parallel query execution.",
        keywords: ["partitioning", "range", "hash", "list", "horizontal"]
      },
      {
        q: "What is multi-version concurrency control (MVCC)?",
        answer: "MVCC allows readers and writers to not block each other by maintaining multiple versions of rows. Readers see a consistent snapshot; writers create new row versions. Used in PostgreSQL, Oracle, MySQL InnoDB. Reduces lock contention significantly.",
        keywords: ["MVCC", "snapshot", "concurrency", "row version", "lock contention"]
      },
      {
        q: "Explain the CAP theorem and its implications for distributed SQL databases.",
        answer: "CAP theorem: a distributed system can guarantee only two of: Consistency (all nodes see same data), Availability (every request gets a response), Partition Tolerance (survives network splits). SQL DBs usually prioritize C+P; NoSQL often A+P.",
        keywords: ["CAP theorem", "Consistency", "Availability", "Partition", "distributed"]
      },
      {
        q: "What is query plan caching and when does it help vs hurt performance?",
        answer: "Databases cache compiled query plans to avoid recompilation. Helps with repeated parameterized queries. Hurts when data skew makes a cached plan suboptimal for some parameter values (parameter sniffing). Fix: hints, recompile, or stats update.",
        keywords: ["query plan", "cache", "parameter sniffing", "recompile", "statistics"]
      },
      {
        q: "What are covering indexes and how do they eliminate key lookups?",
        answer: "A covering index includes all columns needed to satisfy a query (in the index itself), so the engine never needs to access the base table. Eliminates the expensive RID/key lookup step. Defined with `INCLUDE` clause in SQL Server.",
        keywords: ["covering index", "key lookup", "INCLUDE", "columns", "table access"]
      },
      {
        q: "Explain recursive CTEs and give a use case.",
        answer: "Recursive CTEs use `WITH RECURSIVE name AS (anchor UNION ALL recursive_member)`. The anchor provides the base case; the recursive member references the CTE. Classic use case: traversing hierarchical data like org charts, bill-of-materials, or tree structures.",
        keywords: ["recursive CTE", "WITH RECURSIVE", "anchor", "hierarchy", "tree"]
      },
      {
        q: "What is the difference between optimistic and pessimistic locking?",
        answer: "Pessimistic locking acquires locks before reading/writing (prevents conflicts but reduces concurrency). Optimistic locking checks at commit if data changed since read (high concurrency, retry on conflict). Choose based on contention level.",
        keywords: ["optimistic", "pessimistic", "lock", "concurrency", "conflict"]
      },
      {
        q: "What is the write-ahead log (WAL) and how does it ensure durability?",
        answer: "WAL writes changes to a sequential log file before applying them to data pages. On crash, the engine replays the log to recover. Sequential writes are fast; WAL also enables point-in-time recovery and replication.",
        keywords: ["WAL", "write-ahead log", "durability", "crash recovery", "replication"]
      },
      {
        q: "Explain sharding in SQL databases and its challenges.",
        answer: "Sharding splits data across multiple database servers by a shard key (user ID, region). Challenges: cross-shard queries, joins, transactions, rebalancing, hotspots, and schema changes across all shards. Requires application-level awareness.",
        keywords: ["sharding", "shard key", "cross-shard", "hotspot", "rebalance"]
      },
      {
        q: "What are materialized views and how do they differ from regular views?",
        answer: "Materialized views store the query result physically and must be refreshed (manually or on schedule). Regular views are virtual—re-executed each time. Materialized views dramatically speed up expensive aggregations at the cost of stale data.",
        keywords: ["materialized view", "refresh", "physical", "aggregation", "stale"]
      },
      {
        q: "Explain the difference between row-based and columnar storage engines.",
        answer: "Row-based (OLTP): stores all columns of a row together—fast for inserts and full-row reads. Columnar (OLAP): stores each column separately—excellent compression and fast aggregations over few columns on massive datasets (e.g., BigQuery, Redshift, Parquet).",
        keywords: ["columnar", "row-based", "OLTP", "OLAP", "compression"]
      },
      {
        q: "What is two-phase commit (2PC) in distributed transactions?",
        answer: "2PC ensures atomicity across distributed nodes. Phase 1 (Prepare): coordinator asks all participants to prepare and lock resources. Phase 2 (Commit/Abort): if all vote Yes, commit; if any vote No, abort. Blocking if coordinator fails.",
        keywords: ["2PC", "two-phase commit", "coordinator", "participant", "distributed"]
      },
      {
        q: "How do you design a SQL schema for high-write throughput applications?",
        answer: "Minimize indexes (fewer to update), use UUID v7 or sequential IDs (avoid random inserts), partition tables, use batched writes, CQRS pattern, write to append-only log tables, and optimize WAL/checkpoint settings.",
        keywords: ["write throughput", "index", "UUID", "batch", "CQRS"]
      },
      {
        q: "What is the difference between `SAVEPOINT` and a regular transaction commit?",
        answer: "`SAVEPOINT name` creates a partial rollback point within a transaction. `ROLLBACK TO name` undoes work only to that point, not the entire transaction. Useful for nested operations where partial failure should not abort everything.",
        keywords: ["SAVEPOINT", "ROLLBACK TO", "partial", "nested", "transaction"]
      },
    ]
  }
};
