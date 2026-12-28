document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('picker-form');
  var printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }
  if (!form) { return; }

  var out = document.getElementById('pick-out');
  var empty = document.getElementById('pick-empty');
  var card = document.getElementById('pick-card');
  var figure = document.getElementById('pick-figure');
  var nameEl = document.getElementById('pick-name');
  var altEl = document.getElementById('pick-alt');
  var lenEl = document.getElementById('pick-len');
  var whyEl = document.getElementById('pick-why');
  var deck = document.querySelector('.shape-deck');

  function answer(field) {
    var input = form.querySelector('input[name="' + field + '"]:checked');
    return input ? input.value : null;
  }

  // Same rules and lengths the picker has always used. Each one now names a
  // single shape to draw, with the alternative kept in the text.
  function decide(bed, finger, life) {
    if (life === 'heavy') {
      return {
        shape: 'round', name: 'Round', alt: 'Squoval is nearly as good and looks tidier on most hands',
        len: '0 to 2 mm',
        why: 'Typing and grip work load the free edge all day. Round keeps the contact on the pad of your finger instead of the tip.'
      };
    }
    if (finger === 'short' && bed !== 'narrow') {
      return {
        shape: 'oval', name: 'Oval', alt: 'Almond if you keep 5 mm or more',
        len: '2 to 3 mm',
        why: 'A taper that starts low pulls the sides in and pushes the visual end of the finger up, which is the whole trick on short fingers.'
      };
    }
    if (bed === 'wide') {
      return {
        shape: 'oval', name: 'Oval', alt: 'Almond narrows more, if you keep 5 mm or more',
        len: '3 to 4 mm',
        why: 'Width is judged above the widest point of the bed, and a gradual taper takes width off exactly there. Square would carry the full bed up to the tip.'
      };
    }
    if (bed === 'narrow') {
      return {
        shape: 'squoval', name: 'Squoval', alt: 'Square if your nails are strong',
        len: '2 to 3 mm',
        why: 'A narrow bed reads fuller with straighter sides, so squoval adds the width a taper would take away.'
      };
    }
    if (finger === 'long') {
      return {
        shape: 'almond', name: 'Almond', alt: 'Oval below 5 mm of free edge',
        len: '5 mm or more',
        why: 'Long fingers already have the length a taper needs to read as almond rather than pinched at the tip.'
      };
    }
    return {
      shape: 'squoval', name: 'Squoval', alt: 'Or oval, if you would rather have a rounded tip',
      len: '2 to 3 mm',
      why: 'Average bed and average fingers: the shape that follows your own nail line is the one least likely to look like a mistake.'
    };
  }

  function draw(shape) {
    if (!deck) { return false; }
    var card = deck.querySelector('[data-shape="' + shape + '"]');
    var svg = card && card.querySelector('svg');
    if (!svg) { return false; }
    figure.innerHTML = '';
    figure.appendChild(svg.cloneNode(true));
    return true;
  }

  function update() {
    out.hidden = false;
    var bed = answer('bed');
    var finger = answer('finger');
    var life = answer('life');
    if (!bed || !finger || !life) {
      card.hidden = true;
      empty.hidden = false;
      return;
    }
    var result = decide(bed, finger, life);
    nameEl.textContent = result.name;
    altEl.textContent = result.alt;
    lenEl.textContent = result.len;
    whyEl.textContent = result.why;
    draw(result.shape);
    empty.hidden = true;
    card.hidden = false;
  }

  form.addEventListener('change', update);
  update();
});
