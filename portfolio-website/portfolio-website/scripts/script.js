
console.log("Portfolio loaded successfully!");

// Click images → toggle style
const projectImages = document.querySelectorAll('.project-card img');

projectImages.forEach(img => {
  img.addEventListener('click', () => {
    img.classList.toggle('clicked');
  });
});

// Dropdown menu
const dropdown = document.querySelector('.dropbtn');
if (dropdown) {
  dropdown.addEventListener('click', () => {
    const content = document.querySelector('.dropdown-content');
    if (content) {
      content.classList.toggle('show');
    }
  });
}

// Dark mode toggle
const toggleBtn = document.getElementById('darkModeToggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
}
