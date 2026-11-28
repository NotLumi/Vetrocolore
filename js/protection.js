const protectedProductImageSelector =
  ".product-visual img, .hero-slide img, .detail-main-image img, .detail-thumbnail img";

function preventProductImageAction(event) {
  if (
    event.target instanceof Element &&
    event.target.closest(protectedProductImageSelector)
  ) {
    event.preventDefault();
  }
}

// Keep these restrictions on product images only; surrounding buttons stay interactive.
document.addEventListener("contextmenu", preventProductImageAction);
document.addEventListener("dragstart", preventProductImageAction);

