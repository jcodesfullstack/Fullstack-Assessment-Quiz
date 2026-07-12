const SECTIONS = [
  {
    id: "react",
    title: "React",
    level: "Target: Beginner",
    questions: [
      {
        prompt: "What does React use to decide what needs to change in the browser after state updates?",
        answer: "B",
        explanation: "React compares the new UI description to the previous one, then updates the DOM where needed.",
        options: {
          A: "A SQL query",
          B: "A virtual representation of the UI and a reconciliation process",
          C: "A manual page refresh",
          D: "The package-lock.json file"
        }
      },
      {
        prompt: "Which hook should you use for local component state in a function component?",
        answer: "A",
        explanation: "useState stores local state and returns the current value plus a setter function.",
        options: {
          A: "useState",
          B: "useRoute",
          C: "useClass",
          D: "useDatabase"
        }
      },
      {
        prompt: "Why do lists rendered with .map() usually need a key prop?",
        answer: "C",
        explanation: "Keys help React match list items across renders so updates are efficient and correct.",
        options: {
          A: "Keys encrypt the list data",
          B: "Keys make CSS load faster",
          C: "Keys help React identify which list items changed, moved, or were removed",
          D: "Keys are required for every HTML element"
        }
      }
    ]
  },
  {
    id: "angular",
    title: "Angular",
    level: "Target: Beginner",
    questions: [
      {
        prompt: "In Angular, what is a component responsible for?",
        answer: "B",
        explanation: "An Angular component combines a class, template, and styles to control a piece of the UI.",
        options: {
          A: "Only database migrations",
          B: "A piece of UI, including its template, class logic, and styles",
          C: "Only routing between servers",
          D: "Replacing all JavaScript in the browser"
        }
      },
      {
        prompt: "What does Angular dependency injection help with?",
        answer: "D",
        explanation: "Dependency injection lets Angular provide services to components without each component manually constructing them.",
        options: {
          A: "Writing CSS selectors",
          B: "Making HTML tags optional",
          C: "Compiling PostgreSQL queries",
          D: "Providing shared services or dependencies to classes that need them"
        }
      },
      {
        prompt: "What is the purpose of Angular templates?",
        answer: "A",
        explanation: "Angular templates define the component's rendered HTML and bind that markup to component data and events.",
        options: {
          A: "They define the component's view and connect markup to component data",
          B: "They store package dependencies",
          C: "They replace Git branches",
          D: "They create database indexes"
        }
      }
    ]
  },
  {
    id: "javascript",
    title: "JavaScript",
    level: "Target: Early Intermediate",
    questions: [
      {
        prompt: "What is the output of this code?",
        code: "console.log(typeof null);",
        answer: "C",
        explanation: "typeof null returns \"object\", which is a long-standing JavaScript quirk.",
        options: {
          A: "\"null\"",
          B: "\"undefined\"",
          C: "\"object\"",
          D: "\"boolean\""
        }
      },
      {
        prompt: "What is the main difference between == and === in JavaScript?",
        answer: "A",
        explanation: "=== compares both value and type. == allows type coercion before comparing.",
        options: {
          A: "=== checks value and type; == can coerce types",
          B: "== checks value and type; === can coerce types",
          C: "They are identical",
          D: "=== is only available in Node.js"
        }
      },
      {
        prompt: "What happens when an async function returns a value?",
        answer: "D",
        explanation: "Async functions always return a Promise. A returned plain value becomes the resolved value of that Promise.",
        options: {
          A: "The value is returned synchronously",
          B: "The function throws automatically",
          C: "The value becomes JSON",
          D: "The value is wrapped in a resolved Promise"
        }
      },
      {
        prompt: "What is event delegation?",
        answer: "B",
        explanation: "Event delegation uses bubbling so one parent listener can handle events from many child elements.",
        options: {
          A: "Moving event handlers to a backend server",
          B: "Using one parent listener to handle events from child elements",
          C: "Deleting all event listeners after a click",
          D: "Running events in a database transaction"
        }
      }
    ]
  },
  {
    id: "sql",
    title: "SQL + PostgreSQL",
    level: "Target: Early Intermediate",
    questions: [
      {
        prompt: "Which query returns every column from a table named users?",
        answer: "B",
        explanation: "SELECT * FROM users returns all columns for all rows in the users table.",
        options: {
          A: "GET * FROM users",
          B: "SELECT * FROM users;",
          C: "FETCH users.*;",
          D: "RETURN users;"
        }
      },
      {
        prompt: "What does a SQL JOIN do?",
        answer: "C",
        explanation: "A JOIN combines rows from related tables, usually through primary-key and foreign-key relationships.",
        options: {
          A: "Deletes duplicate rows",
          B: "Creates a new database",
          C: "Combines rows from two or more tables based on a related column",
          D: "Backs up a PostgreSQL server"
        }
      },
      {
        prompt: "In PostgreSQL, what is an index mainly used for?",
        answer: "A",
        explanation: "Indexes can speed up reads by letting the database find rows without scanning the entire table.",
        options: {
          A: "Improving lookup and filtering performance",
          B: "Making every write faster",
          C: "Replacing foreign keys",
          D: "Encrypting table names"
        }
      },
      {
        prompt: "Which clause filters grouped results after GROUP BY?",
        answer: "D",
        explanation: "WHERE filters rows before grouping. HAVING filters groups after aggregation.",
        options: {
          A: "WHERE",
          B: "ORDER BY",
          C: "LIMIT",
          D: "HAVING"
        }
      }
    ]
  },
  {
    id: "node",
    title: "Node.js",
    level: "Target: Beginner",
    questions: [
      {
        prompt: "What is Node.js?",
        answer: "B",
        explanation: "Node.js runs JavaScript outside the browser, commonly for backend servers and tooling.",
        options: {
          A: "A CSS framework",
          B: "A JavaScript runtime built for running JavaScript outside the browser",
          C: "A PostgreSQL extension",
          D: "A React-only router"
        }
      },
      {
        prompt: "What is the purpose of package.json in a Node project?",
        answer: "C",
        explanation: "package.json stores metadata, scripts, and dependency declarations for a Node project.",
        options: {
          A: "It stores production database rows",
          B: "It replaces all source files",
          C: "It defines project metadata, scripts, and dependencies",
          D: "It contains only CSS variables"
        }
      },
      {
        prompt: "Why is non-blocking I/O important in Node.js?",
        answer: "B",
        explanation: "Node can continue handling other work while operations like file reads or network calls are waiting.",
        options: {
          A: "It prevents JavaScript from using functions",
          B: "It lets Node handle other requests while I/O operations are waiting",
          C: "It makes every operation run on the GPU",
          D: "It removes the need for error handling"
        }
      }
    ]
  },
  {
    id: "express",
    title: "Express",
    level: "Diagnostic: No Current Baseline",
    questions: [
      {
        prompt: "What is Express most commonly used for in a Node.js application?",
        answer: "A",
        explanation: "Express is a web framework used to define routes, middleware, and HTTP request/response behavior.",
        options: {
          A: "Building HTTP APIs and web server routes",
          B: "Styling React components",
          C: "Running Git commands",
          D: "Creating PostgreSQL indexes automatically"
        }
      },
      {
        prompt: "What does app.use(express.json()) do?",
        answer: "D",
        explanation: "express.json() parses incoming JSON request bodies and puts the parsed data on req.body.",
        options: {
          A: "Converts JavaScript files into JSON",
          B: "Sends every response as JSON automatically",
          C: "Connects Express to PostgreSQL",
          D: "Parses JSON request bodies into req.body"
        }
      },
      {
        prompt: "In Express, what is middleware?",
        answer: "C",
        explanation: "Middleware functions run during the request-response cycle and can read or modify req/res before passing control along.",
        options: {
          A: "A database table created by Express",
          B: "A CSS file loaded before JavaScript",
          C: "A function that runs during the request-response cycle and can call next()",
          D: "A Git command for combining branches"
        }
      }
    ]
  },
  {
    id: "rag",
    title: "RAG",
    level: "Diagnostic: No Current Baseline",
    questions: [
      {
        prompt: "What does retrieval-augmented generation add to a normal LLM workflow?",
        answer: "C",
        explanation: "RAG retrieves relevant external context and gives it to the model so answers can be grounded in supplied data.",
        options: {
          A: "It removes the need for prompts",
          B: "It trains a brand-new model on every request",
          C: "It retrieves relevant documents or data before generating an answer",
          D: "It only works for image generation"
        }
      },
      {
        prompt: "In a typical RAG system, what is an embedding used for?",
        answer: "A",
        explanation: "Embeddings represent text as vectors so similar meanings can be searched with vector similarity.",
        options: {
          A: "Representing text as vectors for similarity search",
          B: "Hashing passwords",
          C: "Compiling TypeScript",
          D: "Running SQL migrations"
        }
      }
    ]
  },
  {
    id: "aws",
    title: "AWS",
    level: "Target: Beginner",
    questions: [
      {
        prompt: "Which AWS service is commonly used to store files such as images, logs, and backups as objects?",
        answer: "B",
        explanation: "Amazon S3 is object storage for files, static assets, backups, logs, and similar data.",
        options: {
          A: "EC2",
          B: "S3",
          C: "IAM",
          D: "CloudWatch"
        }
      },
      {
        prompt: "What is IAM used for in AWS?",
        answer: "D",
        explanation: "IAM controls identities, permissions, roles, and access policies for AWS resources.",
        options: {
          A: "Serving frontend HTML",
          B: "Writing React components",
          C: "Creating SQL joins",
          D: "Managing users, roles, permissions, and access policies"
        }
      }
    ]
  },
  {
    id: "git",
    title: "Version Control / Git",
    level: "Target: Intermediate",
    questions: [
      {
        prompt: "What does git branch show by default?",
        answer: "B",
        explanation: "git branch lists local branches and marks the current branch with an asterisk.",
        options: {
          A: "All npm packages",
          B: "Local branches, with the current branch marked",
          C: "Only remote commits",
          D: "Database migration history"
        }
      },
      {
        prompt: "What is the difference between git merge and git rebase?",
        answer: "C",
        explanation: "Merge creates a merge commit preserving branch history. Rebase replays commits onto a new base, creating a linear history.",
        options: {
          A: "They always produce identical history",
          B: "Merge deletes old commits; rebase never changes history",
          C: "Merge combines histories with a merge commit; rebase replays commits onto another base",
          D: "Rebase only works on remote branches"
        }
      },
      {
        prompt: "What should you usually do before opening a pull request from a feature branch?",
        answer: "A",
        explanation: "A useful PR branch should be current, tested, and scoped so reviewers can understand it.",
        options: {
          A: "Pull or rebase latest changes, run tests, and keep the branch focused",
          B: "Commit node_modules",
          C: "Force-push to main",
          D: "Delete the remote repository"
        }
      }
    ]
  },
  {
    id: "cicd",
    title: "CI/CD",
    level: "Diagnostic: Limited Current Baseline",
    questions: [
      {
        prompt: "What is a common purpose of a CI pipeline?",
        answer: "B",
        explanation: "CI pipelines run automated checks such as linting, tests, and builds when code changes.",
        options: {
          A: "Replacing source control",
          B: "Automatically running checks such as tests and builds on code changes",
          C: "Writing production code by itself",
          D: "Storing user passwords"
        }
      },
      {
        prompt: "What is continuous deployment generally responsible for?",
        answer: "D",
        explanation: "Continuous deployment automates releasing code that has passed the required checks to an environment.",
        options: {
          A: "Manually copying files from a laptop",
          B: "Designing database schemas",
          C: "Changing Git history for every commit",
          D: "Automatically releasing validated code to a target environment"
        }
      }
    ]
  },
  {
    id: "system-design",
    title: "System Design",
    level: "Target: Beginner",
    questions: [
      {
        prompt: "Why might an application use a cache?",
        answer: "D",
        explanation: "A cache stores frequently used data closer to the app or user, reducing latency and repeated expensive work.",
        options: {
          A: "To permanently replace the database",
          B: "To make writes slower",
          C: "To remove authentication",
          D: "To reduce repeated expensive reads and improve response time"
        }
      },
      {
        prompt: "What is horizontal scaling?",
        answer: "A",
        explanation: "Horizontal scaling adds more servers or instances. Vertical scaling makes one server larger.",
        options: {
          A: "Adding more machines or instances to share load",
          B: "Adding more CPU or memory to one machine only",
          C: "Renaming a service",
          D: "Moving CSS into a separate file"
        }
      },
      {
        prompt: "Why might a full-stack app use a load balancer?",
        answer: "B",
        explanation: "A load balancer spreads incoming traffic across healthy backend instances to improve availability and capacity.",
        options: {
          A: "To replace all automated tests",
          B: "To distribute traffic across multiple healthy servers",
          C: "To convert SQL into JavaScript",
          D: "To store frontend component state"
        }
      }
    ]
  },
  {
    id: "dsa",
    title: "DSA",
    level: "Target: Intermediate",
    questions: [
      {
        prompt: "What is the time complexity of looking up a value by key in a typical hash map on average?",
        answer: "A",
        explanation: "Hash maps usually provide O(1) average-case lookup, though collisions can affect worst-case behavior.",
        options: {
          A: "O(1)",
          B: "O(log n)",
          C: "O(n)",
          D: "O(n log n)"
        }
      },
      {
        prompt: "Which data structure is usually best for breadth-first search on a graph?",
        answer: "C",
        explanation: "BFS uses a queue so nodes are explored in first-in, first-out order by distance from the start.",
        options: {
          A: "Stack",
          B: "Heap",
          C: "Queue",
          D: "Set only"
        }
      },
      {
        prompt: "What problem does a two-pointer technique often help solve?",
        answer: "D",
        explanation: "Two pointers are useful when scanning arrays or strings from two positions, often reducing nested loops.",
        options: {
          A: "Installing dependencies",
          B: "Rendering React components",
          C: "Creating AWS roles",
          D: "Searching or comparing values in arrays or strings more efficiently"
        }
      }
    ]
  }
];

