
// RESERVATION FORM

const reservationForm = document.querySelector("#reservation-form");
const bookingDate = document.querySelector("#booking-date");
const reservationMessage = document.querySelector("#reservation-message");

// Prevent customers from selecting a past date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Handle form submission
reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(reservationForm);

    const name = formData.get("name");
    const date = formData.get("date");
    const time = formData.get("time");
    const guests = formData.get("guests");

    reservationMessage.textContent =
        `Thanks, ${name}! Your request for ${guests} guest(s) ` +
        `on ${date} at ${time} has been received as a demo. ` +
        `No booking has been sent or confirmed.`;

    reservationMessage.style.display = "block";

    reservationForm.reset();

    bookingDate.min = localToday;
});
