const leadSDK = new LeadSDK({ baseUrl: dataConfig.api.endpoint });

const formElement = document.querySelector(".orderForm");

const nameElement = document.getElementById("firstName");
const surnameElement = document.getElementById("lastName");
const streetElement = document.getElementById("street");
const houseNumberElement = document.getElementById("houseNumber");
const localNumberElement = document.getElementById("apartmentNumber");
const postalCodeElement = document.getElementById("postalCode");
const cityElement = document.getElementById("city");
const countryElement = document.getElementById("country");
const phoneElement = document.getElementById("phone");
const phonePrefixElement = document.getElementById("phonePrefix");
const emailElement = document.getElementById("email");
const additionalInformationElement = document.getElementById("courierNotes");
const termsElement = document.getElementById("termsAccepted");
const newsletterElement = document.getElementById("newsletter");

const initialOffer = getOfferPrices(1);

const formValue = {
  name: "",
  surname: "",
  street: "",
  city: "",
  postal: "",
  phone: "",
  phonePrefix: dataConfig.phonePrefix,
  houseNumber: "",
  localNumber: "",
  email: "",
  countryCode: getDefaultCountryCode(),
  countryValue: getCountryLabelByCode(),
  additionalInformation: "",
  quantity: 1,
  delivery: "kurier",
  deliveryPrice: dataConfig.order.defaultShippingCost,
  paymentType: "cod",
  paymentProvider: "pobranie",
  product: dataConfig.product.code,
  price: initialOffer.price,
  priceOld: initialOffer.priceOld,
  discount: initialOffer.discount,
  customerMeta: {
    terms: false,
    newsletter: false,
    marketingPhone: false,
    marketingSMS: false,
    marketingEmail: false,
  },
};

const getFieldControl = (inputElement) => inputElement?.closest(".orderForm__field");

const setError = (inputElement, errorType = "empty") => {
  const termsRow = inputElement?.closest("[data-terms-row]");
  if (termsRow) {
    termsRow.classList.add("is-invalid");
    return;
  }

  const formControl = getFieldControl(inputElement);
  if (!formControl) return;

  formControl.classList.add("orderForm__field--error");

  const emptyError = formControl.querySelector("[data-error-empty]");
  const invalidError = formControl.querySelector("[data-error-invalid]");

  if (errorType === "empty") {
    if (emptyError) emptyError.hidden = false;
    if (invalidError) invalidError.hidden = true;
    return;
  }

  if (emptyError) emptyError.hidden = true;
  if (invalidError) invalidError.hidden = false;
};

const removeError = (inputElement) => {
  const termsRow = inputElement?.closest("[data-terms-row]");
  if (termsRow) termsRow.classList.remove("is-invalid");

  const formControl = getFieldControl(inputElement);
  if (!formControl) return;

  formControl.classList.remove("orderForm__field--error");
  const emptyError = formControl.querySelector("[data-error-empty]");
  const invalidError = formControl.querySelector("[data-error-invalid]");
  if (emptyError) emptyError.hidden = true;
  if (invalidError) invalidError.hidden = true;
};

const updateFormValue = () => {
  const offer = getOfferPrices(1);

  formValue.quantity = 1;
  formValue.price = offer.price;
  formValue.priceOld = offer.priceOld;
  formValue.discount = offer.discount;
  formValue.deliveryPrice = Number(dataConfig.order.defaultShippingCost) || 0;
  formValue.delivery = "kurier";
  formValue.paymentType = "cod";
  formValue.paymentProvider = "pobranie";
  formValue.product = dataConfig.product.code;
  formValue.name = nameElement?.value?.trim() ?? "";
  formValue.surname = surnameElement?.value?.trim() ?? "";
  formValue.street = streetElement?.value?.trim() ?? "";
  formValue.houseNumber = houseNumberElement?.value?.trim() ?? "";
  formValue.localNumber = localNumberElement?.value?.trim() ?? "";
  formValue.postal = postalCodeElement?.value?.trim() ?? "";
  formValue.city = cityElement?.value?.trim() ?? "";
  formValue.countryCode = getSelectedCountryCode(countryElement);
  formValue.countryValue = getCountryLabelByCode(formValue.countryCode);
  formValue.phone = phoneElement?.value?.trim() ?? "";
  formValue.phonePrefix = getSelectedPhonePrefix(phonePrefixElement);
  formValue.email = emailElement?.value?.trim() ?? "";
  formValue.additionalInformation = additionalInformationElement?.value?.trim() ?? "";

  formValue.customerMeta.terms = Boolean(termsElement?.checked);
  formValue.customerMeta.newsletter = Boolean(newsletterElement?.checked);
  formValue.customerMeta.marketingPhone = false;
  formValue.customerMeta.marketingSMS = false;
  formValue.customerMeta.marketingEmail = false;
};

