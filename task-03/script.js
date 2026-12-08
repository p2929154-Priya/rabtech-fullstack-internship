// Accessible dashboard dialog controls
const dialog = document.getElementById("settingsDialog");
const openButton = document.getElementById("openDialog");
const closeButton = document.getElementById("closeDialog");

if (dialog && openButton && closeButton) {
  openButton.addEventListener("click", () => {
    dialog.showModal();
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });
}
Fix dashboard dialog controls
