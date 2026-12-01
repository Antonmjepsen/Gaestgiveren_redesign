// Open and close the mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('nav');

menuButton.addEventListener('click', function () {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Luk menu' : 'Åbn menu');
  menuButton.textContent = isOpen ? '✕' : '☰';
});

// Close the menu when a link is clicked
navigation.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Åbn menu');
    menuButton.textContent = '☰';
  });
});
