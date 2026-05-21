const carouselTrack = document.getElementById('carouselTrack')
const prevBtn = document.getElementById('prevBtn')
const nextBtn = document.getElementById('nextBtn')
const carouselDots = document.getElementById('carouselDots')

let currentIndex = 0
const slides = carouselTrack.children

const updateCarousel = () => {
    const trackWidth = carouselTrack.offsetWidth
    carouselTrack.style.transform = `translateX(-${currentIndex * trackWidth}px)`
    updateDots()
};  

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + carouselTrack.children.length) % carouselTrack.children.length
    updateCarousel()
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % carouselTrack.children.length;
    updateCarousel()
});

const updateDots = () => {
    carouselDots.innerHTML = ''
    for(let i = 0; i < carouselTrack.children.length; i++){
        const dot = document.createElement('button')
        dot.classList.add('dot')
        if(i === currentIndex) dot.classList.add('active')
        dot.addEventListener('click', () => {   
            currentIndex = i
            updateCarousel()
        });
        carouselDots.appendChild(dot);
    }
};

setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length
    updateCarousel()
}, 5000);

updateDots();

document.querySelectorAll('.favourite-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        const rotateX = (-y / rect.height) * 20
        const rotateY = (x / rect.width) * 20
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
        card.style.boxShadow = `${-rotateY}px ${rotateX}px 40px rgba(227,63,3,0.2)`
    });
    card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease'  
        card.style.transform = 'rotateX(0) rotateY(0) scale(1)'
        card.style.boxShadow = ''
    });
});

const textElement = document.getElementById('typewriter')
const originalHTML = textElement.innerHTML

const textParts = originalHTML.split('<br>');
textElement.innerHTML = ''

let partIndex = 0
let charIndex = 0

const typeEffect = () => {
    if(partIndex >= textParts.length) return

    const currentPart = textParts[partIndex]

    if(charIndex < currentPart.length){
        if (charIndex === 0 && partIndex > 0) {
            textElement.innerHTML += '<br>'
        }
        
        textElement.innerHTML += currentPart.charAt(charIndex)
        charIndex++
        setTimeout(typeEffect, 30)
    }else{
        partIndex++
        charIndex = 0
        setTimeout(typeEffect, 200)
    }
};
window.addEventListener('DOMContentLoaded', typeEffect)


const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});