const IDK_VALUE = "IDK";
const IDK_LABEL = "I don't know";

const BANDS = [
  {
    min: 29,
    label: "Job-Ready Signal",
    copy: "This score suggests the client has a strong junior full-stack signal. Keep tightening interview explanations, portfolio polish, and weak topic edges."
  },
  {
    min: 23,
    label: "Close to Job-Ready",
    copy: "This is a workable foundation for junior roles, but the client should review missed intermediate topics before leaning heavily into applications."
  },
  {
    min: 17,
    label: "Developing Foundation",
    copy: "The client has useful fundamentals but needs more deliberate practice before presenting as job-ready across the full stack."
  },
  {
    min: 0,
    label: "Not Yet Job-Ready",
    copy: "The client should focus on fundamentals, build guided projects, and revisit the missed topics before relying on this skill set for interviews."
  }
];

const sectionsEl = document.getElementById("sections");
const form = document.getElementById("quiz-form");
const studentDate = document.getElementById("student-date");
const answeredCount = document.getElementById("answered-count");
const completionStatus = document.getElementById("completion-status");
const progressFill = document.getElementById("progress-fill");
const scoreButton = document.getElementById("score-assessment");
const results = document.getElementById("results");
const studentSummary = document.getElementById("student-summary");
const totalScoreEl = document.getElementById("total-score");
const scoreBandEl = document.getElementById("score-band");
const scoreBandCard = document.getElementById("score-band-card");
const readinessCopy = document.getElementById("readiness-copy");
const strongestTech = document.getElementById("strongest-tech");
const focusTech = document.getElementById("focus-tech");
const idkCountEl = document.getElementById("idk-count");
const idkCopy = document.getElementById("idk-copy");
const scoreMeterFill = document.getElementById("score-meter-fill");
const sectionBreakdown = document.getElementById("section-breakdown");
const answerReview = document.getElementById("answer-review");
const printResults = document.getElementById("print-results");

