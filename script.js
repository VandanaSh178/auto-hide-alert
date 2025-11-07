const alertBox = document.getElementById("alertBox");
const showAlertBtn = document.getElementById("showAlert");

showAlertBtn.addEventListener("click", () => {
  // Show alert
  alertBox.classList.remove("hidden");

  // Hide after 3 seconds
  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 3000);
});
