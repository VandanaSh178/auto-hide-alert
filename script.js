const alertBox = document.getElementById("alertBox");
const showAlertBtn = document.getElementById("showAlert");

let hideTimer = null;

function hideAlert() {
  alertBox.classList.add("hidden");
  alertBox.setAttribute("aria-hidden", "true");
  hideTimer = null;
}

function showAlert() {
  // Restart the countdown if the alert is triggered repeatedly.
  if (hideTimer !== null) {
    clearTimeout(hideTimer);
  }

  alertBox.classList.remove("hidden");
  alertBox.setAttribute("aria-hidden", "false");
  hideTimer = setTimeout(hideAlert, 3000);
}

showAlertBtn.addEventListener("click", showAlert);
