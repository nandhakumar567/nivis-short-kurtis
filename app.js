(() => {
  const STORAGE_KEY = "nivis_short_kurtis_bag_v1";

  const state = {
    activeCategory: "All",
    searchQuery: "",
    selectedSizes: {},
    bag: loadBag(),
  };

  const els = {
    announcementBar: document.getElementById("announcement-bar"),
    brandName: document.getElementById("brand-name"),
    brandTagline: document.getElementById("brand-tagline"),
    footerBrand: document.getElementById("footer-brand"),
    instagramLink: document.getElementById("instagram-link"),
    instagramHandle: document.getElementById("instagram-handle"),
    footerInsta: document.getElementById("footer-insta"),
    categoryTabs: document.getElementById("category-tabs"),
    searchInput: document.getElementById("search-input"),
    productGrid: document.getElementById("product-grid"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    bagCount: document.getElementById("bag-count"),
    openBagBtn: document.getElementById("open-bag-btn"),
    closeBagBtn: document.getElementById("close-bag-btn"),
    bagDrawer: document.getElementById("bag-drawer"),
    bagBackdrop: document.getElementById("bag-backdrop"),
    bagItemsContainer: document.getElementById("bag-items-container"),
    bagEmpty: document.getElementById("bag-empty"),
    bagBrowseBtn: document.getElementById("bag-browse-btn"),
    checkoutForm: document.getElementById("checkout-form"),
    bagTotalPrice: document.getElementById("bag-total-price"),
    customerName: document.getElementById("customer-name"),
    customerPhone: document.getElementById("customer-phone"),
    customerAddress: document.getElementById("customer-address"),
    customerNote: document.getElementById("customer-note"),
    formError: document.getElementById("form-error"),
    copyOrderBtn: document.getElementById("copy-order-btn"),
    heroWhatsappBtn: document.getElementById("hero-whatsapp-btn"),
    footerWhatsappBtn: document.getElementById("footer-whatsapp-btn"),
    mobileBagBar: document.getElementById("mobile-bag-bar"),
    mobileBagSummary: document.getElementById("mobile-bag-summary"),
    mobileBagTotal: document.getElementById("mobile-bag-total"),
    mobileOpenBagBtn: document.getElementById("mobile-open-bag-btn"),
    productModal: document.getElementById("product-modal"),
    modalBody: document.getElementById("modal-body"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  function init() {
    applyStoreConfig();
    initDefaults();
    renderCategoryTabs();
    renderProducts();
    renderBag();
    bindEvents();
  }

  function applyStoreConfig() {
    document.title = `${STORE_CONFIG.siteName} | ${STORE_CONFIG.tagline}`;
    els.announcementBar.textContent = STORE_CONFIG.announcementText;
    els.brandName.textContent = STORE_CONFIG.siteName;
    els.brandTagline.textContent = STORE_CONFIG.tagline;
    els.footerBrand.textContent = STORE_CONFIG.siteName;
    els.instagramHandle.textContent = STORE_CONFIG.instagramHandle;
    els.instagramLink.href = STORE_CONFIG.instagramUrl;
    els.footerInsta.href = STORE_CONFIG.instagramUrl;
  }

  function initDefaults() {
    const seenIds = new Set();
    PRODUCTS.forEach((product, idx) => {
      if (!product.id || seenIds.has(product.id)) {
        product.id = `${product.id || "item"}-${idx + 1}`;
      }
      seenIds.add(product.id);

      const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0];
      state.selectedSizes[product.id] = defaultSize;
    });
  }

  function getBagItemQty(productId, size) {
    const item = state.bag.find(
      (entry) => entry.id === productId && entry.size === size
    );
    return item ? item.qty : 0;
  }

  function formatMoney(amount) {
    return `${STORE_CONFIG.currency}${Number(amount).toLocaleString("en-IN")}`;
  }

  function resolveSizedAmount(map, size, fallback) {
    if (map && size && Object.prototype.hasOwnProperty.call(map, size)) {
      const value = Number(map[size]);
      if (!Number.isNaN(value)) return value;
    }
    return fallback !== undefined && fallback !== null ? Number(fallback) : null;
  }

  function getProductPrice(product, size) {
    if (!product) return 0;
    return resolveSizedAmount(product.sizePrices, size, product.price) || 0;
  }

  function getProductOriginalPrice(product, size) {
    if (!product) return null;
    const original = resolveSizedAmount(
      product.sizeOriginalPrices,
      size,
      product.originalPrice
    );
    const offer = getProductPrice(product, size);
    return original && !Number.isNaN(original) && original > offer ? original : null;
  }

  function renderPriceHtml(offerPrice, originalPrice) {
    if (originalPrice && originalPrice > offerPrice) {
      const percentOff = Math.round(
        ((originalPrice - offerPrice) / originalPrice) * 100
      );
      return `
        <span class="price-offer">${formatMoney(offerPrice)}</span>
        <span class="price-original">${formatMoney(originalPrice)}</span>
        ${percentOff > 0 ? `<span class="price-discount">${percentOff}% OFF</span>` : ""}
      `;
    }
    return `<span class="price-offer">${formatMoney(offerPrice)}</span>`;
  }

  function getBagItemUnitPrice(item) {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (product) {
      return getProductPrice(product, item.size);
    }
    return Number(item.price || 0);
  }

  function getCategories() {
    const unique = new Set(["All"]);
    PRODUCTS.forEach((p) => {
      if (p.category) unique.add(p.category);
    });
    return Array.from(unique);
  }

  function renderCategoryTabs() {
    const categories = getCategories();
    els.categoryTabs.innerHTML = "";

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-tab${state.activeCategory === category ? " active" : ""}`;
      btn.textContent = category;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeCategory === category));
      btn.addEventListener("click", () => {
        state.activeCategory = category;
        renderCategoryTabs();
        renderProducts();
      });
      els.categoryTabs.appendChild(btn);
    });
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        state.activeCategory === "All" || product.category === state.activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }

  function renderProducts() {
    const list = getFilteredProducts();
    els.productGrid.innerHTML = "";

    if (list.length === 0) {
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    list.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";

      const selectedSize = state.selectedSizes[product.id] || product.sizes[0];
      const activePrice = getProductPrice(product, selectedSize);
      const originalPrice = getProductOriginalPrice(product, selectedSize);
      const bagQty = getBagItemQty(product.id, selectedSize);

      card.innerHTML = `
        <div class="product-media" data-preview="${product.id}">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
          ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
          <span class="zoom-hint">Tap to view</span>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-category">${escapeHtml(product.category)}</span>
            <span class="product-price">${renderPriceHtml(activePrice, originalPrice)}</span>
          </div>
          <h2 class="product-title" data-preview="${product.id}">${escapeHtml(product.name)}</h2>
          <p class="product-desc">${escapeHtml(product.description)}</p>
          <div class="size-row">
            <span class="option-label">Select Size</span>
            <div class="size-pills">
              ${product.sizes
                .map(
                  (size) => `
                  <button
                    type="button"
                    class="size-pill${size === selectedSize ? " active" : ""}"
                    data-size-for="${product.id}"
                    data-size="${escapeHtml(size)}"
                  >${escapeHtml(size)}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="qty-and-add">
            <div class="qty-stepper" aria-label="Quantity in bag">
              <button type="button" data-qty-delta="-1" data-product-id="${product.id}" aria-label="Decrease quantity" ${bagQty === 0 || product.inStock === false ? "disabled" : ""}>-</button>
              <span data-qty-display="${product.id}">${bagQty}</span>
              <button type="button" data-qty-delta="1" data-product-id="${product.id}" aria-label="Add one to bag" ${product.inStock === false ? "disabled" : ""}>+</button>
            </div>
            <button
              type="button"
              class="btn btn-primary"
              data-add-bag="${product.id}"
              ${product.inStock === false ? "disabled" : ""}
            >
              ${product.inStock === false ? "Sold Out" : bagQty > 0 ? `In Bag (${bagQty}) +` : "Add to Bag"}
            </button>
          </div>
          <button
            type="button"
            class="btn btn-whatsapp card-wa-btn"
            data-buy-now="${product.id}"
            ${product.inStock === false ? "disabled" : ""}
          >
            Buy on WhatsApp
          </button>
        </div>
      `;

      els.productGrid.appendChild(card);
    });
  }

  function handleGridClick(event) {
    const previewTarget = event.target.closest("[data-preview]");
    if (previewTarget) {
      openProductModal(previewTarget.getAttribute("data-preview"));
      return;
    }

    const sizeBtn = event.target.closest("[data-size-for]");
    if (sizeBtn) {
      const id = sizeBtn.getAttribute("data-size-for");
      const size = sizeBtn.getAttribute("data-size");
      state.selectedSizes[id] = size;
      renderProducts();
      return;
    }

    const qtyBtn = event.target.closest("[data-qty-delta]");
    if (qtyBtn) {
      const id = qtyBtn.getAttribute("data-product-id");
      const delta = Number(qtyBtn.getAttribute("data-qty-delta"));
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      const size = state.selectedSizes[id] || product.sizes[0];
      if (delta > 0) {
        addToBag(id, size, 1);
      } else {
        const idx = state.bag.findIndex((item) => item.id === id && item.size === size);
        if (idx !== -1) {
          updateBagQty(idx, -1);
        }
      }
      return;
    }

    const addBtn = event.target.closest("[data-add-bag]");
    if (addBtn) {
      const id = addBtn.getAttribute("data-add-bag");
      const product = PRODUCTS.find((p) => p.id === id);
      const size = state.selectedSizes[id] || (product && product.sizes[0]);
      addToBag(id, size, 1);
      return;
    }

    const buyNowBtn = event.target.closest("[data-buy-now]");
    if (buyNowBtn) {
      const id = buyNowBtn.getAttribute("data-buy-now");
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      const size = state.selectedSizes[id] || product.sizes[0];
      const qty = Math.max(1, getBagItemQty(id, size));
      const message = buildSingleItemMessage(product, size, qty);
      openWhatsApp(message);
    }
  }

  function addToBag(productId, size, qty) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenSize = size || product.sizes[0];
    const unitPrice = getProductPrice(product, chosenSize);

    const existing = state.bag.find(
      (item) => item.id === productId && item.size === chosenSize
    );
    if (existing) {
      existing.qty += qty;
      existing.price = unitPrice;
    } else {
      state.bag.push({
        id: product.id,
        name: product.name,
        price: unitPrice,
        image: product.image,
        size: chosenSize,
        qty,
      });
    }

    saveBag();
    renderBag();
    renderProducts();
    showToast(`Added ${product.name} (${chosenSize}) to bag`);
  }

  function updateBagQty(index, delta) {
    const item = state.bag[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.bag.splice(index, 1);
    }
    saveBag();
    renderBag();
    renderProducts();
  }

  function removeBagItem(index) {
    state.bag.splice(index, 1);
    saveBag();
    renderBag();
    renderProducts();
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = state.bag.reduce(
      (sum, item) => sum + getBagItemUnitPrice(item) * item.qty,
      0
    );

    els.bagCount.textContent = String(totalCount);
    els.bagTotalPrice.textContent = formatMoney(totalPrice);
    els.mobileBagSummary.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
    els.mobileBagTotal.textContent = formatMoney(totalPrice);

    if (totalCount > 0) {
      els.mobileBagBar.classList.remove("hidden");
    } else {
      els.mobileBagBar.classList.add("hidden");
    }

    els.bagItemsContainer.innerHTML = "";

    if (state.bag.length === 0) {
      els.bagEmpty.classList.remove("hidden");
      els.checkoutForm.classList.add("hidden");
      return;
    }

    els.bagEmpty.classList.add("hidden");
    els.checkoutForm.classList.remove("hidden");

    state.bag.forEach((item, index) => {
      const unitPrice = getBagItemUnitPrice(item);
      const product = PRODUCTS.find((p) => p.id === item.id);
      const originalPrice = product ? getProductOriginalPrice(product, item.size) : null;
      const priceSub = originalPrice
        ? `<span class="price-original">${formatMoney(originalPrice)}</span> ${formatMoney(unitPrice)} each`
        : `${formatMoney(unitPrice)} each`;
      const row = document.createElement("div");
      row.className = "bag-item";
      row.innerHTML = `
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div>
          <div class="bag-item-top">
            <strong>${escapeHtml(item.name)}</strong>
            <button type="button" class="remove-item-btn" data-remove-index="${index}">Remove</button>
          </div>
          <p class="bag-item-sub">Size: ${escapeHtml(item.size)} • ${priceSub}</p>
          <div class="bag-item-bottom">
            <div class="qty-stepper">
              <button type="button" data-bag-delta="-1" data-bag-index="${index}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" data-bag-delta="1" data-bag-index="${index}" aria-label="Increase quantity">+</button>
            </div>
            <strong>${formatMoney(unitPrice * item.qty)}</strong>
          </div>
        </div>
      `;
      els.bagItemsContainer.appendChild(row);
    });
  }

  function openBag() {
    els.bagDrawer.classList.add("open");
    els.bagBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeBag() {
    els.bagDrawer.classList.remove("open");
    els.bagBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const selectedSize = state.selectedSizes[product.id] || product.sizes[0];
    const activePrice = getProductPrice(product, selectedSize);
    const originalPrice = getProductOriginalPrice(product, selectedSize);

    els.modalBody.innerHTML = `
      <div class="modal-grid">
        <img class="modal-img" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
        <div class="modal-info">
          <span class="product-category">${escapeHtml(product.category)}</span>
          <h2 id="modal-title">${escapeHtml(product.name)}</h2>
          <p class="product-price" id="modal-price">${renderPriceHtml(activePrice, originalPrice)}</p>
          <p class="product-desc">${escapeHtml(product.description)}</p>
          <div class="size-row">
            <span class="option-label">Select Size</span>
            <div class="size-pills" id="modal-size-pills">
              ${product.sizes
                .map(
                  (size) => `
                  <button
                    type="button"
                    class="size-pill${size === selectedSize ? " active" : ""}"
                    data-modal-size="${escapeHtml(size)}"
                  >${escapeHtml(size)}</button>`
                )
                .join("")}
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.6rem; margin-top:1rem;">
            <button type="button" class="btn btn-primary" id="modal-add-btn">Add to Bag</button>
            <button type="button" class="btn btn-whatsapp" id="modal-wa-btn">Buy on WhatsApp</button>
          </div>
        </div>
      </div>
    `;

    const modalSizePills = document.getElementById("modal-size-pills");
    const modalPriceEl = document.getElementById("modal-price");
    modalSizePills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-modal-size]");
      if (!btn) return;
      const nextSize = btn.getAttribute("data-modal-size");
      state.selectedSizes[product.id] = nextSize;
      modalPriceEl.innerHTML = renderPriceHtml(
        getProductPrice(product, nextSize),
        getProductOriginalPrice(product, nextSize)
      );
      modalSizePills.querySelectorAll("[data-modal-size]").forEach((pill) => {
        pill.classList.toggle("active", pill === btn);
      });
      renderProducts();
    });

    document.getElementById("modal-add-btn").addEventListener("click", () => {
      const currentSize = state.selectedSizes[product.id] || product.sizes[0];
      addToBag(product.id, currentSize, 1);
      closeProductModal();
      openBag();
    });

    document.getElementById("modal-wa-btn").addEventListener("click", () => {
      const currentSize = state.selectedSizes[product.id] || product.sizes[0];
      const msg = buildSingleItemMessage(
        product,
        currentSize,
        Math.max(1, getBagItemQty(product.id, currentSize))
      );
      openWhatsApp(msg);
    });

    els.productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    els.productModal.classList.add("hidden");
    if (!els.bagDrawer.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function buildSingleItemMessage(product, size, qty) {
    const unitPrice = getProductPrice(product, size);
    const total = unitPrice * qty;
    return [
      `Hello *${STORE_CONFIG.siteName}*!`,
      `I would like to order:`,
      ``,
      `• *${product.name}*`,
      `  Size: ${size}`,
      `  Quantity: ${qty}`,
      `  Price: ${formatMoney(total)}`,
      ``,
      `Please confirm availability and payment details.`,
    ].join("\n");
  }

  function buildCartOrderMessage(customer) {
    const total = state.bag.reduce(
      (sum, item) => sum + getBagItemUnitPrice(item) * item.qty,
      0
    );
    const itemLines = state.bag.map((item, idx) => {
      const unitPrice = getBagItemUnitPrice(item);
      return `${idx + 1}. *${item.name}* (Size: ${item.size}) × ${item.qty} = ${formatMoney(
        unitPrice * item.qty
      )}`;
    });

    const lines = [
      `Hello *${STORE_CONFIG.siteName}*!`,
      `New Order Request:`,
      ``,
      ...itemLines,
      ``,
      `*Total Amount:* ${formatMoney(total)}`,
      ``,
      `*Customer Details:*`,
      `Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Address: ${customer.address}`,
    ];

    if (customer.note) {
      lines.push(`Note: ${customer.note}`);
    }

    return lines.join("\n");
  }

  function validateCustomerForm() {
    const name = els.customerName.value.trim();
    const phone = els.customerPhone.value.trim();
    const address = els.customerAddress.value.trim();
    const note = els.customerNote.value.trim();

    if (!name || !phone || !address) {
      els.formError.textContent = "Please fill in your name, phone number, and delivery address.";
      els.formError.classList.remove("hidden");
      return null;
    }

    els.formError.classList.add("hidden");
    return { name, phone, address, note };
  }

  function openWhatsApp(message) {
    const cleanPhone = String(STORE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function bindEvents() {
    els.productGrid.addEventListener("click", handleGridClick);

    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.activeCategory = "All";
      state.searchQuery = "";
      els.searchInput.value = "";
      renderCategoryTabs();
      renderProducts();
    });

    els.openBagBtn.addEventListener("click", openBag);
    els.mobileOpenBagBtn.addEventListener("click", openBag);
    els.closeBagBtn.addEventListener("click", closeBag);
    els.bagBackdrop.addEventListener("click", closeBag);
    els.bagBrowseBtn.addEventListener("click", closeBag);

    els.bagItemsContainer.addEventListener("click", (e) => {
      const qtyBtn = e.target.closest("[data-bag-delta]");
      if (qtyBtn) {
        updateBagQty(
          Number(qtyBtn.getAttribute("data-bag-index")),
          Number(qtyBtn.getAttribute("data-bag-delta"))
        );
        return;
      }

      const removeBtn = e.target.closest("[data-remove-index]");
      if (removeBtn) {
        removeBagItem(Number(removeBtn.getAttribute("data-remove-index")));
      }
    });

    els.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.bag.length === 0) return;
      const customer = validateCustomerForm();
      if (!customer) return;
      const message = buildCartOrderMessage(customer);
      openWhatsApp(message);
    });

    els.copyOrderBtn.addEventListener("click", async () => {
      if (state.bag.length === 0) return;
      const customer = {
        name: els.customerName.value.trim() || "(Not entered)",
        phone: els.customerPhone.value.trim() || "(Not entered)",
        address: els.customerAddress.value.trim() || "(Not entered)",
        note: els.customerNote.value.trim(),
      };
      const message = buildCartOrderMessage(customer);
      try {
        await navigator.clipboard.writeText(message);
        showToast("Order details copied!");
      } catch {
        showToast("Unable to copy automatically — please use Place Order on WhatsApp.");
      }
    });

    const openSupportWhatsApp = () => {
      openWhatsApp(`Hello *${STORE_CONFIG.siteName}*! I have a question about your products.`);
    };
    els.heroWhatsappBtn.addEventListener("click", openSupportWhatsApp);
    els.footerWhatsappBtn.addEventListener("click", openSupportWhatsApp);

    els.closeModalBtn.addEventListener("click", closeProductModal);
    els.productModal.addEventListener("click", (e) => {
      if (e.target === els.productModal) closeProductModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProductModal();
        closeBag();
      }
    });
  }

  function showToast(text) {
    els.toast.textContent = text;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2600);
  }

  function loadBag() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bag));
    } catch {
      // Ignore storage quota issues
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  init();
})();