const questions = SECTIONS.flatMap((section, sectionIndex) =>
  section.questions.map((question, questionIndex) => ({
    ...question,
    id: `q${sectionIndex + 1}-${questionIndex + 1}`,
    number: SECTIONS.slice(0, sectionIndex).reduce((sum, item) => sum + item.questions.length, 0) + questionIndex + 1,
    sectionId: section.id,
    sectionTitle: section.title
  }))
);

studentDate.valueAsDate = new Date();

function renderQuiz() {
  sectionsEl.innerHTML = SECTIONS.map((section, sectionIndex) => {
    const offset = SECTIONS.slice(0, sectionIndex).reduce((sum, item) => sum + item.questions.length, 0);
    const sectionQuestions = section.questions.map((question, questionIndex) =>
      renderQuestion({
        ...question,
        id: `q${sectionIndex + 1}-${questionIndex + 1}`,
        number: offset + questionIndex + 1
      })
    ).join("");

    return `
      <section class="section-card" aria-labelledby="${section.id}-title">
        <div class="section-heading">
          <p class="eyebrow">${section.questions.length} Questions | ${escapeHtml(section.level)}</p>
          <h2 id="${section.id}-title">${escapeHtml(section.title)}</h2>
        </div>
        <div class="question-list">${sectionQuestions}</div>
      </section>
    `;
  }).join("");
}

