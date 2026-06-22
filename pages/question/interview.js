'use strict';

const CONFIG_KEY  = 'interviewcraft_config';
const SESSION_KEY = 'interviewcraft_session';
const TIMER_SECS  = 60;

const state = {
  category:      null,
  difficulty:    null,
  questionCount: null,
  questions:     [],
  currentIndex:  0,
  answers:       {},
  skipped:       new Set(),
  startTime:     null,
  timerInterval: null,
  timeLeft:      TIMER_SECS,
  transitioning: false,
};

const $ = id => document.getElementById(id);

const interviewScreen   = $('interviewScreen');
const resultsScreen     = $('resultsScreen');
const categoryBadge     = $('interviewCategory');
const difficultyBadge   = $('interviewDifficulty');
const timerDisplay      = $('timerDisplay');
const timerWrapper      = document.querySelector('.timer-wrapper');
const questionText      = $('questionText');
const questionNumBadge  = $('questionNumBadge');
const questionCounter   = $('questionCounter');
const progressFill      = $('progressFill');
const progressPercent   = $('progressPercent');
const progressBar       = $('progressBar');
const answerTextarea    = $('answerTextarea');
const charCount         = $('charCount');
const prevBtn           = $('prevBtn');
const nextBtn           = $('nextBtn');
const skipBtn           = $('skipBtn');
const finishBtn         = $('finishBtn');

const statTotal         = $('statTotal');
const statAnswered      = $('statAnswered');
const statSkipped       = $('statSkipped');
const statPercent       = $('statPercent');
const statTime          = $('statTime');
const meterFill         = $('meterFill');
const performanceMsg    = $('performanceMessage');
const reviewList        = $('questionReviewList');
const restartBtn        = $('restartBtn');
const newInterviewBtn   = $('newInterviewBtn');


function withDebounce(fn) {
  if (state.transitioning) return;
  state.transitioning = true;
  fn();
  setTimeout(() => { state.transitioning = false; }, 350);
}

function showResults() {
  interviewScreen.classList.add('slide-out');
  setTimeout(() => {
    interviewScreen.classList.remove('active', 'slide-out');
    resultsScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 250);
}

function saveSession() {
  const data = {
    category:      state.category,
    difficulty:    state.difficulty,
    questionCount: state.questionCount,
    questions:     state.questions,
    currentIndex:  state.currentIndex,
    answers:       state.answers,
    skipped:       [...state.skipped],
    startTime:     state.startTime,
  };
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(data)); } catch (_) {}
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d.questions || !d.startTime) return false;
    Object.assign(state, {
      category: d.category, difficulty: d.difficulty,
      questionCount: d.questionCount, questions: d.questions,
      currentIndex: d.currentIndex ?? 0, answers: d.answers ?? {},
      skipped: new Set(d.skipped ?? []), startTime: d.startTime,
    });
    return true;
  } catch (_) { return false; }
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(CONFIG_KEY);
}

function startTimer() {
  stopTimer();
  state.timeLeft = TIMER_SECS;
  updateTimerDisplay();
  state.timerInterval = setInterval(tick, 1000);
}
function stopTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
}
function tick() {
  state.timeLeft--;
  updateTimerDisplay();
  if (state.timeLeft <= 0) {
    stopTimer();
    showToast("⏰ Time's up! Moving on.", 'warning', 3000);
    skipQuestion();
  }
}
function updateTimerDisplay() {
  timerDisplay.textContent = state.timeLeft;
  timerWrapper.classList.remove('warning', 'danger');
  if      (state.timeLeft <= 10) timerWrapper.classList.add('danger');
  else if (state.timeLeft <= 20) timerWrapper.classList.add('warning');
}

function renderMeta() {
  categoryBadge.textContent   = state.category;
  difficultyBadge.textContent = state.difficulty;
  difficultyBadge.style.color = { Easy: 'var(--green-400)', Medium: 'var(--amber-400)', Hard: 'var(--red-400)' }[state.difficulty] || '';
}

