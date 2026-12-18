/* English for Kids - app logic. No network calls, no storage, no tracking. */
(function () {
  'use strict';

  var DATA = window.DATA;
  var $ = function (id) { return document.getElementById(id); };
  var qsa = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  /* ---------------- speech ---------------- */
  var Speech = (function () {
    var synth = window.speechSynthesis || null;
    var voices = [];
    var primed = false;

    function refresh() {
      if (!synth) return;
      var v = synth.getVoices() || [];
      if (v.length) voices = v;
    }
    if (synth) {
      refresh();
      if (typeof synth.onvoiceschanged !== 'undefined') {
        synth.onvoiceschanged = refresh;
      }
    }

    function pickVoice() {
      if (!voices.length) refresh();
      var preferred = ['Google US English', 'Samantha', 'Karen', 'Microsoft Aria',
                       'Microsoft Zira', 'Google UK English Female', 'Daniel', 'Moira'];
      var i, v;
      for (i = 0; i < preferred.length; i++) {
        for (var j = 0; j < voices.length; j++) {
          if (voices[j].name && voices[j].name.indexOf(preferred[i]) !== -1) return voices[j];
        }
      }
      for (i = 0; i < voices.length; i++) {
        v = voices[i];
        if (v.lang && /^en[-_]?/i.test(v.lang)) return v;
      }
      for (i = 0; i < voices.length; i++) {
        if (voices[i].lang && /^en/i.test(voices[i].lang)) return voices[i];
      }
      return null;
    }

    function supported() { return !!synth; }
    function voiceCount() { refresh(); return voices.length; }

    /* iOS and some Android browsers need a real tap before they will speak. */
    function prime() {
      if (!synth || primed) return;
      primed = true;
      try {
        var u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        u.lang = 'en-US';
        synth.speak(u);
      } catch (e) { /* ignore */ }
    }

    function speak(text) {
      if (!synth) return false;
      prime();
      try { synth.cancel(); } catch (e) {}
      try { if (synth.paused) synth.resume(); } catch (e) {}
      var u = new SpeechSynthesisUtterance(text);
      var v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang || 'en-US'; } else { u.lang = 'en-US'; }
      u.rate = 0.82;
      u.pitch = 1.05;
      u.volume = 1;
      /* a short gap after cancel() keeps Chrome from swallowing the utterance */
      setTimeout(function () {
        try { synth.speak(u); } catch (e) {}
      }, 60);
      return true;
    }

    return { speak: speak, supported: supported, voiceCount: voiceCount, prime: prime };
  })();

  /* ---------------- state ---------------- */
  var state = { letter: 0, theme: 0, word: 0, phrase: 0 };

  /* ---------------- screens ---------------- */
  function show(id) {
    qsa('.screen').forEach(function (s) {
      s.classList.toggle('active', s.id === 'screen-' + id);
    });
  }

  function go(id) {
    if (id === 'lettersGrid') buildLetterGrid();
    if (id === 'themes') buildThemes();
    if (id === 'wordGrid') buildWordGrid();
    if (id === 'words') renderWord();
    if (id === 'letters') renderLetter();
    if (id === 'phrases') renderPhrase();
    if (id === 'help') updateHelpStatus();
    show(id);
  }

  /* ---------------- letters ---------------- */
  function renderLetter() {
    var L = DATA.letters[state.letter];
    $('letter-big').textContent = L.l;
    $('letter-emoji').textContent = L.em;
    $('letter-word').textContent = L.w;
    $('letter-ar').textContent = L.ar;
    $('letter-counter').textContent = (state.letter + 1) + ' / ' + DATA.letters.length;
  }
  function speakLetter() {
    var L = DATA.letters[state.letter];
    Speech.speak(L.l + '. ' + L.w + '.');
  }
  function stepLetter(d) {
    var n = DATA.letters.length;
    state.letter = (state.letter + d + n) % n;
    renderLetter();
    speakLetter();
  }

  function buildLetterGrid() {
    var grid = $('letter-grid');
    if (grid.childElementCount) return;
    DATA.letters.forEach(function (L, i) {
      var b = document.createElement('button');
      b.innerHTML = '<span class="g-l">' + L.l + '</span><span class="g-e">' + L.em + '</span>';
      b.setAttribute('aria-label', L.l + ' for ' + L.w);
      b.addEventListener('click', function () {
        state.letter = i;
        renderLetter();
        show('letters');
        speakLetter();
      });
      grid.appendChild(b);
    });
  }

  /* ---------------- themes + words ---------------- */
  function buildThemes() {
    var grid = $('theme-grid');
    if (grid.childElementCount) return;
    DATA.themes.forEach(function (t, i) {
      var b = document.createElement('button');
      b.innerHTML = '<span class="th-e">' + t.em + '</span>' +
                    '<span class="th-en">' + t.name + '</span>' +
                    '<span class="th-ar">' + t.ar + '</span>';
      b.addEventListener('click', function () {
        state.theme = i;
        state.word = 0;
        go('words');
        setTimeout(speakWord, 120);
      });
      grid.appendChild(b);
    });
  }

  function currentTheme() { return DATA.themes[state.theme]; }

  function renderWord() {
    var t = currentTheme();
    var w = t.words[state.word];
    $('word-theme-title').innerHTML = t.name + ' <small>' + t.ar + '</small>';
    $('word-emoji').textContent = w.em;
    $('word-text').textContent = w.w;
    $('word-ar').textContent = w.ar;
    $('word-counter').textContent = (state.word + 1) + ' / ' + t.words.length;
  }
  function speakWord() {
    var w = currentTheme().words[state.word];
    Speech.speak(w.w + '.');
  }
  function stepWord(d) {
    var n = currentTheme().words.length;
    state.word = (state.word + d + n) % n;
    renderWord();
    speakWord();
  }

  function buildWordGrid() {
    var t = currentTheme();
    var grid = $('word-grid');
    $('wordgrid-title').innerHTML = t.name + ' <small>' + t.ar + '</small>';
    grid.innerHTML = '';
    t.words.forEach(function (w, i) {
      var b = document.createElement('button');
      b.innerHTML = '<span class="w-e">' + w.em + '</span><span class="w-w">' + w.w + '</span>';
      b.addEventListener('click', function () {
        state.word = i;
        show('words');
        renderWord();
        speakWord();
      });
      grid.appendChild(b);
    });
  }

  /* ---------------- phrases ---------------- */
  function renderPhrase() {
    var p = DATA.phrases[state.phrase];
    $('phrase-emoji').textContent = p.em;
    $('phrase-text').textContent = p.t;
    $('phrase-ar').textContent = p.ar;
    $('phrase-counter').textContent = (state.phrase + 1) + ' / ' + DATA.phrases.length;
  }
  function speakPhrase() {
    Speech.speak(DATA.phrases[state.phrase].t + '.');
  }
  function stepPhrase(d) {
    var n = DATA.phrases.length;
    state.phrase = (state.phrase + d + n) % n;
    renderPhrase();
    speakPhrase();
  }

  /* ---------------- help ---------------- */
  function updateHelpStatus() {
    var el = $('speech-status');
    if (!Speech.supported()) {
      el.textContent = 'المتصفح ده مش بيدعم النطق. جرّب كروم أو سفاري.';
      return;
    }
    var n = Speech.voiceCount();
    if (n === 0) {
      el.textContent = 'النطق مش جاهز لسه على المتصفح ده. دوس على أي كارت وجرّب تاني.';
    } else {
      el.textContent = 'النطق جاهز (' + n + ' صوت على المتصفح).';
    }
  }

  /* ---------------- wiring ---------------- */
  qsa('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () {
      Speech.prime();
      go(b.getAttribute('data-go'));
    });
  });

  $('letter-card').addEventListener('click', speakLetter);
  $('letter-next').addEventListener('click', function () { stepLetter(1); });
  $('letter-prev').addEventListener('click', function () { stepLetter(-1); });

  $('word-card').addEventListener('click', speakWord);
  $('word-next').addEventListener('click', function () { stepWord(1); });
  $('word-prev').addEventListener('click', function () { stepWord(-1); });
  $('word-grid-btn').addEventListener('click', function () { go('wordGrid'); });

  $('phrase-card').addEventListener('click', speakPhrase);
  $('phrase-next').addEventListener('click', function () { stepPhrase(1); });
  $('phrase-prev').addEventListener('click', function () { stepPhrase(-1); });

  $('help-open').addEventListener('click', function () { go('help'); });

  /* swipe between cards */
  function addSwipe(el, onLeft, onRight) {
    var x0 = null, y0 = null;
    el.addEventListener('touchstart', function (e) {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      var dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;
      if (dx < 0) onLeft(); else onRight();
    }, { passive: true });
  }
  addSwipe($('letter-card'), function () { stepLetter(1); }, function () { stepLetter(-1); });
  addSwipe($('word-card'), function () { stepWord(1); }, function () { stepWord(-1); });
  addSwipe($('phrase-card'), function () { stepPhrase(1); }, function () { stepPhrase(-1); });

  /* first render */
  renderLetter();
  renderPhrase();

  /* service worker: offline after the first visit */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* offline still fine next visit */ });
    });
  }
})();
