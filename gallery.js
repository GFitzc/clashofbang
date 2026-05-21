const filterBtns = document.querySelectorAll('.gallery-option button');
const galleryCards = document.querySelectorAll('.gallery-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active-btn'));
        btn.classList.add('active-btn');
        let filter = btn.textContent.trim().toLowerCase();
        if (filter === 'special artworks'){
            filter = 'special-artworks';
        }
        galleryCards.forEach(card =>{
            const match = filter === 'all' || card.classList.contains(filter);
            card.style.display = match ? 'block' : 'none';
        });
    });
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});