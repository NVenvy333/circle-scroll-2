const artworks = document.querySelectorAll('.artwork');
let currentAngle = 0;
let radius;

// Grab the audio element
const swooshSound = document.getElementById('swoosh-sound');
// A flag to prevent the sound from stuttering
let isSwooshPlaying = false; 

function calculateRadius() {
    radius = window.innerWidth * 0.25; 
}

function positionArtworks() {
    artworks.forEach((art, index) => {
        const angle = currentAngle + (index * 45); 
        const radians = angle * (Math.PI / 180);

        const x = Math.sin(radians) * radius;
        const y = -Math.cos(radians) * radius; 

        art.style.transform = `translate(${x}px, ${y}px)`;
    });
}

// Initial setup
calculateRadius();
positionArtworks();

// Scrolling mechanics
window.addEventListener('wheel', (event) => {
    currentAngle += event.deltaY * 0.1; 
    positionArtworks();

    // Sound logic: Play the swoosh if it isn't already playing
    if (!isSwooshPlaying) {
        // Reset the audio to the beginning just in case
        swooshSound.currentTime = 0; 
        
        // .catch() handles the error silently if the browser blocks the sound 
        // (Browsers often block audio until the user clicks somewhere on the page first)
        swooshSound.play().catch(err => console.log("Waiting for user interaction to play sound."));
        
        isSwooshPlaying = true;

        // Wait 500 milliseconds before allowing the sound to trigger again.
        // You can adjust this number based on how long your mp3 file is!
        setTimeout(() => {
            isSwooshPlaying = false;
        }, 500);
    }
});

// Resize mechanics
window.addEventListener('resize', () => {
    calculateRadius();
    positionArtworks();
});

// Click mechanics for the 3D flip
artworks.forEach(art => {
    art.addEventListener('click', () => {
        art.classList.toggle('flipped');
    });
});

/* =========================================
   FULL SCREEN SPLIT VIEW LOGIC
   ========================================= */

const readMoreBtns = document.querySelectorAll('.read-more-btn');
const fullViewModal = document.getElementById('full-view-modal');
const closeBtn = document.getElementById('close-btn');
const fullTitle = document.getElementById('full-title');
const fullDesc = document.getElementById('full-desc');
const fullImg = document.getElementById('full-img');

readMoreBtns.forEach(btn => {
    btn.addEventListener('click', (event) => {
        event.stopPropagation(); 
        
        const card = btn.closest('.artwork-inner');
        
        const titleText = card.querySelector('h3').innerText;
        const descText = card.querySelector('.hidden-desc').innerText;
        const imgSrc = card.querySelector('.artwork-front img').src;

        fullTitle.innerText = titleText;
        fullDesc.innerText = descText;
        fullImg.src = imgSrc;

        fullViewModal.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    fullViewModal.classList.remove('active');
});