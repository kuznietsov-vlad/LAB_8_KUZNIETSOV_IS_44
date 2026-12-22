// Меню на малих екранах
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

nav.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
});

// Підкреслення пункту меню, до якого доскролили
const links = document.querySelectorAll(".nav a");

function updateMenu() {
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    let current = links[0];

    links.forEach((link) => {
        const section = document.querySelector(link.hash);
        if (section.getBoundingClientRect().top <= 160) {
            current = link;
        }
    });

    if (atBottom) {
        current = links[links.length - 1];
    }

    links.forEach((link) => link.classList.toggle("active", link === current));
}

window.addEventListener("scroll", updateMenu);
updateMenu();

// Відлік до початку, 9:00 за Києвом
const START = new Date("2027-05-03T09:00:00+03:00");

function show(id, value) {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
}

function updateTimer() {
    const left = Math.max(0, Math.floor((START - Date.now()) / 1000));

    show("days", Math.floor(left / 86400));
    show("hours", Math.floor(left / 3600) % 24);
    show("minutes", Math.floor(left / 60) % 60);
    show("seconds", left % 60);
}

updateTimer();
setInterval(updateTimer, 1000);

// Перемикання днів у розкладі
const tabs = document.querySelectorAll(".tab");
const days = document.querySelectorAll(".day");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        tabs.forEach((item) => item.classList.toggle("active", item === tab));
        days.forEach((day) => {
            day.hidden = day.id !== `day-${tab.dataset.day}`;
        });
    });
});

// Купівля квитка. Це заглушка, дані нікуди не відправляються
const modal = document.getElementById("ticket-modal");
const ticketForm = document.getElementById("ticket-form");
const ticketDone = document.getElementById("ticket-done");

document.querySelectorAll(".js-buy").forEach((button) => {
    button.addEventListener("click", () => {
        ticketForm.reset();
        ticketForm.hidden = false;
        ticketDone.hidden = true;
        modal.showModal();
    });
});

ticketForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const { name, type } = Object.fromEntries(new FormData(ticketForm));
    document.getElementById("ticket-text").textContent = `${name.trim()}, ваш квиток: ${type.toLowerCase()}.`;

    ticketForm.hidden = true;
    ticketDone.hidden = false;
});

document.getElementById("modal-close").addEventListener("click", () => modal.close());
document.getElementById("done-btn").addEventListener("click", () => modal.close());
