// Stellar Core Designs: enquiry forms and the message bar on phones
(function () {
    'use strict';

    function track(event) {
        if (typeof fbq !== 'undefined') fbq('track', event);
    }

    function messenger() {
        var a = document.createElement('a');
        a.href = 'https://m.me/stellarcoredesigns';
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'message us on Messenger';
        return a;
    }

    // Send enquiries without leaving the page
    document.querySelectorAll('form[data-enquiry]').forEach(function (form) {
        var button = form.querySelector('button[type="submit"]');
        var label = button.textContent;

        function fail() {
            var box = form.querySelector('.form-error');
            if (!box) {
                box = document.createElement('p');
                box.className = 'form-error';
                box.setAttribute('role', 'alert');
                form.appendChild(box);
            }
            box.textContent = "That didn't send. Please try again, or ";
            box.append(messenger(), '.');
            button.disabled = false;
            button.textContent = label;
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var data = Object.fromEntries(new FormData(form));
            button.disabled = true;
            button.textContent = 'Sending...';

            fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(data)
            }).then(function (res) {
                if (!res.ok) return fail();
                track('Lead');

                var done = document.createElement('div');
                done.className = 'card-form sent';
                done.tabIndex = -1;
                var h = document.createElement('h2');
                h.textContent = 'Thanks, ' + String(data.name).trim().split(' ')[0] + '. Got it.';
                var p = document.createElement('p');
                p.textContent = "We'll ring you back on " + data.phone + '. In a hurry? You can ';
                p.append(messenger(), '.');
                done.append(h, p);
                form.replaceWith(done);
                done.focus();
            }).catch(fail);
        });
    });

    // Count taps through to Messenger
    document.addEventListener('click', function (e) {
        if (e.target.closest('a[href^="https://m.me/"]')) track('Contact');
    });

    // Hide the message bar while a form is on screen, so it never covers the button
    var bar = document.querySelector('.bar');
    if (bar && 'IntersectionObserver' in window) {
        var showing = new Set();
        var watch = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) showing.add(en.target); else showing.delete(en.target);
            });
            bar.classList.toggle('away', showing.size > 0);
        }, { rootMargin: '-80px 0px 0px 0px' });
        document.querySelectorAll('.card-form').forEach(function (f) { watch.observe(f); });
    }
})();
