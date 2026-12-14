
const phoneNumber = "923XXXXXXXXX";

const message = "Assalamualaikum! Mujhe permitted cotton thread collection ki details chahiye.";

const whatsappLink =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

document.querySelectorAll(
    "#contactButton, #floatingWhatsApp, .order-btn"
).forEach(button => {
    button.href = whatsappLink;
    button.target = "_blank";
    button.rel = "noopener";
});

console.log("Basant Threads Website Ready!");
