/* hanssen.js - page-only behaviour for hanssen.html.
   Nav, loader, cursor, clock and smooth scroll come from PROOO.JS. */

(function () {
    var root = document.documentElement;
    var targets = Array.prototype.slice.call(
        document.querySelectorAll('.reveal, .reveal-img')
    );

    function showAll() {
        targets.forEach(function (el) { el.classList.add('in'); });
    }

    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
        showAll();
        return;
    }

    root.classList.add('hx-anim');

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var i = targets.indexOf(el);
            var delay = (i > -1 ? i % 4 : 0) * 90;
            setTimeout(function () { el.classList.add('in'); }, delay);
            io.unobserve(el);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    targets.forEach(function (el) { io.observe(el); });

    /* the hero shows straight away rather than waiting for a scroll */
    window.addEventListener('load', function () {
        document.querySelectorAll('.hx-hero .reveal').forEach(function (el, i) {
            setTimeout(function () { el.classList.add('in'); }, 120 + i * 100);
        });
    });

    /* safety net: nothing stays hidden if the observer never fires */
    setTimeout(showAll, 3000);
})();
