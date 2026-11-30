const categoryLinks = document.querySelectorAll('.dish-link');

function openCategory(fragment) {
  const category = document.getElementById(fragment.slice(1));
  if (category?.matches('details.menu-category')) {
    category.open = true;
  }
}

categoryLinks.forEach(link => {
  link.addEventListener('click', () => openCategory(link.hash));
});

window.addEventListener('hashchange', () => openCategory(window.location.hash));
openCategory(window.location.hash);