function renderQuestion(index) {
  const q     = state.questions[index];
  const total = state.questions.length;
  const num   = index + 1;

  questionText.textContent     = q.q;
  questionNumBadge.textContent = `Q${num}`;
  questionCounter.textContent  = `Question ${num} of ${total}`;

  const pct = Math.round((index / total) * 100);
  progressFill.style.width     = `${pct}%`;
  progressPercent.textContent  = `${pct}%`;
  progressBar.setAttribute('aria-valuenow', pct);

  answerTextarea.value = state.answers[index] ?? '';
  charCount.textContent = answerTextarea.value.length;

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;

  stopTimer();
  startTimer();
}

function saveCurrentAnswer() {
  const val = answerTextarea.value.trim();
  if (val) {
    state.answers[state.currentIndex] = answerTextarea.value;
    state.skipped.delete(state.currentIndex);
  } else {
    delete state.answers[state.currentIndex];
  }
  saveSession();
}

function goNext() {
  withDebounce(() => {
    if (state.currentIndex >= state.questions.length - 1) return;
    saveCurrentAnswer();
    state.currentIndex++;
    renderQuestion(state.currentIndex);
  });
}

function goPrev() {
  withDebounce(() => {
    if (state.currentIndex <= 0) return;
    saveCurrentAnswer();
    state.currentIndex--;
    renderQuestion(state.currentIndex);
  });
}

function skipQuestion() {
  withDebounce(() => {
    state.skipped.add(state.currentIndex);
    delete state.answers[state.currentIndex];
    answerTextarea.value  = '';
    charCount.textContent = '0';
    showToast('Question skipped', 'warning', 2000);
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex++;
      renderQuestion(state.currentIndex);
    } else {
      showToast('Last question. Click Finish to see results.', 'info', 4000);
    }
    saveSession();
  });
}

function finishInterview() {
  saveCurrentAnswer();
  const total      = state.questions.length;
  const answered   = Object.keys(state.answers).length;
  const unanswered = total - answered - state.skipped.size;

  if (unanswered > 0) {
    const ok = window.confirm(
      `You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}.\nFinish anyway?`
    );
    if (!ok) return;
  }
  stopTimer();
  buildResults();
  showResults();
}

function evaluateAnswer(answer, keywords) {
  if (!answer || answer.trim() === '') return 'skipped';
  const low     = answer.toLowerCase();
  const matched = keywords.filter(kw => low.includes(kw.toLowerCase()));
  return (matched.length / keywords.length >= 0.4 && answer.trim().length >= 30) ? 'good' : 'needs_work';
}

function buildResults() {
  const total    = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const skipped  = state.skipped.size;
  const pct      = Math.round((answered / total) * 100);
  const elapsed  = Math.round((Date.now() - state.startTime) / 1000);

  statTotal.textContent    = total;
  statAnswered.textContent = answered;
  statSkipped.textContent  = skipped;
  statPercent.textContent  = `${pct}%`;
  statTime.textContent     = formatTime(elapsed);

  setTimeout(() => { meterFill.style.width = `${pct}%`; }, 150);

  performanceMsg.textContent =
    pct >= 90 ? '🎉 Outstanding! You\'re interview-ready. Keep it up!' :
    pct >= 70 ? '👍 Great work! A bit more practice and you\'ll nail it.' :
    pct >= 50 ? '📚 Good start! Review the suggested answers and try again.' :
    pct >= 30 ? '💪 Keep going! Consistent practice leads to improvement.' :
                '🌱 Every expert was once a beginner. Review and retry!';

  buildReviewList();
  clearSession();
}

