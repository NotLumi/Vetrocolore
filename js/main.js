// IMPORTANTE: poné el número con código de país, solo números. Argentina: 549 + código de área + número.
// Ejemplo ficticio: "54911XXXXXXXX". No publiques la web hasta configurarlo.
const WHATSAPP_NUMBER = "5491145260854";
// Escribí el usuario de Instagram sin @, por ejemplo: "vetrocolore".
const INSTAGRAM_USERNAME = "vetro.colore";
let cart = [];
let productSearchQuery = "";
let activeFilters = { category: [], theme: [] };
let draftFilters = { category: [], theme: [] };
let currentProductId = null;
let currentProductImages = [];
let shareToastTimeout = null;
let heroSlides = [];
let heroSlideIndex = 0;
let heroAutoplay = null;
const money = (n) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function renderHeroCarousel() {
  const availableSlides = products
    .filter((product) => getProductImages(product).length)
    .map((product) => ({
      product,
      image: product.carouselImage || `images/products/hero/product-${product.id}.jpg`,
      fallbackImage: getProductImages(product)[0],
    }));
  for (let index = availableSlides.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [availableSlides[index], availableSlides[randomIndex]] = [
      availableSlides[randomIndex],
      availableSlides[index],
    ];
  }
  heroSlides = availableSlides.slice(0, 4);

  const track = document.getElementById("hero-carousel-track");
  const dots = document.getElementById("hero-carousel-dots");
  if (!heroSlides.length) {
    document.getElementById("hero-carousel").hidden = true;
    return;
  }

  track.innerHTML = heroSlides
    .map(
      ({ product, image, fallbackImage }, index) => `
        <button
          class="hero-slide${index === 0 ? " active" : ""}"
          type="button"
          aria-label="Ver ${product.name}"
          onclick="openProductDetails(${product.id})"
        >
          <img
            src="${image}"
            alt="${product.name}"
            style="object-fit: ${product.heroFit || "contain"}"
            loading="${index === 0 ? "eager" : "lazy"}"
            draggable="false"
            data-fallback-src="${fallbackImage}"
          >
          <span class="product-image-watermark" aria-hidden="true">Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore</span>
        </button>`,
    )
    .join("");
  track.querySelectorAll(".hero-slide img").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        const fallbackImage = image.dataset.fallbackSrc;
        if (!fallbackImage) return;
        console.warn(`No se pudo cargar ${image.getAttribute("src")}; se usará la foto optimizada del producto.`);
        image.src = fallbackImage;
      },
      { once: true },
    );
  });
  dots.innerHTML = heroSlides
    .map(
      ({ product }, index) => `
        <button
          class="carousel-dot${index === 0 ? " active" : ""}"
          type="button"
          aria-label="Mostrar foto ${index + 1}: ${product.name}"
          aria-current="${index === 0 ? "true" : "false"}"
          onclick="selectHeroSlide(${index})"
        ></button>`,
    )
    .join("");

  updateHeroCarousel();
  const carousel = document.getElementById("hero-carousel");
  carousel.addEventListener("mouseenter", stopHeroAutoplay);
  carousel.addEventListener("mouseleave", startHeroAutoplay);
  carousel.addEventListener("focusin", stopHeroAutoplay);
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) startHeroAutoplay();
  });
  startHeroAutoplay();
}

function updateHeroCarousel() {
  const viewport = document.querySelector(".hero-carousel-viewport");
  const track = document.getElementById("hero-carousel-track");
  const slides = track.querySelectorAll(".hero-slide");
  const activeSlide = slides[heroSlideIndex];
  if (!activeSlide) return;

  const offset = (viewport.clientWidth - activeSlide.offsetWidth) / 2 - activeSlide.offsetLeft;
  track.style.transform = `translateX(${offset}px)`;
  slides.forEach((slide, index) => slide.classList.toggle("active", index === heroSlideIndex));
  const activeProduct = heroSlides[heroSlideIndex].product;
  document.getElementById("hero-product-name").textContent = activeProduct.name;
  document.getElementById("hero-product-price").textContent = money(activeProduct.price);
  activeSlide.setAttribute("aria-label", `Ver ${activeProduct.name}`);
  activeSlide.querySelector("img").alt = activeProduct.name;
  document.querySelectorAll(".carousel-dot").forEach((dot, index) => {
    const active = index === heroSlideIndex;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-current", active);
    dot.setAttribute(
      "aria-label",
      `Mostrar foto ${index + 1}: ${heroSlides[index].product.name}`,
    );
  });
}

