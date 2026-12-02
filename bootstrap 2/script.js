const productModal = document.getElementById("productModal");

productModal.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;

  if (!trigger) {
    return;
  }

  document.getElementById("productModalTitle").textContent = trigger.dataset.name;
  document.getElementById("modalProductPrice").textContent = trigger.dataset.price;
  document.getElementById("modalProductDescription").textContent = trigger.dataset.description;

  const image = document.getElementById("modalProductImage");
  image.src = trigger.dataset.image;
  image.alt = trigger.dataset.imageAlt || trigger.dataset.name;
  image.classList.toggle("modal-product-image-contain", trigger.dataset.imageFit === "contain");
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