function renderQuestion(question) {
  const code = question.code ? `<pre class="code-block"><code>${escapeHtml(question.code)}</code></pre>` : "";
  const options = Object.entries(question.options).map(([letter, text]) => `
    <label class="answer-option">
      <input type="radio" name="${question.id}" value="${letter}" />
      <span><strong>${letter}.</strong> ${escapeHtml(text)}</span>
    </label>
  `).join("");
  const idkOption = `
    <label class="answer-option idk-option">
      <input type="radio" name="${question.id}" value="${IDK_VALUE}" />
      <span><strong>IDK.</strong> ${escapeHtml(IDK_LABEL)}</span>
    </label>
  `;

  return `
    <article class="question-card" id="${question.id}-card">
      <div class="question-topline">
        <p class="question-title">${escapeHtml(question.prompt)}</p>
        <span class="question-number">Q${question.number}</span>
      </div>
      ${code}
      <div class="answer-list">${options}${idkOption}</div>
    </article>
  `;
}

function getSubmission() {
  const data = new FormData(form);
  const answers = Object.fromEntries(questions.map((question) => [question.id, data.get(question.id) || ""]));

  return {
    answers,
    student: {
      name: document.getElementById("student-name").value.trim(),
      date: studentDate.value,
      role: document.getElementById("student-role").value.trim()
    }
  };
}

