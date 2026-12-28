/*=============== NAVIGATION & FOOTER ===============*/
const logo = `
  <a href="/" class="nav-logo">
    <img src="/Desktop/Lotus-new.svg" alt="" />
    <span>Shri Maha Laxmi<small>Hindu Heritage Society</small></span>
  </a>`;

const header = document.getElementById("header");
header.innerHTML = `
  <div class="container top">
    ${logo}
    <nav id="nav-menu" aria-label="Main">
      <a href="/">Home</a>
      <a href="/#event">Events</a>
      <a href="/#calendar">Calendar</a>
      <a href="/#about-us">About Us</a>
      <a href="/#priest">Pandit Ji</a>
      <a href="/#services">Services</a>
    </nav>
    <button class="button-links outline contact" data-open="visit"><svg aria-hidden="true"><use href="/Desktop/icons.svg#phone"/></svg> Contact us</button>
    <button class="menu" id="nav-toggle" aria-controls="nav-menu" aria-label="Menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>`;

if (document.querySelector(".hero")) {
  header.querySelector("nav a").setAttribute("aria-current", "page");
}

document.querySelector("footer").innerHTML = `
  <div class="container foot">
    ${logo}
    <div>
      <strong>Visit the mandir</strong>
      <a href="https://goo.gl/maps/CMY5nqvBB1fF7ebEA">370 Highway 8, Stoney Creek<br>Ontario L8G 1E9</a>
      <span>Open daily 8 AM – 8 PM</span>
    </div>
    <div>
      <strong>Contact</strong>
      <a href="tel:+19055316985">Acharya Shukla · 905-531-6985</a>
      <a href="tel:+19055180514">Mamta Rani · 905-518-0514</a>
      <a href="/connect-with-us.html">Connect with us</a>
    </div>
    <div>
      <strong>Explore</strong>
      <a href="/gallery.html">Image gallery</a>
      <a href="/past-events.html">Past events</a>
      <a href="/booking-prices.html">Hall booking</a>
    </div>
    <div>
      <strong>Connect</strong>
      <a href="https://chat.whatsapp.com/EEKx87cZnecJ22CCb3NQo1">WhatsApp</a>
      <a href="https://www.instagram.com/shrimahalaxmihhs/">Instagram</a>
      <a href="https://www.fb.com/stoneycreektemple/">Facebook</a>
    </div>
  </div>`;

const donationAnchor = document.getElementById("about-us") || document.querySelector("footer");
donationAnchor.insertAdjacentHTML("beforebegin", `
  <section id="donate" aria-labelledby="donate-title">
    <div class="container">
      <h2 id="donate-title">Support the Mandir</h2>
      <div>
        Send donations to
        <a href="mailto:donate@laxmimandir.com">donate@laxmimandir.com</a>
      </div>
      <button class="button-links purple" type="button" aria-live="polite">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="8" y="8" width="13" height="13" rx="2"/>
          <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>
        </svg>
        <span>Copy email</span>
      </button>
    </div>
  </section>`);

const copyDonationEmail = document.querySelector("#donate button");
const donationEmail = document.querySelector("#donate a");
let copyFeedbackTimer;
copyDonationEmail.addEventListener("click", async () => {
  const label = copyDonationEmail.querySelector("span");
  try {
    await navigator.clipboard.writeText(donationEmail.textContent);
    label.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(donationEmail);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = "Select and copy";
  }
  clearTimeout(copyFeedbackTimer);
  copyFeedbackTimer = setTimeout(() => (label.textContent = "Copy email"), 2500);
});

document.body.insertAdjacentHTML(
  "beforeend",
  `
  <a id="scroll-up" class="scrollup" aria-label="Back to top" href="#header" hidden><img src="/Desktop/arrow-right.svg" alt="" /></a>
  <dialog id="visit" aria-labelledby="contactTitle"><button class="x" aria-label="Close"><svg><use href="/Desktop/icons.svg#close"/></svg></button>
<div class="eyebrow">Shri Maha Laxmi Mandir</div><h2 id="contactTitle">Contact us</h2>
<p>370 Highway 8, Stoney Creek, ON L8G 1E9<br>Open daily 8 AM – 8 PM · Aarti at 7 PM</p>
<a class="line" href="tel:+19055316985"><svg><use href="/Desktop/icons.svg#phone"/></svg>Acharya Shukla <b>905-531-6985</b></a>
<a class="line" href="tel:+19055180514"><svg><use href="/Desktop/icons.svg#phone"/></svg>Mamta Rani <b>905-518-0514</b></a>
<a class="button-links purple" href="https://www.google.com/maps/dir/?api=1&amp;destination=370+Highway+8+Stoney+Creek+ON+L8G+1E9" target="_blank" rel="noopener">Get directions</a></dialog>

`,
);

/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");

function showMenu(open) {
  navToggle.setAttribute("aria-expanded", open);
  navMenu.classList.toggle("visible", open);
}
navToggle.addEventListener("click", () =>
  showMenu(!navMenu.classList.contains("visible")),
);
document.addEventListener("click", (event) => {
  if (!navToggle.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") showMenu(false);
});

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = document.getElementById("scroll-up");
window.addEventListener(
  "scroll",
  () => {
    scrollUp.hidden = window.scrollY < 550;
  },
  { passive: true },
);

/*=============== CONTACT & IMAGE POPUPS ===============*/
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () =>
    document.getElementById(button.dataset.open).showModal(),
  );
});
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".x").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialog.close();
  });
});

// Both photo viewers use these controls, including swipe on mobile.
function setupPhotoControls(parent, image, changePhoto) {
  parent
    .querySelector(".prev")
    .addEventListener("click", () => changePhoto(-1));
  parent.querySelector(".next").addEventListener("click", () => changePhoto(1));
  parent.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") changePhoto(-1);
    if (event.key === "ArrowRight") changePhoto(1);
  });
  let start;
  image.addEventListener(
    "touchstart",
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    },
    { passive: true },
  );
  image.addEventListener(
    "touchend",
    (event) => {
      if (!start || event.touches.length) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (event.cancelable) event.preventDefault();
        changePhoto(dx < 0 ? 1 : -1);
      }
      start = null;
    },
    { passive: false },
  );
}
