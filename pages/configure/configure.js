'use strict';

const CONFIG_KEY = 'interviewcraft_config';
function setFieldError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('visible', !!msg);
}

function clearErrors() {
  ['categoryError', 'difficultyError', 'countError'].forEach(id => setFieldError(id, ''));
}

function validateForm() {
  clearErrors();
  let ok = true;
  if (!document.querySelector('input[name="category"]:checked')) {
    setFieldError('categoryError', '⚠ Please select an interview category.');
    ok = false;
  }
  if (!document.querySelector('input[name="difficulty"]:checked')) {
    setFieldError('difficultyError', '⚠ Please choose a difficulty level.');
    ok = false;
  }
  if (!document.querySelector('input[name="questionCount"]:checked')) {
    setFieldError('countError', '⚠ Please select the number of questions.');
    ok = false;
  }
  return ok;
}

function handleSubmit(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const config = {
    category:      document.querySelector('input[name="category"]:checked').value,
    difficulty:    document.querySelector('input[name="difficulty"]:checked').value,
    questionCount: parseInt(document.querySelector('input[name="questionCount"]:checked').value, 10),
  };

  // Clear any leftover session and save new config
  localStorage.removeItem('interviewcraft_session');
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));

  // Navigate to interview page
  window.location.href = 'question.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const form     = document.getElementById('setupForm');
  const backBtn  = document.getElementById('backToHome');

  if (form)    form.addEventListener('submit', handleSubmit);
  if (backBtn) backBtn.addEventListener('click', () => window.location.href = 'index.html');

  // Clear errors on radio change
  document.querySelectorAll('input[name="category"]').forEach(r =>
    r.addEventListener('change', () => setFieldError('categoryError', '')));
  document.querySelectorAll('input[name="difficulty"]').forEach(r =>
    r.addEventListener('change', () => setFieldError('difficultyError', '')));
  document.querySelectorAll('input[name="questionCount"]').forEach(r =>
    r.addEventListener('change', () => setFieldError('countError', '')));
});
