(function () {
  // 1. Load the ActiveCampaign form (renders into <div class="_form_1">)
  var ac = document.createElement('script');
  ac.src = 'https://fivebcapital.activehosted.com/f/embed.php?id=1';
  ac.charset = 'utf-8';
  document.head.appendChild(ac);

  // 2. Checkbox look for the radios
  var style = document.createElement('style');
  style.textContent =
    '.ac-cb{-webkit-appearance:none;appearance:none;width:18px;height:18px;' +
    'border:1.5px solid #333;border-radius:3px;background:#fff;cursor:pointer;' +
    'position:relative;flex:0 0 auto;margin:2px 0 0 0;}' +
    '.ac-cb:checked{background:#ff9012;border-color:#ff9012;}' +
    '.ac-cb:checked::after{content:"";position:absolute;left:5px;top:1px;' +
    'width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;' +
    'transform:rotate(45deg);}';
  document.head.appendChild(style);

  // 3. Replace labels and align
  var map = {
    'Newsletter: Financing': 'Sign me up for the Commercial Mortgage Newsletter &amp; Rate Forecast and contact me about financing.<br>No obligation. No hard sell. Just a conversation.',
    'Newsletter: Only': 'Sign me up for the Commercial Mortgage Newsletter &amp; Rate Forecast.<br>But don’t send anything else or share my contact info with others.<br>Or contact me.<br>Ever.<br>I mean it.'
  };
  var total = Object.keys(map).length;
  var done = 0;
  var tries = 0;
  var timer = setInterval(function () {
    document.querySelectorAll('label').forEach(function (l) {
      var key = l.textContent.trim();
      if (!map[key]) return;

      var input = l.querySelector('input') ||
                  (l.htmlFor && document.getElementById(l.htmlFor)) ||
                  (l.parentElement && l.parentElement.querySelector('input[type="radio"]'));

      var text = document.createElement('span');
      text.innerHTML = map[key];
      text.style.flex = '1';

      l.innerHTML = '';
      l.style.display = 'flex';
      l.style.flexDirection = 'row';
      l.style.alignItems = 'flex-start';
      l.style.gap = '8px';
      l.style.width = '100%';
      l.style.marginBottom = '14px';
      l.style.textAlign = 'left';

      if (input) {
        input.classList.add('ac-cb');
        l.appendChild(input);
      }
      l.appendChild(text);
      done++;
    });
    if (done >= total || ++tries > 80) clearInterval(timer);
  }, 250);
})();