function selectHeroSlide(index) {
  if (!heroSlides.length) return;
  heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
  updateHeroCarousel();
  startHeroAutoplay();
}

function moveHeroCarousel(direction) {
  selectHeroSlide(heroSlideIndex + direction);
}

function stopHeroAutoplay() {
  clearInterval(heroAutoplay);
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  if (
    heroSlides.length < 2 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  heroAutoplay = setInterval(() => {
    heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
    updateHeroCarousel();
  }, 4000);
}

function openProductDetails(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  currentProductId = id;
  document.getElementById("detail-share").dataset.productId = String(id);
  currentProductImages = getProductImages(product);
  updateProductDetails(product);
  document.getElementById("detail-quantity").value = 1;
  renderProductGallery(product);
  document.getElementById("product-dialog").showModal();
}

function updateProductDetails(product) {
  document.getElementById("detail-category").textContent = product.category;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-description").textContent = product.desc;
  const capacity = document.getElementById("detail-capacity");
  capacity.textContent = product.capacity ? `Capacidad: ${product.capacity}` : "";
  capacity.hidden = !product.capacity;
  document.getElementById("detail-price").textContent = money(product.price);
}

function renderProductGallery(product) {
  const mainImage = document.getElementById("detail-main-image");
  const thumbnails = document.getElementById("detail-thumbnails");
  mainImage.style.background = product.color;

  if (!currentProductImages.length) {
    mainImage.innerHTML = `<span class="detail-placeholder">${product.emoji || "📦"}</span>`;
    thumbnails.innerHTML = "";
    return;
  }

  thumbnails.innerHTML = currentProductImages
    .map(
      (image, index) => `
        <button
          class="detail-thumbnail${index === 0 ? " active" : ""}"
          type="button"
          data-image-index="${index}"
          aria-label="Ver foto ${index + 1} de ${product.name}"
          aria-pressed="${index === 0}"
        >
          <img src="${image}" alt="" loading="lazy" draggable="false">
          <span class="product-image-watermark" aria-hidden="true">Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore</span>
        </button>`,
    )
    .join("");
  showProductImage(0);
}

function showProductImage(index) {
  const image = currentProductImages[index];
  if (!image) return;

  const product = products.find((item) => item.id === currentProductId);
  document.getElementById("detail-main-image").innerHTML =
    `<img src="${image}" alt="Foto ${index + 1} de ${product.name}" draggable="false">
     <span class="product-image-watermark" aria-hidden="true">Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore</span>`;
  document.querySelectorAll(".detail-thumbnail").forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
}

function closeProductDetails() {
  document.getElementById("product-dialog").close();
}

function addCurrentProductToCart() {
  const quantity = Math.max(
    1,
    Number.parseInt(document.getElementById("detail-quantity").value, 10) || 1,
  );
  addToCart(currentProductId, quantity);
  closeProductDetails();
}

document.getElementById("detail-add").addEventListener("click", addCurrentProductToCart);
document.querySelectorAll('[data-share-action="native"]').forEach((button) => {
  button.hidden = typeof navigator.share !== "function";
});
document.addEventListener("click", handleProductShareClick);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProductShareMenus(true);
});
document.getElementById("product-dialog").addEventListener("close", () => {
  closeProductShareMenus();
});
document.getElementById("detail-thumbnails").addEventListener("click", (event) => {
  const thumbnail = event.target.closest("button[data-image-index]");
  if (thumbnail) showProductImage(Number(thumbnail.dataset.imageIndex));
});
document.getElementById("product-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeProductDetails();
});

