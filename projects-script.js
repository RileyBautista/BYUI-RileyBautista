const contactMeButton = document.getElementById('contact-me-button');
const contactDialog = document.getElementById('contact-dialog');
const headerImage = document.getElementById('hero-image-projects');

const heroImages = [
    'assets/2.webp',
    'assets/3T9A1337.jpg',
    'assets/3T9A1337.webp'
];
/*
contactMeButton.addEventListener('click', () => {
    contactDialog.showModal();
});
*/
function randomHeroImage(){
    if (heroImages.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * heroImages.length);
    const selectedImage = heroImages[randomIndex];
    headerImage.src = selectedImage;

}

randomHeroImage();
/*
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
*/