/*
  Inquiry challenge and form helper. Small and dependency-free.
  1. Checks the challenge answer and reveals the inquiry panel when it's correct.
  2. If the URL has ?puppy=Name (from a puppy card), pre-fills the form.
*/
(function () {
  var challenge = document.querySelector('[data-challenge]');
  var panel = document.getElementById('inquiry-panel');
  if (!challenge || !panel) return;

  var feedback = challenge.querySelector('[data-feedback]');

  challenge.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-answer]');
    if (!button) return;

    if (button.getAttribute('data-correct') === 'true') {
      challenge.hidden = true;
      panel.hidden = false;
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      feedback.textContent = 'Not quite. Take another look and try again.';
      button.classList.add('is-wrong');
    }
  });

  var puppy = new URLSearchParams(window.location.search).get('puppy');
  if (puppy) {
    var field = document.getElementById('inquiry-puppy');
    var note = document.getElementById('inquiry-puppy-note');
    var message = document.getElementById('inquiry-message');
    var interest = document.getElementById('inquiry-interest');

    if (field) field.value = puppy;
    if (note) {
      note.textContent = 'You are asking about ' + puppy + '.';
      note.hidden = false;
    }
    if (message && !message.value) {
      message.value = "I'm interested in " + puppy + '. ';
    }
    if (interest) interest.value = 'Puppy';
  }
})();
