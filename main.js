(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Language switch: remember the choice so the next visit lands in the same language. */
    var langLinks = document.querySelectorAll('[data-lang-link]');
    Array.prototype.forEach.call(langLinks, function (link) {
        link.addEventListener('click', function () {
            try { localStorage.setItem('dev-lang', link.getAttribute('data-lang-link')); } catch (e) {}
        });
    });

    /* Scroll reveal: only what sits below the fold is armed, so the page never hides content it cannot bring back. */
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduce) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
        Array.prototype.forEach.call(items, function (el) {
            var rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight - 40) {
                el.classList.add('is-armed');
                io.observe(el);
            }
        });
    }

    /* Header */
    var top = document.getElementById('top');
    var onScroll = function () {
        if (!top) return;
        top.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Cursor follower, fine pointers only */
    var cursor = document.getElementById('cursor');
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (cursor && fine && !reduce) {
        var x = -100, y = -100, cx = -100, cy = -100, running = false;
        var tick = function () {
            cx += (x - cx) * 0.18;
            cy += (y - cy) * 0.18;
            cursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
            if (Math.abs(x - cx) > 0.2 || Math.abs(y - cy) > 0.2) {
                window.requestAnimationFrame(tick);
            } else {
                running = false;
            }
        };
        window.addEventListener('mousemove', function (event) {
            x = event.clientX;
            y = event.clientY;
            cursor.classList.add('is-on');
            if (!running) {
                running = true;
                window.requestAnimationFrame(tick);
            }
        }, { passive: true });
        document.addEventListener('mouseover', function (event) {
            var target = event.target;
            var hit = target && target.closest ? target.closest('a, button, .shot, .service') : null;
            cursor.classList.toggle('is-big', Boolean(hit));
        });
        document.addEventListener('mouseleave', function () { cursor.classList.remove('is-on'); });
    }
})();
