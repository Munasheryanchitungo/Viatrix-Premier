// DOM Elements
let navbar = document.querySelector('.header .navbar');
let searchForm = document.querySelector('.header .search-form');
let loginForm = document.querySelector('.header .login-form');
let contactInfo = document.querySelector('.contact-info');
let themeBtn = document.querySelector('#theme-btn');

// Menu Button
document.querySelector('#menu-btn').onclick = () => {
   navbar.classList.toggle('active');
   searchForm.classList.remove('active');
   loginForm.classList.remove('active');
};

// Search Button
document.querySelector('#search-btn').onclick = () => {
   searchForm.classList.toggle('active');
   navbar.classList.remove('active');
   loginForm.classList.remove('active');
};

// Login Button
document.querySelector('#login-btn').onclick = () => {
   loginForm.classList.toggle('active');
   navbar.classList.remove('active');
   searchForm.classList.remove('active'); 
};

// Contact Info Button
document.querySelector('#info-btn').onclick = () => {
   contactInfo.classList.add('active');
};

// Close Contact Info
document.querySelector('#close-contact-info').onclick = () => {
   contactInfo.classList.remove('active');
};

// Dark Mode Toggle
const enableDarkMode = () => {
   document.body.setAttribute('data-theme', 'dark');
   localStorage.setItem('theme', 'dark');
   themeBtn.classList.replace('fa-moon', 'fa-sun');
};

const disableDarkMode = () => {
   document.body.removeAttribute('data-theme');
   localStorage.setItem('theme', 'light');
   themeBtn.classList.replace('fa-sun', 'fa-moon');
};

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
   enableDarkMode();
}

// Theme Button Click Handler
themeBtn.addEventListener('click', () => {
   const currentTheme = localStorage.getItem('theme');
   if (currentTheme !== 'dark') {
      enableDarkMode();
   } else {
      disableDarkMode();
   }
});

// Close All on Scroll
window.onscroll = () => {
   navbar.classList.remove('active');
   searchForm.classList.remove('active');
   loginForm.classList.remove('active');
   contactInfo.classList.remove('active');
};

// Initialize Swiper Sliders
var homeSwiper = new Swiper(".home-slider", {
   loop: true,
   grabCursor: true,
   navigation: {
     nextEl: ".swiper-button-next",
     prevEl: ".swiper-button-prev",
   },
});

var reviewsSwiper = new Swiper(".reviews-slider", {
   loop: true,
   grabCursor: true,
   spaceBetween: 20,
   breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      991: { slidesPerView: 3 },
   },
});

var blogsSwiper = new Swiper(".blogs-slider", {
   loop: true,
   grabCursor: true,
   spaceBetween: 20,
   breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      991: { slidesPerView: 3 },
   },
});

var logoSlider = new Swiper(".logo-slider", {
   loop: true,
   grabCursor: true,
   spaceBetween: 20,
   breakpoints: {
      450: { slidesPerView: 2 },
      640: { slidesPerView: 3 },
      768: { slidesPerView: 4 },
      1000: { slidesPerView: 5 },
   },
});

// Make phone numbers clickable
document.querySelectorAll('.contact-info .info p').forEach(info => {
   if (info.textContent.includes('+')) {
      const phoneNumber = info.textContent.trim().replace(/\D/g, '');
      info.innerHTML = `<a href="tel:${phoneNumber}">${info.textContent}</a>`;
   } else if (info.textContent.includes('@')) {
      info.innerHTML = `<a href="mailto:${info.textContent.trim()}">${info.textContent}</a>`;
   }
});