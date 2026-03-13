function toggleMenu() {
    const menu = document.getElementById("menu");
    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}

function openLightbox(src) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = src;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}
 // REGISTER
async function register() {
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Account created successfully!");
    } catch (error) {
        alert(error.message);
    }
}

// LOGIN
async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login successful!");
    } catch (error) {
        alert(error.message);
    }
}

// BOOKING SUBMIT
document.querySelector(".booking form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = {
        name: this[0].value,
        email: this[1].value,
        phone: this[2].value,
        service: this[3].value,
        date: this[4].value,
        message: this[5].value
    };

    try {
        await addDoc(collection(db, "bookings"), formData);
        alert("Booking submitted successfully!");
        this.reset();
    } catch (error) {
        alert("Error submitting booking");
    }
});