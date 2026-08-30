/* ============================================
MENU MOBILE
============================================ */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

```
navMenu.classList.toggle("active");
```

});

/* ============================================
FERMER LE MENU APRÈS CLIC
============================================ */

document.querySelectorAll("#navMenu a").forEach(link => {

```
link.addEventListener("click", () => {

    navMenu.classList.remove("active");

});
```

});

/* ============================================
ANIMATION AU SCROLL
============================================ */

const elements = document.querySelectorAll(
".project-card, .skill-card, .stat, .experience-card, .timeline-item"
);

const observer = new IntersectionObserver(

```
entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

},

{
    threshold: 0.1
}
```

);

elements.forEach(element => {

```
element.style.opacity = "0";

element.style.transform = "translateY(20px)";

element.style.transition =
    "opacity 0.6s ease, transform 0.6s ease";

observer.observe(element);
```

});
