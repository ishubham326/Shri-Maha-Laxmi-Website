/*=============== UPCOMING EVENTS ===============*/
// Use the same year/filename in Desktop/posters/thumb and Desktop/posters/full.
// Show invitations through the end of their expiry date in Toronto.
const upcomingEvents = [
  {
    poster: "2027/new-year-2027.png.webp",
    alt: "New Year’s Mata Ki Chowki, January 1, 2027, 3 PM to 6 PM. Preeti bhoj will be served.",
    expires: "2027-01-01",
  },
  {
    poster: "2027/weeklyshiv2027.png.webp",
    alt: "Shiv Abhishek every Monday, 6 PM to 7 PM, followed by evening aarti.",
    expires: "2027-12-31",
  },
];

function setupInvitations() {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Toronto",
  }).format(new Date());
  const active = upcomingEvents.filter((event) => event.expires >= today);
  if (!active.length) {
    document.getElementById("no-events").hidden = false;
    return;
  }

  const section = document.getElementById("event");
  const poster = section.querySelector(".poster");
  const back = section.querySelector(".poster-back");
  const flyer = poster.querySelector("img");
  const invite = document.getElementById("invite");
  const enlarged = invite.querySelector("img");
  const links = document.querySelectorAll("[data-poster-link]");
  const dots = section.querySelector(".dots");
  let index = 0;

  function showPoster(step) {
    index = (index + step + active.length) % active.length;
    const { poster: file, alt } = active[index];
    flyer.src = "/Desktop/posters/thumb/" + file;
    flyer.alt = alt;
    if (active.length > 1) {
      const next = active[(index + 1) % active.length];
      back.querySelector("img").src = "/Desktop/posters/thumb/" + next.poster;
    }
    poster.setAttribute("aria-label", "Enlarge poster · " + alt);
    links.forEach((link) => {
      link.href = "/Desktop/posters/full/" + file;
      link.hidden = false;
    });
    dots.querySelectorAll("i").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  poster.hidden = false;
  poster.addEventListener("click", () => {
    enlarged.src = links[0].href;
    enlarged.alt = flyer.alt;
  });
  dots.innerHTML = "<i></i>".repeat(active.length);
  showPoster(0);
  if (active.length === 1) return;

  section.querySelector(".slide-nav").hidden = false;
  back.hidden = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const timer = setInterval(() => {
    if (!reducedMotion.matches && !document.hidden && !invite.open &&
        !section.matches(":hover, :focus-within")) {
      showPoster(1);
    }
  }, 7000);

  function navigate(step) {
    clearInterval(timer);
    showPoster(step);
  }
  back.addEventListener("click", () => navigate(1));
  setupPhotoControls(section, poster, navigate);
}
setupInvitations();

/*=============== ABOUT US PHOTO STACK ===============*/
const photos = [
  ["laxmi.webp", "Maha Laxmi Maa"],
  ["ganesh.webp", "Ganesh Ji"],
  ["shivParvati.webp", "Shiv Parvati"],
  ["radhaKrishn.webp", "Radha Krishna"],
  ["durga.webp", "Durga Maa"],
  ["all.webp", "All murtis"],
];
const album = document.querySelector(".album");
const viewer = document.getElementById("photo");
const stack = album.querySelector(".stack");
const dots = album.querySelector(".dots");
dots.innerHTML = "<i></i>".repeat(photos.length);
let currentPhoto = 0;
function previewPath(index) {
  const file = photos[(index + photos.length) % photos.length][0];
  return "/Desktop/murtis/preview/" + file;
}
function loadFullPhoto() {
  viewer.querySelector("img").src = "/Desktop/murtis/" + photos[currentPhoto][0];
}
stack.addEventListener("click", loadFullPhoto);
function changePhoto(step) {
  currentPhoto = (currentPhoto + step + photos.length) % photos.length;
  const [file, name] = photos[currentPhoto];
  album.querySelector(".back-left").src = previewPath(currentPhoto - 1);
  album.querySelector(".back-right").src = previewPath(currentPhoto + 1);
  album.querySelector(".front").src =
    file === "laxmi.webp" ? "/Desktop/murtis/" + file : previewPath(currentPhoto);
  if (viewer.open) loadFullPhoto();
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