function getSectionScores(submission) {
  return SECTIONS.map((section) => {
    const sectionQuestions = questions.filter((question) => question.sectionId === section.id);
    const score = sectionQuestions.filter((question) => submission.answers[question.id] === question.answer).length;
    const idkCount = sectionQuestions.filter((question) => submission.answers[question.id] === IDK_VALUE).length;
    const percent = Math.round((score / sectionQuestions.length) * 100);

    return {
      id: section.id,
      title: section.title,
      target: section.level,
      score,
      max: sectionQuestions.length,
      idkCount,
      percent,
      label: getTopicLevel(percent)
    };
  });
}

function getTopicLevel(percent) {
  if (percent >= 90) return "Strong";
  if (percent >= 75) return "Aligned";
  if (percent >= 50) return "Developing";
  return "Needs Review";
}

function getBand(score) {
  return BANDS.find((band) => score >= band.min);
}

function updateProgress() {
  const submission = getSubmission();
  const answered = questions.filter((question) => submission.answers[question.id]).length;
  const complete = answered === questions.length;

  answeredCount.textContent = `${answered} of ${questions.length} questions answered`;
  completionStatus.textContent = complete ? "Ready to score" : "Results unlock after every question is answered";
  progressFill.style.width = `${(answered / questions.length) * 100}%`;
  scoreButton.disabled = !complete;
}

