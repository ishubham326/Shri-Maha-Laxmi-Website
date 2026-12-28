/*=============== IMAGE GALLERY ===============*/
// These files live in /Desktop/murtis.
const imgs = [
  ["radhaKrishn.jpg", "Radha Krishna"],
  ["laxmi.jpg", "Maha Laxmi Maa"],
  ["shivParvati.jpg", "Shiv Parvati"],
  ["ganesh.jpg", "Ganesh Ji"],
  ["shivling.jpg", "Shivling"],
  ["hanuman.jpg", "Hanuman Ji"],
  ["durga.jpg", "Durga Maa"],
  ["kargan.jpg", "Shiv Parivar"],
  ["laxmiNarayan.jpg", "Laxmi Narayan"],
  ["gopal.jpg", "Gopal Ji"],
  ["narayanlaxmi.jpg", "Narayan and Laxmi Maa"],
  ["nav.jpg", "Navgraha"],
  ["shani.jpg", "Shani Dev"],
  ["ramDarbar.jpg", "Ram Darbar"],
  ["sai.jpg", "Sai Baba"],
  ["saraswati.jpg", "Saraswati Maa"],
  ["shiv2.jpg", "Shivling"],
  ["surya.jpg", "Surya Dev"],
  ["balak.jpg", "Baba Balak Nath Ji"],
  ["left1.jpg", "Mandir darshan"],
  ["right1.jpg", "Mandir darshan"],
  ["left.jpg", "Mandir darshan"],
  ["right.jpg", "Mandir darshan"],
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