const validatePhoneNumber = (value) => {
  if (!isPhoneValid(value)) setError(phoneElement, "invalid");
  else removeError(phoneElement);
};

const validateEmail = (value) => {
  if (!isEmailValid(value)) setError(emailElement, "invalid");
  else removeError(emailElement);
};

const validateTextField = (inputElement, tester) => {
  const value = inputElement?.value?.trim() ?? "";
  const isRequired = Boolean(inputElement?.required);

  if (!isRequired && value.length === 0) {
    removeError(inputElement);
    return;
  }

  if (!tester(value)) setError(inputElement);
  else removeError(inputElement);
};

const validateForm = () => {
  validateTextField(nameElement, inputTest);
  validateTextField(surnameElement, inputTest);
  validateTextField(streetElement, inputTest);
  validateTextField(houseNumberElement, inputTest);
  validateTextField(localNumberElement, inputTest);
  validateTextField(cityElement, inputTest);
  validateTextField(postalCodeElement, postalCodeTest);
  validateTextField(additionalInformationElement, (value) => /^.{1,200}$/.test(value));

  if (!formValue.phone) {
    if (phoneElement?.required) setError(phoneElement);
    else removeError(phoneElement);
  } else if (!isPhoneValid(formValue.phone)) {
    setError(phoneElement, "invalid");
  } else {
    removeError(phoneElement);
  }

  if (!formValue.email && emailElement?.required) {
    setError(emailElement);
  } else if (!formValue.email && !emailElement?.required) {
    removeError(emailElement);
  } else if (!isEmailValid(formValue.email)) {
    setError(emailElement, "invalid");
  } else {
    removeError(emailElement);
  }

  if (!termsElement?.checked) setError(termsElement);
  else removeError(termsElement);

  return formElement.querySelectorAll(".orderForm__field--error, [data-terms-row].is-invalid").length === 0;
};

const checkEmptyInputHandler = (event) => {
  const inputElement = event.target;
  if (!inputElement?.hasAttribute("data-touched")) return;

  if (inputElement.value.trim().length > 0) removeError(inputElement);
  else if (inputElement.required) setError(inputElement);
  else removeError(inputElement);
};

const checkValidationInputHandler = (event, type) => {
  const inputElement = event.target;
  if (!inputElement?.hasAttribute("data-touched")) return;

  if (inputElement.value.trim().length === 0) {
    if (inputElement.required) setError(inputElement);
    else removeError(inputElement);
    return;
  }

  removeError(inputElement);
  if (type === "phone") validatePhoneNumber(inputElement.value.trim());
  if (type === "email") validateEmail(inputElement.value.trim());
};

const saveDataToLocalStorage = () => {
  const phone = normalizePhoneNumber(formValue.phone);
  const payload = {
    ...formValue,
    phone,
    shipping: {
      name: formValue.name,
      surname: formValue.surname,
      street: formValue.street,
      houseNumber: formValue.houseNumber,
      localNumber: formValue.localNumber,
      postal: formValue.postal,
      city: formValue.city,
      countryCode: formValue.countryCode,
      countryValue: formValue.countryValue,
      phone,
      phonePrefix: formValue.phonePrefix,
      email: formValue.email,
      notes: formValue.additionalInformation,
    },
  };
  localStorage.setItem("formValue", JSON.stringify(payload));
};

const saveShippingToLocalStorage = () => {
  updateFormValue();
  saveDataToLocalStorage();
};

