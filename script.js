const SUPABASE_URL = "https://hzbysqqozgngqzjbbopk.supabase.co";
const SUPABASE_KEY = "sb_publishable_Izcah09cOzTZ6LL1dh0b6w_ICGr8jM0";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function showMessage() {
    alert("Welcome to Faruk's World!");
}
function toggleTheme() {
    document.body.classList.toggle("light-mode");
}
function toggleMenu() {
    document.querySelector("nav").classList.toggle("mobile-menu");
}

window.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll("nav a").forEach(function(link) {
        link.onclick = function() {
            document.querySelector("nav").classList.remove("mobile-menu");
        };
    });
});
function closeMenu() {
    document.querySelector("nav").classList.remove("mobile-menu");
}
window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    setTimeout(function() {
        loader.classList.add("hide");

        setTimeout(function() {
            loader.style.display = "none";
        }, 800);

    }, 1500);
});
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

document.querySelectorAll(".reveal").forEach(function(section) {
    observer.observe(section);
});
const typingText = [
    "Future Entrepreneur",
    "Technology Learner",
    "Dream Builder",
    "Future Innovator"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    if (charIndex < typingText[textIndex].length) {
        typingElement.textContent += typingText[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(function() {
            typingElement.textContent = "";
            charIndex = 0;
            textIndex = (textIndex + 1) % typingText.length;
            typeEffect();
        }, 1500);
    }
}

typeEffect();
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.getAttribute("data-target"));
            let current = 0;

            const timer = setInterval(function() {
                current++;

                counter.textContent = current;

                if (current >= target) {
                    clearInterval(timer);
                }
            }, 300);

            counterObserver.unobserve(counter);
        }
    });
});

counters.forEach(function(counter) {
    counterObserver.observe(counter);
});
const navSections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contact"
);

const navLinks = document.querySelectorAll("nav a[href^='#']");

window.addEventListener("scroll", function() {
    let current = "";

    navSections.forEach(function(section) {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const status = document.getElementById("formStatus");

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    status.textContent = "Sending...";

    const { error } = await supabaseClient
        .from("messages")
        .insert([{ name, email, message }]);

    if (error) {
        status.textContent = "Message could not be sent. Please try again.";
        console.error(error);
        return;
    }

    status.textContent = "Thank you! Your message has been sent.";
    contactForm.reset();
});


