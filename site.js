// Hosting Your Project Online: helpers for the guide site.
// Everything in this file runs in the visitor's browser. Nothing is sent anywhere.
(function () {
  'use strict';

  // Saved values live in this browser only. If storage is blocked, the pages still work.
  var PREFIX = 'hosting-guide.';
  var store = {
    get: function (key) {
      try { return window.localStorage.getItem(PREFIX + key); } catch (err) { return null; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(PREFIX + key, value); } catch (err) { /* storage is unavailable */ }
    },
    remove: function (key) {
      try { window.localStorage.removeItem(PREFIX + key); } catch (err) { /* storage is unavailable */ }
    }
  };

  // ---------------------------------------------------------------
  // 0. The menu button, shown on narrow screens
  // ---------------------------------------------------------------
  var head = document.querySelector('.site-head');
  var menu = document.querySelector('.menu-btn');
  function setMenu(open) {
    head.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (head && menu) {
    menu.addEventListener('click', function () {
      setMenu(!head.classList.contains('open'));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && head.classList.contains('open')) {
        setMenu(false);
        menu.focus();
      }
    });
  }

  // ---------------------------------------------------------------
  // 1. Checklists on the quick-steps page
  // ---------------------------------------------------------------
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input[type="checkbox"][data-step]'));

  function showProgress() {
    var parts = {};
    boxes.forEach(function (box) {
      var part = box.getAttribute('data-part');
      parts[part] = parts[part] || { done: 0, total: 0 };
      parts[part].total += 1;
      if (box.checked) { parts[part].done += 1; }
      box.parentNode.classList.toggle('done', box.checked);
    });
    Object.keys(parts).forEach(function (part) {
      var out = document.querySelector('[data-prog="' + part + '"]');
      if (out) { out.textContent = parts[part].done + ' of ' + parts[part].total + ' done'; }
    });
  }

  boxes.forEach(function (box) {
    var key = 'step.' + box.getAttribute('data-step');
    box.checked = store.get(key) === '1';
    box.addEventListener('change', function () {
      if (box.checked) { store.set(key, '1'); } else { store.remove(key); }
      showProgress();
    });
  });
  if (boxes.length) { showProgress(); }

  var reset = document.querySelector('[data-reset]');
  if (reset) {
    reset.addEventListener('click', function () {
      boxes.forEach(function (box) {
        box.checked = false;
        store.remove('step.' + box.getAttribute('data-step'));
      });
      showProgress();
    });
  }

  // ---------------------------------------------------------------
  // 2. Fill-ins: your GitHub username and repository name
  // ---------------------------------------------------------------
  var DEFAULTS = { user: 'USERNAME', repo: 'REPOSITORY' };
  var values = { user: store.get('user') || '', repo: store.get('repo') || '' };

  function clean(name, text) {
    var value = text.trim().replace(/[^A-Za-z0-9._-]/g, '');
    // A github.io address is always lowercase. A repository name keeps its capitals.
    return name === 'user' ? value.toLowerCase() : value;
  }

  function fill() {
    Object.keys(values).forEach(function (name) {
      var shown = values[name] || DEFAULTS[name];
      Array.prototype.forEach.call(document.querySelectorAll('[data-fill="' + name + '"]'), function (el) {
        el.textContent = shown;
      });
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('input[data-input]'), function (input) {
    var name = input.getAttribute('data-input');
    input.value = values[name];
    input.addEventListener('input', function () {
      values[name] = clean(name, input.value);
      if (values[name]) { store.set(name, values[name]); } else { store.remove(name); }
      fill();
    });
  });
  fill();

  // ---------------------------------------------------------------
  // 3. Copy buttons on the prompts page
  // ---------------------------------------------------------------
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // Older browsers, and pages opened without https
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      if (ok) { resolve(); } else { reject(new Error('copy failed')); }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('button[data-copy]'), function (button) {
    var label = button.textContent;
    button.addEventListener('click', function () {
      var source = document.getElementById(button.getAttribute('data-copy'));
      if (!source) { return; }
      copyText(source.innerText).then(
        function () { button.textContent = 'Copied'; },
        function () { button.textContent = 'Select the text and copy it'; }
      ).then(function () {
        window.setTimeout(function () { button.textContent = label; }, 2000);
      });
    });
  });
})();
