// Mobile navigation
const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', function () {
  const isOpen = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', isOpen);
});
links.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});
// Show the photograph when profile.jpg is available.
const photo = document.getElementById('photo');
function showPhoto() {
  photo.hidden = false;
  document.getElementById('placeholder').hidden = true;
}
photo.addEventListener('load', showPhoto);
if (photo.complete && photo.naturalWidth > 0) showPhoto();
// Keep the footer year up to date.
document.getElementById('year').textContent = new Date().getFullYear();
// Open a contact email draft using the visitor's email app.
document.getElementById('contact-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  const body = 'From: ' + name + '\nEmail: ' + email + '\n\n' + message;
  window.location.href = 'mailto:namankr.0077@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry') + '&body=' + encodeURIComponent(body);
});