const prepareLeadData = () => {
  const utmData = JSON.parse(localStorage.getItem("utmData")) || {};
  const storedForm = JSON.parse(localStorage.getItem("formValue"));
  const unitPrice = Number(storedForm.price);
  const safePrice = Number.isFinite(unitPrice) ? unitPrice : 0;

  return {
    contact: {
      phone: storedForm.phonePrefix + storedForm.phone,
      email: storedForm.email,
      firstName: storedForm.name,
      lastName: storedForm.surname,
      address: {
        address: storedForm.street,
        houseNumber: storedForm.houseNumber,
        localNumber: storedForm.localNumber,
        city: storedForm.city,
        postCode: storedForm.postal,
        country: storedForm.countryCode,
      },
    },
    order: {
      offerType: dataConfig.order.defaultOfferType,
      category: "",
      additionalInfo: storedForm.additionalInformation || "",
      courier_provider: `${storedForm.delivery} - ${storedForm.deliveryPrice} ${dataConfig.currency}`.trim(),
      payment_type: storedForm.paymentType,
      payment_provider: storedForm.paymentProvider,
      customerMeta: {
        "Akceptacja regulaminu i polityki prywatności": Boolean(storedForm.customerMeta?.terms),
        Newsletter: Boolean(storedForm.customerMeta?.newsletter),
        "Marketing telefoniczny": Boolean(storedForm.customerMeta?.marketingPhone),
        "Marketing SMS": Boolean(storedForm.customerMeta?.marketingSMS),
        "Marketing email": Boolean(storedForm.customerMeta?.marketingEmail),
      },
      orderData: [
        {
          product: storedForm.product,
          quantity: "1",
          price: safePrice.toFixed(2),
        },
      ],
    },
    campaign: {
      campaignCode: dataConfig.campaignCode,
      uri: utmData.uri || getUrl(),
      language: getLanguage(),
      utm_source: utmData.partner,
      utm_medium: utmData.referer,
      utm_campaign: utmData.creations,
      device: getDeviceType(),
      project: dataConfig.project,
      leadProvider: dataConfig.leadProvider,
      adChannel: dataConfig.adChannel,
    },
    sync: {
      buffer_time: dataConfig.sync.bufferTime,
      list_id: dataConfig.sync.listId,
    },
    sessionUUID: leadSDK.sessionUUID,
  };
};

const submitFormHandler = async (event) => {
  event.preventDefault();

  formElement.querySelectorAll("input, textarea, select").forEach((input) => {
    input.setAttribute("data-touched", "true");
  });

  updateFormValue();

  if (!validateForm()) {
    const firstError = formElement.querySelector(".orderForm__field--error, [data-terms-row].is-invalid");
    if (firstError) {
      const top = firstError.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
      firstError.querySelector("input, textarea, select")?.focus();
    }
    return;
  }

  saveDataToLocalStorage();
  const leadData = prepareLeadData();

  try {
    const response = await leadSDK.createOrder(leadData);

    if (response.order_uuid) {
      leadSDK.orderUuid = response.order_uuid;
      localStorage.setItem("orderUuid", response.order_uuid);

      const storedForm = JSON.parse(localStorage.getItem("formValue") || "{}");
      storedForm.orderUuid = response.order_uuid;
      localStorage.setItem("formValue", JSON.stringify(storedForm));

      if (response.sessionUUID) {
        localStorage.setItem("sessionUUID", response.sessionUUID);
        leadSDK.sessionUUID = response.sessionUUID;
      }

      sessionStorage.setItem("summaryAllowed", "1");
      window.location = "./summary.html";
      return;
    }

    console.error("Failed to create order", response);
  } catch (error) {
    console.error("Failed to create order", error);
  }
};

const init = () => {
  if (!formElement) return;

  if (localStorage.getItem("utmData") == null) {
    const utm = new URLSearchParams(document.location.search);
    localStorage.setItem(
      "utmData",
      JSON.stringify({
        creations: utm.get("utm_campaign"),
        partner: utm.get("utm_source"),
        referer: utm.get("utm_medium"),
        uri: getUrl(),
      })
    );
  }
};

formElement?.addEventListener("submit", submitFormHandler);

termsElement?.addEventListener("change", () => {
  if (termsElement.checked) removeError(termsElement);
});

[
  nameElement,
  surnameElement,
  streetElement,
  houseNumberElement,
  localNumberElement,
  postalCodeElement,
  cityElement,
  additionalInformationElement,
].forEach((inputElement) => {
  inputElement?.addEventListener("input", checkEmptyInputHandler);
  inputElement?.addEventListener("change", saveShippingToLocalStorage);
});

phoneElement?.addEventListener("input", (event) => checkValidationInputHandler(event, "phone"));
phoneElement?.addEventListener("change", saveShippingToLocalStorage);
emailElement?.addEventListener("input", (event) => checkValidationInputHandler(event, "email"));
emailElement?.addEventListener("change", saveShippingToLocalStorage);
phonePrefixElement?.addEventListener("change", saveShippingToLocalStorage);
countryElement?.addEventListener("change", saveShippingToLocalStorage);
newsletterElement?.addEventListener("change", saveShippingToLocalStorage);

init();
