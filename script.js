'use strict';

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

function enableDialog(id, setup) {
  const dialog = document.getElementById(id);
  const trigger = document.querySelector('[data-open="' + id + '"]');
  if (!trigger || !dialog?.showModal || !setup(dialog)) return;
  trigger.hidden = false;
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

enableDialog('compare', dialog => {
  const slider = dialog.querySelector('input');
  const frames = dialog.querySelector('.frames');
  if (!slider || !frames) return false;
  function update() {
    frames.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% original, ' + (100 - slider.value) + '% enhanced');
  }
  slider.addEventListener('input', update);
  update();
  return true;
});

enableDialog('telemetry', dialog => {
  const timeline = dialog.querySelector('#timeline');
  const fields = dialog.querySelectorAll('dd');
  const gear = dialog.querySelector('.gear strong');
  const position = dialog.querySelector('output');
  if (!timeline || fields.length !== 4 || !gear || !position) return false;
  // Synthetic examples for the browser demo only.
  const samples = [
    [23, 52, 96, 75, 'Down'], [24, 51, 91, 82, 'Retracting'],
    [23, 46, 79, 76, 'Up'], [22, 43, 68, 73, 'Up'],
    [24, 48, 60, 81, 'Extending'], [25, 53, 54, 78, 'Down']
  ];
  const units = [' °C', '%', '%', ' bpm'];
  timeline.max = samples.length - 1;
  function update() {
    const i = timeline.valueAsNumber;
    const sample = samples[i];
    fields.forEach((field, k) => { field.textContent = sample[k] + units[k]; });
    gear.textContent = sample[4];
    position.value = (i + 1) + ' of ' + samples.length;
    timeline.setAttribute('aria-valuetext', position.value + ', gear ' + sample[4]);
  }
  timeline.addEventListener('input', update);
  update();
  return true;
});

const wave = document.querySelector('.wave');
wave?.closest('h1')?.addEventListener('pointerenter', () => {
  const animation = wave.getAnimations?.()[0];
  if (animation?.playState === 'finished') animation.play();
});

const copy = document.querySelector('.copy');
const email = document.querySelector('.email');
const message = document.querySelector('.notice');
if (copy && email && message && navigator.clipboard?.writeText) {
  copy.hidden = false;
  let clear;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      message.textContent = 'Email address copied!';
    } catch {
      message.textContent = 'Select the email address above to copy it.';
    }
    clearTimeout(clear);
    clear = setTimeout(() => { message.textContent = ''; }, 4000);
  });
}
