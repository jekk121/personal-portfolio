const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Terima kasih! Pesan kamu berhasil diisi.");

    contactForm.reset();
});