document.getElementById("open-product-filters").addEventListener("click", () => {
  draftFilters = copyFilters(activeFilters);
  renderFilterOptions();
  document.getElementById("product-filter-dialog").showModal();
});

document.getElementById("filter-options").addEventListener("change", (event) => {
  const checkbox = event.target.closest("input[data-filter-key]");
  if (!checkbox) return;

  const values = draftFilters[checkbox.dataset.filterKey];
  if (checkbox.checked && !values.includes(checkbox.value)) values.push(checkbox.value);
  if (!checkbox.checked) {
    draftFilters[checkbox.dataset.filterKey] = values.filter((value) => value !== checkbox.value);
  }
});

document.getElementById("apply-product-filters").addEventListener("click", applyProductFilters);
document.getElementById("clear-product-filters").addEventListener("click", clearProductFilters);
document.getElementById("close-product-filters").addEventListener("click", () => {
  document.getElementById("product-filter-dialog").close();
});
document.getElementById("product-filter-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

function getProductShareUrl(product) {
  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
    throw new Error(
      "Para compartir, abrí la tienda desde su URL publicada (HTTPS); un archivo local no se puede abrir desde otros dispositivos."
    );
  }

  const url = new URL(window.location.href);
  url.hash = "";
  url.searchParams.set("producto", String(product.id));
  return url.toString();
}

function showShareToast(message) {
  const toast = document.getElementById("detail-share-toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(shareToastTimeout);
  shareToastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 2500);
}

function closeProductShareMenus(restoreFocus = false) {
  document.querySelectorAll(".product-share-menu:not([hidden])").forEach((menu) => {
    menu.hidden = true;
    const toggle = menu.parentElement.querySelector("[data-share-toggle]");
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle.focus();
  });
}

async function copyProductLink(link) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(link);
      return;
    } catch (error) {
      console.warn("No se pudo usar el portapapeles del navegador; se probará el método alternativo.", error);
    }
  }

  if (typeof document.execCommand !== "function") {
    throw new Error("Este navegador no permite copiar al portapapeles.");
  }

  const input = document.createElement("textarea");
  input.value = link;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  let copied = false;
  try {
    input.select();
    copied = document.execCommand("copy");
  } finally {
    input.remove();
  }
  if (!copied) throw new Error("El navegador rechazó la copia del enlace.");
}

