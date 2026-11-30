const sharePage = async () => {
  const shareData = {
    title: document.title,
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }

  await navigator.clipboard?.writeText(window.location.href);
};

const bindShareLinks = () => {
  const pageUrl = encodeURIComponent(window.location.href);
  const links = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
    x: `https://twitter.com/intent/tweet?url=${pageUrl}`,
    whatsapp: `https://wa.me/?text=${pageUrl}`,
  };

  Object.entries(links).forEach(([network, href]) => {
    const link = document.querySelector(`[data-share="${network}"]`);
    if (link) link.href = href;
  });

  const shareButton = document.querySelector("[data-share='native']");
  shareButton?.addEventListener("click", sharePage);
};

const bindOrderFormLinks = () => {
  document.querySelectorAll(".orderForm__check a").forEach((link) => {
    link.addEventListener("click", (event) => event.stopPropagation());
  });
};

const changeText = (className, newText) => {
  document.querySelectorAll(className).forEach((item) => {
    item.innerText = newText;
  });
};

const applyProductPrices = () => {
  const offerPrices = getOfferPrices(1);
  const savings = offerPrices.priceOld - offerPrices.price;

  changeText(".product-price", formatPrice(offerPrices.price));
  changeText(".product-price-old", formatPrice(offerPrices.priceOld));
  changeText(".product-price-save", formatPrice(savings));

  if (offerPrices.discount === null) return;

  document.querySelectorAll(".priceHot").forEach((item) => {
    const hasMinus = item.textContent.trim().startsWith("-");
    item.innerText = `${hasMinus ? "-" : ""}${offerPrices.discount}%`;
  });
};

applyProductPrices();
bindShareLinks();
bindOrderFormLinks();
