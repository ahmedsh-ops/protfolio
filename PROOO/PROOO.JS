const dot = document.getElementById("dot");

window.addEventListener("mousemove", function (event) {
    const x = event.clientX;
    const y = event.clientY;
    dot.style.transform = `translate(${x - 6}px, ${y - 6}px)`;
});

loding = document.getElementById('loding');
home = document.getElementById('web');

setTimeout(function zoom() {
    loding.style.height = '0vh';
    loding.style.animation = `10s ease`;
    home.style.display = 'block';
}, 2000);

let nav = document.getElementById('nav');
setInterval(function ggg() {
    nav.style.transform = `translateY(0%)`
    nav.style.animationDelay = '0.3s'
}, 20)
function updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        time.textContent = `${hours} : ${minutes}`;
    }

    setInterval(updateTime, 1000);
    updateTime();
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll("#nav-links a");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

navItems.forEach(item => {
    item.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const btn = this.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = "SENDING...";

        const payload = {
            access_key: "325490df-2d1d-48b5-8284-75e59471cf03",
            name: this.elements["name"].value.trim(),
            email: this.elements["email"].value.trim(),
            message: this.elements["message"].value.trim(),
            subject: "New message from your portfolio",
            from_name: "Portfolio",
            botcheck: false
        };

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(payload)
        })
            .then(response => response.json())
            .then(data => {
                if (!data.success) {
                    throw new Error(data.message || "Web3Forms rejected the message");
                }
                alert("Message sent successfully!");
                contactForm.reset();
            })
            .catch(error => {
                console.log(error);
                window.location.href = "mailto:a.sherif.student@gmail.com"
                    + "?subject=" + encodeURIComponent("New message from your portfolio")
                    + "&body=" + encodeURIComponent(payload.name + " (" + payload.email + ")\n\n" + payload.message);
            })
            .finally(() => {
                btn.textContent = originalText;
            });
    });
}

function raf(time) {
    if (typeof lenis !== "undefined" && lenis) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
}

requestAnimationFrame(raf);