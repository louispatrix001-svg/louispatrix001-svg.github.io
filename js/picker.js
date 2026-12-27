document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('pick-btn');
  if (btn) {
    btn.addEventListener('click', function () {
      var bed = document.getElementById('q-bed').value;
      var finger = document.getElementById('q-finger').value;
      var life = document.getElementById('q-life').value;
      var shape, len;
      if (life === 'heavy') { shape = 'round or squoval'; len = '0 to 2 mm'; }
      else if (finger === 'short' && bed !== 'narrow') { shape = 'oval'; len = '2 to 3 mm'; }
      else if (bed === 'wide') { shape = 'oval, or almond if you keep the length'; len = '3 to 4 mm (oval), 5 mm+ (almond)'; }
      else if (bed === 'narrow') { shape = 'squoval, or square if your nails are strong'; len = '2 to 3 mm'; }
      else if (finger === 'long') { shape = 'almond'; len = '5 mm or more'; }
      else { shape = 'squoval or oval'; len = '2 to 3 mm'; }
      document.getElementById('pick-out').textContent = 'Try ' + shape + ', with ' + len + ' of free edge. Ask for it by describing the tip, not just the name.';
    });
  }
  var pr = document.getElementById('print-btn');
  if (pr) { pr.addEventListener('click', function () { window.print(); }); }
});
