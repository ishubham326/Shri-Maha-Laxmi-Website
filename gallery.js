/*=============== IMAGE GALLERY ===============*/
// These files live in /Desktop/murtis.
const imgs = [
  ["radhaKrishn.webp", "Radha Krishna"],
  ["laxmi.webp", "Maha Laxmi Maa"],
  ["shivParvati.webp", "Shiv Parvati"],
  ["ganesh.webp", "Ganesh Ji"],
  ["shivling.webp", "Shivling"],
  ["hanuman.webp", "Hanuman Ji"],
  ["durga.webp", "Durga Maa"],
  ["kargan.webp", "Shiv Parivar"],
  ["laxmiNarayan.webp", "Laxmi Narayan"],
  ["gopal.webp", "Gopal Ji"],
  ["narayanlaxmi.webp", "Narayan and Laxmi Maa"],
  ["nav.webp", "Navgraha"],
  ["shani.webp", "Shani Dev"],
  ["ramDarbar.webp", "Ram Darbar"],
  ["sai.webp", "Sai Baba"],
  ["saraswati.webp", "Saraswati Maa"],
  ["shiv2.webp", "Shivling"],
  ["surya.webp", "Surya Dev"],
  ["balak.webp", "Baba Balak Nath Ji"],
  ["left1.webp", "Mandir darshan"],
  ["right1.webp", "Mandir darshan"],
  ["left.webp", "Mandir darshan"],
  ["right.webp", "Mandir darshan"],
];
const imageGallery = document.getElementById("imageGallery");
if (imageGallery) {
  imgs.forEach(([file, name]) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    image.dataset.full = "/Desktop/murtis/" + file;
    image.alt = name;
    image.loading = "lazy";
    image.src = "/Desktop/murtis/preview/" + file;
    button.append(image);
    imageGallery.append(button);
  });
}

/*=============== PAST INVITATIONS ===============*/
const yearSelect = document.getElementById("archive-year");
if (yearSelect) {
  document.querySelectorAll(".past-events-section h2").forEach((year) => {
    yearSelect.add(new Option(year.textContent, year.id));
  });
  yearSelect.addEventListener("change", () => {
    if (yearSelect.value) location.hash = yearSelect.value;
    yearSelect.value = "";
  });
}

// Keep the simple <img> entries in past-events.html keyboard accessible.
document.querySelectorAll(".past-events-grid img").forEach((image) => {
  const button = document.createElement("button");
  image.replaceWith(button);
  button.append(image);
});

/*=============== FULL SIZE IMAGE ===============*/
const viewer = document.getElementById("photo");
const viewerImage = viewer.querySelector("img");
const buttons = document.querySelectorAll(
  ".past-events-grid button, #imageGallery button, .panorama",
);
let currentPhoto = 0;
function changePhoto(step) {
  currentPhoto = (currentPhoto + step + buttons.length) % buttons.length;
  const original = buttons[currentPhoto].querySelector("img");
  viewerImage.src = original.dataset.full || original.src;
  viewerImage.alt = original.alt;
  viewer.querySelector("strong").textContent = original.alt;
}
buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    currentPhoto = index;
    changePhoto(0);
    viewer.showModal();
  });
});
setupPhotoControls(viewer, viewerImage, changePhoto);
