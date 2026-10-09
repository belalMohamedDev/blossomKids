const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');

const closeNavigation = () => {
    if (!menuButton || !navigation) return;

    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    navigation.classList.remove('is-open');
};

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';

        menuButton.setAttribute('aria-expanded', String(!isExpanded));
        menuButton.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
        navigation.classList.toggle('is-open', !isExpanded);
    });

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeNavigation();
    });
}

document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
        if (!item.open) return;

        document.querySelectorAll('.faq-item').forEach((otherItem) => {
            if (otherItem !== item) otherItem.open = false;
        });
    });
});

const newsletterForm = document.querySelector('#newsletter-form');
const newsletterStatus = document.querySelector('#newsletter-status');

if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        newsletterStatus.textContent = 'This preview is not connected to a mailing list, so your email was not saved.';
        newsletterStatus.classList.add('is-preview');
    });
}

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

const header = document.querySelector('.site-header');

if (header) {
    const updateHeader = () => {
        header.classList.toggle('has-scrolled', window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
}
