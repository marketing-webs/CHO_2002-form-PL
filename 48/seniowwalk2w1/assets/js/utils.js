const normalizePhoneNumber = (phone) => `${phone.replace(/[^\d]/g, "")}`;

const getDeviceType = () =>
  /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop";

const getLanguage = () => navigator.language.substring(0, 2).toUpperCase();

const getUrl = () => document.URL;

const formatPrice = (value) => {
  const number = Number(value);
  const currency = dataConfig.currency || "";
  if (Number.isNaN(number)) return `0,00 ${currency}`.trim();
  return `${number.toFixed(2).replace(".", ",")} ${currency}`.trim();
};

const formatPriceShort = (value) => formatPrice(value);

const toConfigNumber = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isNaN(number) ? null : number;
};

const getOfferPrices = (quantity) => {
  const qty = Number(quantity) || 1;
  const prices = dataConfig.product.prices || {};
  const offer = prices[qty] || prices[1] || {};
  const price = toConfigNumber(offer.price);
  const priceOld = toConfigNumber(offer.priceOld);
  const discount = toConfigNumber(offer.discount);

  return {
    discount,
    unitPrice: price === null ? null : price / qty,
    price,
    priceOld,
  };
};

const isPhoneValid = (value) => {
  const phoneRegex =
    /^(\+?)(\d{1,3})?[-. (]*\d{1,4}[-. )]*(\d{1,3})[-. ]*(\d{1,4})[-. ]*(\d{1,9})(?: x(\d+))?$/;
  return phoneRegex.test(value);
};

const isEmailValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const inputTest = (value) => /^.{1,60}$/.test(value);

const postalCodeTest = (value) => /^.{1,11}$/.test(value);
