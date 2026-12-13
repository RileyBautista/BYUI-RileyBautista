const contactMeButton = document.getElementById('contact-me-button');
const contactDialog = document.getElementById('contact-dialog');

contactMeButton.addEventListener('click', () => {
    contactDialog.showModal();
});

