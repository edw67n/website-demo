// Navbar smooth scroll
function smoothScrollTo(targetY, duration = 600) {
    const startY = window.pageYOffset;
    const diff = targetY - startY;
    let startTime = null;

    function easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutQuad(progress);
        window.scrollTo(0, Math.round(startY + diff * eased));
        if (elapsed < duration) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();

    const nav = document.querySelector('.floating-nav');
    const navHeight = nav ? nav.offsetHeight : 0;
    const extraGap = 12;
    const top = Math.round(target.getBoundingClientRect().top + window.pageYOffset - navHeight - extraGap);

    smoothScrollTo(top, 600);

    // aksesibilitas: fokus ke target setelah scroll selesai
    const hadTabindex = target.hasAttribute('tabindex');
    if (!hadTabindex) target.setAttribute('tabindex', '-1');
    setTimeout(() => {
        target.focus({ preventScroll: true });
        if (!hadTabindex) target.removeAttribute('tabindex');
    }, 650);

    // update URL tanpa reload
    if (history.pushState) {
        history.pushState(null, '', `#${id}`);
    } else {
        location.hash = `#${id}`;
    }
});

// Background music toggle
const music = document.getElementById('bg-music');
const btn = document.getElementById('music-toggle');

btn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        btn.src = "pause.png";
    } else {
        music.pause();
        btn.src = "play.png";
    }
});

// Deskripsi hover di layanan
const descBox = document.getElementById('desc-box');
const serviceItems = document.querySelectorAll('.service-item');

serviceItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        descBox.textContent = item.getAttribute('data-desc');
        descBox.style.opacity = '1';
    });

    item.addEventListener('mouseleave', () => {
        descBox.style.opacity = '0';
    });

    item.addEventListener('mousemove', (e) => {
        descBox.style.left = e.clientX + 'px';
        descBox.style.top = (e.clientY - 60) + 'px';
        descBox.style.transform = 'translateX(-50%)';
    });
});

// Lightbox untuk galeri
const lightbox = document.createElement('div');
lightbox.classList.add('lightbox');
document.body.appendChild(lightbox);

const lightboxImg = document.createElement('img');
lightboxImg.classList.add('lightbox-img');
lightbox.appendChild(lightboxImg);

const closeBtn = document.createElement('span');
closeBtn.classList.add('close');
closeBtn.innerHTML = '&times;';
lightbox.appendChild(closeBtn);

document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'block';
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.style.display = 'none';
});

// ===== GLOW TEKS JUDUL SAAT MOUSE MASUK AREA SECTION =====
document.querySelectorAll("section").forEach(sec => {
    sec.addEventListener("mouseenter", () => {
        let title = sec.querySelector(".section-title");
        if (title) title.classList.add("glow");
    });

    sec.addEventListener("mouseleave", () => {
        let title = sec.querySelector(".section-title");
        if (title) title.classList.remove("glow");
    });
});

document.addEventListener('click', function (e) {
    const logo = e.target.closest('#logo-link');
    if (!logo) return;
    e.preventDefault();
    // force reload the page
    location.reload();
});

(function () {
    // create name box element once
    const nameBox = document.createElement('div');
    nameBox.id = 'owner-name-box';
    document.body.appendChild(nameBox);

    const imgs = document.querySelectorAll('.about-photos img.owner-photo');
    if (!imgs.length) return;

    imgs.forEach(img => {
        // mouse enter -> show
        img.addEventListener('mouseenter', (e) => {
            img.classList.add('hovered');
            nameBox.textContent = img.dataset.name || img.alt || 'Owner';
            nameBox.classList.add('show');
        });

        img.addEventListener('mousemove', (e) => {
            nameBox.style.left = `${e.clientX}px`;
            nameBox.style.top = `${e.clientY - 14}px`;
        });

        // leave -> hide
        img.addEventListener('mouseleave', () => {
            img.classList.remove('hovered');
            nameBox.classList.remove('show');
        });

        // keyboard focus: position centered under image
        img.addEventListener('focus', () => {
            img.classList.add('hovered');
            nameBox.textContent = img.dataset.name || img.alt || 'Owner';
            const r = img.getBoundingClientRect();
            nameBox.style.left = `${r.left + r.width / 2}px`;
            nameBox.style.top = `${r.top - 12}px`;
            nameBox.classList.add('show');
        });

        img.addEventListener('blur', () => {
            img.classList.remove('hovered');
            nameBox.classList.remove('show');
        });
    });
})();