function showResults() {
  const submission = getSubmission();
  const unanswered = questions.find((question) => !submission.answers[question.id]);

  if (unanswered) {
    focusQuestion(unanswered.id);
    return;
  }

  const total = questions.filter((question) => submission.answers[question.id] === question.answer).length;
  const idkTotal = questions.filter((question) => submission.answers[question.id] === IDK_VALUE).length;
  const band = getBand(total);
  const sectionScores = getSectionScores(submission);
  const strongest = [...sectionScores].sort((a, b) => b.percent - a.percent || b.max - a.max)[0];
  const focus = [...sectionScores].sort((a, b) => a.percent - b.percent || b.max - a.max)[0];

  markAnswers(submission);
  totalScoreEl.textContent = `${total}/${questions.length}`;
  scoreBandEl.textContent = band.label;
  scoreBandCard.textContent = band.label;
  readinessCopy.textContent = band.copy;
  strongestTech.textContent = `${strongest.title}: ${strongest.label} (${strongest.score}/${strongest.max})`;
  focusTech.textContent = `${focus.title}: ${focus.label} (${focus.score}/${focus.max})`;
  idkCountEl.textContent = `${idkTotal}/${questions.length}`;
  idkCopy.textContent = idkTotal
    ? `${idkTotal} answer${idkTotal === 1 ? "" : "s"} were marked "I don't know" and counted as incorrect.`
    : "No answers were marked \"I don't know\".";
  scoreMeterFill.style.width = `${(total / questions.length) * 100}%`;

  const name = submission.student.name || "Client";
  const role = submission.student.role || "Full-stack developer";
  const date = submission.student.date || "No date entered";
  studentSummary.textContent = `${name} | ${role} | ${date}`;

  renderSectionBreakdown(sectionScores);
  renderAnswerReview(submission);

  results.classList.add("is-visible");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSectionBreakdown(sectionScores) {
  sectionBreakdown.innerHTML = sectionScores.map((section) => `
    <div class="breakdown-row">
      <span>${escapeHtml(section.title)}</span>
      <div class="mini-meter" aria-hidden="true"><i style="width: ${section.percent}%"></i></div>
      <strong>${section.score}/${section.max} ${escapeHtml(section.label)}${section.idkCount ? ` | ${section.idkCount} IDK` : ""}</strong>
    </div>
  `).join("");
}

function renderAnswerReview(submission) {
  answerReview.innerHTML = questions.map((question) => {
    const selected = submission.answers[question.id];
    const isCorrect = selected === question.answer;
    const isIdk = selected === IDK_VALUE;

    return `
      <article class="review-item ${isCorrect ? "is-correct" : "is-incorrect"}">
        <div class="review-topline">
          <h4>Q${question.number}. ${escapeHtml(question.sectionTitle)}</h4>
          <span>${isCorrect ? "Correct" : isIdk ? "I don't know" : "Review"}</span>
        </div>
        <p>${escapeHtml(question.prompt)}</p>
        ${question.code ? `<pre class="code-block"><code>${escapeHtml(question.code)}</code></pre>` : ""}
        <div class="answer-result">
          <strong>Your answer:</strong> ${escapeHtml(formatAnswer(selected, question))}
        </div>
        <div class="answer-result correct-answer">
          <strong>Correct answer:</strong> ${escapeHtml(formatAnswer(question.answer, question))}
        </div>
        <p>${escapeHtml(question.explanation)}</p>
      </article>
    `;
  }).join("");
}

function formatAnswer(value, question) {
  if (value === IDK_VALUE) {
    return `IDK. ${IDK_LABEL}`;
  }

  return `${value}. ${question.options[value]}`;
}

function markAnswers(submission) {
  questions.forEach((question) => {
    const card = document.getElementById(`${question.id}-card`);
    const isCorrect = submission.answers[question.id] === question.answer;

    card.classList.toggle("is-correct", isCorrect);
    card.classList.toggle("is-incorrect", !isCorrect);
  });
}

function focusQuestion(questionId) {
  const card = document.getElementById(`${questionId}-card`);
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.querySelector("input")?.focus({ preventScroll: true });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

renderQuiz();
updateProgress();

form.addEventListener("input", updateProgress);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  showResults();
});

printResults.addEventListener("click", () => {
  if (!results.classList.contains("is-visible")) {
    updateProgress();
    return;
  }

  window.print();
});
