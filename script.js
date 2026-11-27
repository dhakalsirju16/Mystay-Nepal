
"use strict";
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}
const checkin = document.querySelector("#checkin");
const checkout = document.querySelector("#checkout");
if (checkin && checkout) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  checkin.min = localToday;
  checkout.min = localToday;
  checkin.addEventListener("change", function () {
    checkout.min = checkin.value || localToday;
    if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
  });
}
const bookingForm = document.querySelector("#booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const start = document.querySelector("#checkin").value;
    const end = document.querySelector("#checkout").value;
    const result = document.querySelector("#form-result");
    if (!start || !end || end <= start) {
      result.textContent = "Please choose a check-out date after your check-in date.";
      return;
    }
    result.textContent = "Your sample enquiry details are complete. This demonstration form does not send or save your information. Please contact the host directly to confirm a stay.";
  });
}
