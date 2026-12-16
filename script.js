const contactMeButton = document.getElementById('contact-me-button');
const contactDialog = document.getElementById('contact-dialog');
const resumeClick = document.getElementById('resume');
const headerImage = document.getElementById('hero-image');
const container = document.querySelector('#certs');

const heroImages = [
    'assets/2.webp',
    'assets/3T9A1337.jpg',
    'assets/3T9A1337.webp'
];

contactMeButton.addEventListener('click', () => {
    contactDialog.showModal();
});

resumeClick.addEventListener('click', () => {
    redirectToResume();
});

function randomHeroImage(){
    if (heroImages.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * heroImages.length);
    const selectedImage = heroImages[randomIndex];
    headerImage.src = selectedImage;

}

randomHeroImage();

function redirectToResume(){
    window.location.href = "https://docs.google.com/document/d/1_fTHJwPwow1wdkMi_2aKyUJalGfN57sf/edit?usp=sharing&ouid=112922432098366411046&rtpof=true&sd=true";
}

const credentials = [
    {credName: 'Amateur Radio Operator | KF8BLZ', credDesc: 'Earned in 2023, this authorizes me to broadcast on allotted Technician Amateur Radio Frequencies'},
    {credName: 'OSHA 10-Hour General Industry', credDesc: 'Earned in 2026 through Excel TECC'},
    {credName: 'Adult and Pediatric First Aid/CPR/AED', credDesc: 'Earned in 2025 for completing training, issued by the American Red Cross.'}
];

credentials.forEach(function(item){
    let name = document.createElement('div');
    name.className = 'cred-card';
    
    let html = `
       <h2>${item.credName}</h2>
        <p>${item.credDesc}</p>                
    `;
    name.innerHTML = html;
    container.appendChild(name);
});