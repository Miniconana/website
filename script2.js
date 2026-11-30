
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const targetId = btn.dataset.tab;

        tabButtons.forEach((b) => {
            const isSelected = b === btn;
            b.classList.toggle('active', isSelected);
            b.setAttribute('aria-selected', String(isSelected));
        });

        tabPanels.forEach((panel) => {
            const isMatch = panel.id === targetId;
            panel.classList.toggle('active', isMatch);
            panel.hidden = !isMatch;
        });
    });
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('senderName');
        const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'there';
        formStatus.textContent = `Thanks, ${sender}! Your message draft has been recorded locally.`;
        contactForm.reset();
    });
}