async function handleProductShareClick(event) {
  if (!(event.target instanceof Element)) return;

  const toggle = event.target.closest("[data-share-toggle]");
  if (toggle) {
    const menu = toggle.parentElement.querySelector(".product-share-menu");
    if (!menu) return;

    const shouldOpen = menu.hidden;
    closeProductShareMenus();
    menu.hidden = !shouldOpen;
    toggle.setAttribute("aria-expanded", String(shouldOpen));
    return;
  }

  const actionButton = event.target.closest("[data-share-action]");
  if (actionButton) {
    const shareControl = actionButton.closest(".product-share");
    const productId = Number(shareControl && shareControl.dataset.productId);
    const product = products.find((item) => item.id === productId);
    closeProductShareMenus();

    if (!product) {
      console.error("No se encontró el producto seleccionado para compartir.", productId);
      showShareToast("No se pudo encontrar este producto.");
      return;
    }

    let link;
    try {
      link = getProductShareUrl(product);
    } catch (error) {
      console.error(error);
      showShareToast(error.message);
      return;
    }

    if (actionButton.dataset.shareAction === "whatsapp") {
      const message = `${product.name}: ${link}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      return;
    }

    if (actionButton.dataset.shareAction === "copy") {
      try {
        await copyProductLink(link);
        showShareToast("Enlace copiado.");
      } catch (error) {
        console.error("No se pudo copiar el enlace del producto.", error);
        showShareToast("No se pudo copiar el enlace. Revisá los permisos del navegador.");
      }
      return;
    }

    if (actionButton.dataset.shareAction === "native") {
      if (typeof navigator.share !== "function") {
        showShareToast("El menú nativo no está disponible en este navegador.");
        return;
      }

      try {
        await navigator.share({ title: product.name, text: product.name, url: link });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("No se pudo abrir el menú nativo para compartir.", error);
          showShareToast("No se pudo abrir el menú para compartir.");
        }
      }
      return;
    }
  }

  if (!event.target.closest(".product-share")) closeProductShareMenus();
}

function openProductFromUrl() {
  const productId = new URLSearchParams(window.location.search).get("producto");
  if (productId === null) return;

  const product = products.find((item) => String(item.id) === productId);
  if (!product) {
    console.warn(`No existe un producto con el identificador compartido "${productId}".`);
    return;
  }

  openProductDetails(product.id);
}

document
  .getElementById("product-search-input")
  .addEventListener("input", (event) => {
    productSearchQuery = event.currentTarget.value.trim();
    renderProducts();
  });

function addToCart(id, quantity = 1) {
  const item = cart.find((product) => product.id === id);
  if (item) item.qty += quantity;
  else cart.push({ id, qty: quantity });

  renderCart();
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}

function changeQty(id, delta) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((product) => product.id !== id);
  renderCart();
}

function renderCart() {
  document.getElementById("cart-count").textContent = cart.reduce(
    (sum, item) => sum + item.qty,
    0,
  );
  document.getElementById("cart-items").innerHTML = cart.length
    ? cart
        .map((item) => {
          const product = products.find((entry) => entry.id === item.id);
          return `
            <div class="cart-line">
              <div>
                <strong>${escapeHtml(product.name)}</strong>
                <div>${money(product.price)} c/u</div>
                <div class="qty">
                  <button onclick="changeQty(${product.id}, -1)">−</button>
                  <span>${item.qty}</span>
                  <button onclick="changeQty(${product.id}, 1)">+</button>
                </div>
              </div>
              <strong>${money(product.price * item.qty)}</strong>
            </div>`;
        })
        .join("")
    : "<p>Tu carrito está vacío. ¡Agregá algo que te guste!</p>";
  document.getElementById("cart-total").textContent = money(
    cart.reduce(
      (sum, item) =>
        sum + products.find((product) => product.id === item.id).price * item.qty,
      0,
    ),
  );
}

function toggleCart(open) {
  document.getElementById("cart-panel").classList.toggle("open", open);
}

function checkout() {
  if (!cart.length) {
    alert("Tu carrito está vacío.");
    return;
  }

  if (!WHATSAPP_NUMBER) {
    alert(
      "¡La tienda ya funciona! Para activar los pedidos, editá el archivo y completá WHATSAPP_NUMBER con el número del emprendimiento.",
    );
    return;
  }

  const lines = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      return `• ${product.name} x${item.qty}: ${money(product.price * item.qty)}`;
    })
    .join("\n");
  const total = cart.reduce(
    (sum, item) =>
      sum + products.find((product) => product.id === item.id).price * item.qty,
    0,
  );
  const message = encodeURIComponent(
    `¡Hola! Quiero consultar por este pedido de Vetro Colore:\n${lines}\n\nTotal estimado: ${money(total)}\n¿Me confirman disponibilidad y entrega?`,
  );

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
    "_blank",
    "noopener",
  );
}

document.getElementById("contact-link").addEventListener("click", (e) => {
  if (!WHATSAPP_NUMBER) {
    e.preventDefault();
    alert(
      "Para activar este botón, editá WHATSAPP_NUMBER en el archivo y agregá el número del emprendimiento.",
    );
    return;
  }

  e.currentTarget.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "¡Hola! Quería consultar por los productos Vetro Colore.",
  )}`;
});

document.getElementById("instagram-link").addEventListener("click", (e) => {
  if (!INSTAGRAM_USERNAME) {
    e.preventDefault();
    alert("Para activar Instagram, completá INSTAGRAM_USERNAME con el usuario de la cuenta, sin @.");
    return;
  }

  e.currentTarget.href = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
});

history.scrollRestoration = "manual";
window.addEventListener("pageshow", () => {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
updateFilterButton();
renderHeroCarousel();
window.addEventListener("resize", updateHeroCarousel);
renderCart();
openProductFromUrl();
