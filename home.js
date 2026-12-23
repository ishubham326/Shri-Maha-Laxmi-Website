/*=============== UPCOMING EVENT ===============*/
const flyer = document.getElementById("flyer");
const enlargedPoster = document.querySelector("#invite img");
enlargedPoster.src = flyer.src;
enlargedPoster.alt = flyer.alt;
document
  .querySelector(".poster")
  .setAttribute("aria-label", "Enlarge poster · " + flyer.alt);
document
  .querySelectorAll("[data-poster-link]")
  .forEach((link) => (link.href = flyer.src));

/*=============== ABOUT US PHOTO STACK ===============*/
const photos = [
  ["laxmi.jpg", "Maha Laxmi Maa"],
  ["ganesh.jpg", "Ganesh Ji"],
  ["shivParvati.jpg", "Shiv Parvati"],
  ["radhaKrishn.jpg", "Radha Krishna"],
  ["durga.jpg", "Durga Maa"],
  ["all.jpg", "All murtis"],
];
const album = document.querySelector(".album");
const viewer = document.getElementById("photo");
const stack = album.querySelector(".stack");
const dots = album.querySelector(".dots");
dots.innerHTML = "<i></i>".repeat(photos.length);
let currentPhoto = 0;
function photoPath(index) {
  return (
    "/Desktop/murtis/" + photos[(index + photos.length) % photos.length][0]
  );
}
function changePhoto(step) {
  currentPhoto = (currentPhoto + step + photos.length) % photos.length;
  const name = photos[currentPhoto][1];
  album.querySelector(".back-left").src = photoPath(currentPhoto - 1);
  album.querySelector(".back-right").src = photoPath(currentPhoto + 1);
  album.querySelector(".front").src = viewer.querySelector("img").src =
    photoPath(currentPhoto);
  album.querySelector(".front").alt = viewer.querySelector("img").alt = name;
  stack.setAttribute("aria-label", "Enlarge photo of " + name);
  viewer.querySelector("strong").textContent = album.querySelector(
    "strong",
  ).textContent = name;
  dots
    .querySelectorAll("i")
    .forEach((dot, i) => dot.classList.toggle("active", currentPhoto === i));
}
changePhoto(0);
setupPhotoControls(album, stack, changePhoto);
setupPhotoControls(viewer, viewer.querySelector("img"), changePhoto);
