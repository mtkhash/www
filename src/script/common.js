'use strict';
window.onload = function() {
  document.querySelector('.menu').addEventListener('click', displayMenu);
  document.querySelector('.close').addEventListener('click', closeMenu);
}

function displayMenu() {
  document.querySelector('.menu').classList.add('display-none');
  document.querySelector('.close').classList.remove('display-none');
}

function closeMenu() {
  document.querySelector('.close').classList.add('display-none');
  document.querySelector('.menu').classList.remove('display-none');
}
