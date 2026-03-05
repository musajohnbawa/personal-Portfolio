import { projects } from './data.js';

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    hamburger.classList.toggle('toggle');
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behaviour: 'smooth'
        });
    });
});

const projectsContainer = document.getElementById('projects-container');

projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';

    projectCard.innerHTML = `
    <img src="${project.image}" alt="${project.name}">
    <h2>${project.name}</h2>
    <p>${project.description}</p> 
    <a href="${project.link}" target="_blank" rel="noopener noreferrer">view project</a>
    `;

    projectsContainer.appendChild(projectCard);
});

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new formData(contactForm);
    const data = Object.fromEntries(formData);
});

