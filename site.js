// Stellar Core Designs: Messenger tracking and the message bar on phones
(function () {
    'use strict';

    // Count taps through to Messenger
    document.addEventListener('click', function (e) {
        if (e.target.closest('a[href^="https://m.me/"]') && typeof fbq !== 'undefined') fbq('track', 'Contact');
    });

    // Hide the message bar while a main Messenger button is already on screen
    var bar = document.querySelector('.bar');
    if (bar && 'IntersectionObserver' in window) {
        var showing = new Set();
        var watch = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) showing.add(en.target); else showing.delete(en.target);
            });
            bar.classList.toggle('away', showing.size > 0);
        }, { rootMargin: '-80px 0px -40px 0px' });
        document.querySelectorAll('.chat-card .btn, .contact .btn, .quote .btn').forEach(function (b) { watch.observe(b); });
    }
})();
