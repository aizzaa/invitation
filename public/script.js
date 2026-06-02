// ====== AOS INIT ======
AOS.init({
    duration: 1000,
    once: true
});

// ====== LOADER ======
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.transition = "0.8s ease";
        setTimeout(() => loader.style.display = "none", 800);
    }, 1500);
});

// ====== ОТКРЫТИЕ ПРИГЛАШЕНИЯ ======
const openBtn = document.getElementById("openInvitation");
const invitationSection = document.querySelector(".invitation");

invitationSection.style.display = "none";

openBtn.addEventListener("click", () => {
    invitationSection.style.display = "block";
    invitationSection.scrollIntoView({ behavior: "smooth" });
});

// ====== МУЗЫКА ======
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

let isPlaying = false;

musicBtn.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
        isPlaying = false;
        musicBtn.textContent = "♫";
    } else {
        music.play();
        isPlaying = true;
        musicBtn.textContent = "⏸";
    }
});

// ====== ТАЙМЕР ======
const eventDate = new Date("2026-07-19T00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days < 10 ? "0" + days : days;
    document.getElementById("hours").textContent = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").textContent = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").textContent = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "<h3>Праздник уже начался 🎉</h3>";
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ====== RSVP ФОРМА ======
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("guestName").value;
    const count = document.getElementById("guestCount").value;
    const attendance = document.querySelector('input[name="attendance"]:checked').value;

    const data = { name, count, attendance };

    try {
        await fetch("http://localhost:3000/rsvp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        alert("Спасибо! Ответ отправлен ❤️");
        form.reset();

    } catch (err) {
        alert("Ошибка отправки 😢");
        console.log(err);
    }
});