function buildReviewList() {
  reviewList.innerHTML = '';

  state.questions.forEach((q, i) => {
    const userAnswer = state.answers[i] ?? '';
    const isSkipped  = state.skipped.has(i);
    const rating     = isSkipped ? 'skipped' : evaluateAnswer(userAnswer, q.keywords);

    const lower     = userAnswer.toLowerCase();
    const matchInfo = q.keywords.map(kw => ({ kw, found: lower.includes(kw.toLowerCase()) }));

    const cssClass   = rating === 'good' ? 'good-answer' : rating === 'needs_work' ? 'needs-work' : 'skipped-answer';
    const badgeCls   = rating === 'good' ? 'badge-good'  : rating === 'needs_work' ? 'badge-improve' : 'badge-skipped';
    const badgeLabel = rating === 'good' ? '✓ Good Answer': rating === 'needs_work' ? '⚡ Needs Work'  : '— Skipped';

    const chips = matchInfo.map(({ kw, found }) =>
      `<span class="keyword-chip ${found ? 'found' : 'missing'}">${escapeHTML(kw)}</span>`).join('');

    const userBlock = isSkipped
      ? `<p class="review-answer-text" style="color:var(--text-muted);font-style:italic;">This question was skipped.</p>`
      : userAnswer.trim()
        ? `<p class="review-answer-text">${escapeHTML(userAnswer)}</p>`
        : `<p class="review-answer-text" style="color:var(--text-muted);font-style:italic;">No answer provided.</p>`;

    const item = document.createElement('article');
    item.className = `review-item ${cssClass}`;
    item.style.animationDelay = `${i * 60}ms`;
    item.innerHTML = `
      <div class="review-header" role="button" tabindex="0" aria-expanded="false">
        <span class="review-q-num">Q${i + 1}</span>
        <span class="review-q-text">${escapeHTML(q.q)}</span>
        <span class="review-status-badge ${badgeCls}">${badgeLabel}</span>
        <svg class="review-toggle-icon" width="18" height="18" viewBox="0 0 24 24"
             fill="none" stroke="currentColor" stroke-width="2.5"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
      <div class="review-body" id="review-body-${i}">
        <div class="review-section-block">
          <p class="review-section-label">Your Answer</p>
          ${userBlock}
        </div>
        <div class="review-section-block">
          <p class="review-section-label">Suggested Answer</p>
          <p class="review-suggested-text">${escapeHTML(q.answer)}</p>
        </div>
        <div class="review-section-block">
          <p class="review-section-label">Key Concepts${rating !== 'skipped' ? ' (green = mentioned)' : ''}</p>
          <div class="review-keywords">${chips}</div>
        </div>
      </div>`;

    const header = item.querySelector('.review-header');
    const toggle = () => {
      const expanded = item.classList.toggle('expanded');
      header.setAttribute('aria-expanded', expanded);
    };
    header.addEventListener('click', toggle);
    header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }});

    reviewList.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', () => {

  const hasSession = loadSession();

  if (hasSession) {
    const resume = window.confirm('You have an interview in progress. Continue where you left off?');
    if (resume) {
      renderMeta();
      renderQuestion(state.currentIndex);
      return;
    } else {
      clearSession();
    }
  }

  let config;
  try {
    config = JSON.parse(localStorage.getItem(CONFIG_KEY));
  } catch (_) { config = null; }

  if (!config || !config.category) {
    window.location.href = 'configure.html';
    return;
  }

  const pool = QUESTION_BANK[config.category]?.[config.difficulty] ?? [];
  if (pool.length < config.questionCount) {
    showToast(`Not enough questions (${pool.length} available).`, 'error');
    return;
  }

  Object.assign(state, {
    category:      config.category,
    difficulty:    config.difficulty,
    questionCount: config.questionCount,
    questions:     shuffleArray(pool).slice(0, config.questionCount),
    currentIndex:  0,
    answers:       {},
    skipped:       new Set(),
    startTime:     Date.now(),
  });

  saveSession();
  renderMeta();
  renderQuestion(0);

  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);
  skipBtn.addEventListener('click', skipQuestion);
  finishBtn.addEventListener('click', finishInterview);

  answerTextarea.addEventListener('input', () => {
    charCount.textContent = answerTextarea.value.length;
    state.answers[state.currentIndex] = answerTextarea.value;
    state.skipped.delete(state.currentIndex);
  });
  answerTextarea.addEventListener('blur', saveSession);

  document.addEventListener('keydown', e => {
    if (document.activeElement === answerTextarea) return;
    if (e.key === 'ArrowRight' || e.key === 'n') { e.preventDefault(); goNext(); }
    if (e.key === 'ArrowLeft'  || e.key === 'p') { e.preventDefault(); goPrev(); }
    if (e.key === 's')                            { e.preventDefault(); skipQuestion(); }
  });

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      clearSession();
      window.location.href = 'index.html';
    });
  }
  if (newInterviewBtn) {
    newInterviewBtn.addEventListener('click', () => {
      clearSession();
      window.location.href = 'configure.html';
    });
  }
});
