// Accessible dashboard dialog controls
const dialog = document.getElementById("settingsDialog");
const openButton = document.getElementById("openSettings");
const closeButton = document.getElementById("closeSettings");

if (dialog && openButton && closeButton) {
  openButton.addEventListener("click", () => {
    dialog.showModal();
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });
}
Add accessible dashboard JavaScript
