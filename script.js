document.addEventListener('DOMContentLoaded', function () {
  var tickerList = document.getElementById('tickerList');
  if (!tickerList) return;

  var items = tickerList.querySelectorAll('li');
  var itemHeight = 22;
  var total = items.length;
  var index = 0;
  var scrollDirectionDown = true;
  var lastScrollY = window.scrollY;

  // Duplicate the first item at the end so the loop feels seamless
  var clone = items[0].cloneNode(true);
  tickerList.appendChild(clone);

  function renderStep(reverse) {
    if (!reverse) {
      // Scrolling down page -> ticker text moves upward (next line enters from bottom)
      index++;
      tickerList.style.transition = 'transform 0.5s ease';
      tickerList.style.transform = 'translateY(-' + (itemHeight * index) + 'px)';

      if (index === total) {
        setTimeout(function () {
          tickerList.style.transition = 'none';
          index = 0;
          tickerList.style.transform = 'translateY(0)';
        }, 520);
      }
    } else {
      // Scrolling up page -> ticker text moves downward (previous line enters from top)
      if (index === 0) {
        tickerList.style.transition = 'none';
        index = total;
        tickerList.style.transform = 'translateY(-' + (itemHeight * index) + 'px)';
        // Force reflow so the "none" transition jump is applied instantly
        void tickerList.offsetHeight;
      }
      index--;
      tickerList.style.transition = 'transform 0.5s ease';
      tickerList.style.transform = 'translateY(-' + (itemHeight * index) + 'px)';
    }
  }

  var autoTimer = setInterval(function () {
    renderStep(!scrollDirectionDown);
  }, 2600);

  window.addEventListener('scroll', function () {
    var currentY = window.scrollY;
    scrollDirectionDown = currentY >= lastScrollY;
    lastScrollY = currentY;
  }, { passive: true });
});
