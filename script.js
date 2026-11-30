const actionBtn = document.getElementById('actionBtn');
const jumpscareVideo = document.getElementById('jumpscareVideo');

if (actionBtn && jumpscareVideo) {
    actionBtn.addEventListener('click', () => {
        jumpscareVideo.style.display = 'block';
        jumpscareVideo.currentTime = 0;
        jumpscareVideo.play();

        jumpscareVideo.onended = () => {
            jumpscareVideo.style.display = 'none';
        };
    });
}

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
<<<<<<< Updated upstream
});

=======
});
>>>>>>> Stashed changes
