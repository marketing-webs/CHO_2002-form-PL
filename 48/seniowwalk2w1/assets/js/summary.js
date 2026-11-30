const formatMoney = (value) => {
  if (value === null || value === undefined || value === "" || Number.isNaN(Number(value))) {
    return "XXX zł";
  }

  return formatPrice(value);
};

const setText = (selector, text) => {
  const el = document.querySelector(selector);
  if (el) el.textContent = text;
};

const getOrderUuid = (formValue) => {
  if (formValue?.orderUuid) return formValue.orderUuid;

  const fromStorage = localStorage.getItem("orderUuid");
  if (fromStorage) return fromStorage;

  try {
    const leadData = JSON.parse(localStorage.getItem("leadData") || "{}");
    return leadData?.order_uuid || "";
  } catch {
    return "";
  }
};

const createOrderItem = ({ image, name, meta, price, oldPrice }) => {
  const row = document.createElement("div");
  row.className = "thankYou__item";

  if (image) {
    const thumb = document.createElement("img");
    thumb.className = "thankYou__itemThumb";
    thumb.src = image;
    thumb.alt = name || "";
    thumb.width = 64;
    thumb.height = 64;
    row.append(thumb);
  }

  const body = document.createElement("div");
  body.className = "thankYou__itemBody";

  const title = document.createElement("p");
  title.className = "thankYou__itemName";
  title.textContent = name;
  body.append(title);

  if (meta) {
    const details = document.createElement("p");
    details.className = "thankYou__itemMeta";
    details.textContent = meta;
    body.append(details);
  }

  const priceNode = document.createElement("p");
  priceNode.className = "thankYou__itemPrice";
  if (oldPrice) {
    const old = document.createElement("s");
    old.className = "thankYou__itemOldPrice";
    old.textContent = oldPrice;
    priceNode.append(old);
  }
  priceNode.append(document.createTextNode(price));

  row.append(body, priceNode);
  return row;
};

const renderOrderItems = (formValue, offer) => {
  const list = document.querySelector("[data-summary-items]");
  if (!list) return;

  const quantity = 1;
  const paymentLabel = "Za pobraniem";
  const deliveryName = "Kurier";
  const discountLabel = offer.discount === null ? "XX" : offer.discount;

  list.replaceChildren(
    createOrderItem({
      image: "./assets/media/images/image-product-form.webp",
      name: dataConfig?.product?.name || "",
      meta: `Ilość: x${quantity} · Rabat ${discountLabel}%`,
      price: formatMoney(offer.price),
      oldPrice: formatMoney(offer.priceOld),
    }),
    createOrderItem({
      name: deliveryName,
      meta: "Dostawa",
      price: formatMoney(Number(formValue?.deliveryPrice ?? dataConfig?.order?.defaultShippingCost) || 0),
    }),
    createOrderItem({
      name: paymentLabel,
      meta: "Płatność",
      price: "",
    })
  );
};

const updateSummaryContent = () => {
  let formValue = null;
  try {
    formValue = JSON.parse(localStorage.getItem("formValue") || "null");
  } catch {
    formValue = null;
  }

  const offer = getOfferPrices(1);
  const deliveryPrice = Number(formValue?.deliveryPrice ?? dataConfig?.order?.defaultShippingCost) || 0;
  const total = offer.price === null ? null : offer.price + deliveryPrice;
  const savings = offer.price === null || offer.priceOld === null
    ? null
    : offer.priceOld - offer.price;

  const orderUuid = formValue ? getOrderUuid(formValue) : "";
  setText("[data-summary-order-id]", orderUuid ? `#${orderUuid}` : "#—");
  setText("[data-summary-old-price]", formatMoney(offer.priceOld));
  setText("[data-summary-total]", formatMoney(total));
  renderOrderItems(formValue, offer);
  setText("[data-summary-savings]", formatMoney(savings));

  if (!formValue) return;

  const shipping = formValue.shipping || formValue;
  const phonePrefix = String(shipping.phonePrefix || "48").replace("+", "");

  setText("[data-summary-name]", `${shipping.name || ""} ${shipping.surname || ""}`.trim());
  setText(
    "[data-summary-street]",
    `ul. ${shipping.street || ""} ${shipping.houseNumber || ""}${
      shipping.localNumber ? `/${shipping.localNumber}` : ""
    }`.trim()
  );
  setText("[data-summary-city]", `${shipping.postal || ""} ${shipping.city || ""}`.trim());
  setText("[data-summary-country]", shipping.countryValue || "Polska");
  setText("[data-summary-phone]", `(+${phonePrefix}) ${shipping.phone || ""}`);
  setText("[data-summary-email]", shipping.email || "");
  setText("[data-summary-notes]", shipping.notes || shipping.additionalInformation || "—");
};

const init = () => {
  updateSummaryContent();
  sessionStorage.removeItem("summaryAllowed");
};

init();
