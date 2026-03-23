import { db } from "./firebase.js";
import { 
    collection, 
    addDoc, 
    serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

document.addEventListener('DOMContentLoaded', () => {

    console.log("Firestore connected successfully ✅");

    // 🔹 Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // 🔹 Contact Form + Firestore
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            // 🔹 Validation
            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            if (message.length < 5) {
                alert("Message too short.");
                return;
            }

            try {
                // 🔹 Button loading state
                const originalText = submitBtn.innerText;
                submitBtn.innerText = "Sending...";
                submitBtn.disabled = true;

                // 🔹 Send to Firestore
                await addDoc(collection(db, "messages"), {
                    name: name,
                    email: email,
                    message: message,
                    timestamp: serverTimestamp()
                });

                alert(`Thank you, ${name}! Your message has been sent ✅`);

                contactForm.reset();

                // 🔹 Restore button
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;

            } catch (error) {
                console.error("Error adding document: ", error);
                alert("Error sending message: " + error.message);

                submitBtn.innerText = "Send Message";
                submitBtn.disabled = false;
            }
        });
    }

    // 🔹 Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');

        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
            } else {
                navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
            }
        }
    });

});
