document.getElementById("ticket_form").addEventListener("submit", function (e) {
  e.preventDefault();

  fetch("/registro", {
    method: "POST",
    body: new FormData(this),
  })
    .then(() => AlertSubmit())
    .catch(() => alert("Ticket salvo!"));
});
