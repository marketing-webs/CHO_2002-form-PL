const countryPhoneOptions = [
  { code: "CA", value: "1", label: "Canada" },
  { code: "KZ", value: "7", label: "Қазақстан" },
  { code: "RU", value: "7", label: "Россия" },
  { code: "TJ", value: "7", label: "Таджикистан" },
  { code: "TM", value: "7", label: "Туркменистан" },
  { code: "UZ", value: "7", label: "Узбекистан" },
  { code: "GR", value: "30", label: "Ελλάδα" },
  { code: "NL", value: "31", label: "Nederland" },
  { code: "BE", value: "32", label: "België" },
  { code: "FR", value: "33", label: "France" },
  { code: "ES", value: "34", label: "España" },
  { code: "HU", value: "36", label: "Magyarország" },
  { code: "IT", value: "39", label: "Italia" },
  { code: "RO", value: "40", label: "România" },
  { code: "AT", value: "43", label: "Österreich" },
  { code: "GB", value: "44", label: "United Kingdom" },
  { code: "DK", value: "45", label: "Danmark" },
  { code: "SE", value: "46", label: "Sverige" },
  { code: "PL", value: "48", label: "Polska" },
  { code: "DE", value: "49", label: "Deutschland" },
  { code: "PE", value: "51", label: "Perú" },
  { code: "CU", value: "53", label: "Cuba" },
  { code: "AR", value: "54", label: "Argentina" },
  { code: "CL", value: "56", label: "Chile" },
  { code: "CO", value: "57", label: "Colombia" },
  { code: "MY", value: "60", label: "Malaysia" },
  { code: "AU", value: "61", label: "Australia" },
  { code: "PH", value: "63", label: "Pilipinas" },
  { code: "NZ", value: "64", label: "New Zealand" },
  { code: "TH", value: "66", label: "ประเทศไทย" },
  { code: "JP", value: "81", label: "日本" },
  { code: "KR", value: "82", label: "대한민국" },
  { code: "VN", value: "84", label: "Việt Nam" },
  { code: "CN", value: "86", label: "中国" },
  { code: "TR", value: "90", label: "Türkiye" },
  { code: "LK", value: "94", label: "ශ්‍රී ලංකා" },
  { code: "DZ", value: "213", label: "الجزائر" },
  { code: "LY", value: "218", label: "ليبيا" },
  { code: "SC", value: "248", label: "Seychelles" },
  { code: "MG", value: "261", label: "Madagascar" },
  { code: "KM", value: "269", label: "Comoros" },
  { code: "ER", value: "291", label: "إريتريا" },
  { code: "GI", value: "350", label: "Gibraltar" },
  { code: "PT", value: "351", label: "Portugal" },
  { code: "LU", value: "352", label: "Luxembourg" },
  { code: "IE", value: "353", label: "Éire" },
  { code: "IS", value: "354", label: "Ísland" },
  { code: "CY", value: "357", label: "Κύπρος" },
  { code: "FI", value: "358", label: "Suomi" },
  { code: "BG", value: "359", label: "България" },
  { code: "LT", value: "370", label: "Lietuva" },
  { code: "LV", value: "371", label: "Latvija" },
  { code: "EE", value: "372", label: "Eesti" },
  { code: "AM", value: "374", label: "Հայաստան" },
  { code: "BY", value: "375", label: "Беларусь" },
  { code: "AD", value: "376", label: "Andorra" },
  { code: "MC", value: "377", label: "Monaco" },
  { code: "BA", value: "378", label: "Bosna i Hercegovina" },
  { code: "SM", value: "378", label: "San Marino" },
  { code: "VA", value: "379", label: "Città del Vaticano" },
  { code: "UA", value: "380", label: "Україна" },
  { code: "CS", value: "381", label: "Србија" },
  { code: "HR", value: "385", label: "Hrvatska" },
  { code: "SI", value: "386", label: "Slovenija" },
  { code: "LI", value: "417", label: "Liechtenstein" },
  { code: "CZ", value: "420", label: "Česká republika" },
  { code: "SK", value: "421", label: "Slovensko" },
  { code: "BZ", value: "501", label: "Belize" },
  { code: "GT", value: "502", label: "Guatemala" },
  { code: "SV", value: "503", label: "El Salvador" },
  { code: "HN", value: "504", label: "Honduras" },
  { code: "NI", value: "505", label: "Nicaragua" },
  { code: "CR", value: "506", label: "Costa Rica" },
  { code: "HT", value: "509", label: "Haïti" },
  { code: "PY", value: "595", label: "Paraguay" },
  { code: "SR", value: "597", label: "Suriname" },
  { code: "UY", value: "598", label: "Uruguay" },
  { code: "TL", value: "670", label: "Timor-Leste" },
  { code: "AQ", value: "672", label: "Australia" },
  { code: "PG", value: "675", label: "Papua New Guinea" },
  { code: "FJ", value: "679", label: "Fiji" },
  { code: "KH", value: "855", label: "កម្ពុជា" },
  { code: "MV", value: "960", label: "Maldives" },
  { code: "LB", value: "961", label: "لبنان" },
  { code: "JO", value: "962", label: "الأردن" },
  { code: "BH", value: "973", label: "البحرين" },
  { code: "MN", value: "976", label: "Монгол" },
  { code: "NP", value: "977", label: "नेपाल" },
  { code: "AZ", value: "994", label: "Azərbaycan" },
  { code: "KG", value: "996", label: "Кыргызстан" },
  { code: "BS", value: "1242", label: "Bahamas" },
  { code: "BB", value: "1246", label: "Barbados" },
  { code: "DM", value: "1809", label: "Dominica" },
  { code: "DO", value: "1809", label: "República Dominicana" },
  { code: "TT", value: "1868", label: "Trinidad y Tobago" },
  { code: "JM", value: "1876", label: "Jamaica" },
  { code: "GE", value: "7880", label: "საქართველო" },
];

const getDefaultCountryCode = () => dataConfig?.country || "PL";

const getCountryByCode = (countryCode) =>
  countryPhoneOptions.find((item) => item.code === countryCode);

const getCountryLabelByCode = (countryCode = getDefaultCountryCode()) =>
  getCountryByCode(countryCode)?.label || getCountryByCode(getDefaultCountryCode())?.label || "";

const getDefaultPhonePrefix = () =>
  String(dataConfig?.phonePrefix || "48").replace("+", "");

const getPhonePrefixByCountryCode = (countryCode) =>
  getCountryByCode(countryCode)?.value || getDefaultPhonePrefix();

const getSelectedPhonePrefix = (prefixSelect) => {
  const selectedCode = prefixSelect?.value;
  if (!selectedCode) return getDefaultPhonePrefix();
  return getPhonePrefixByCountryCode(selectedCode);
};

const getSelectedCountryCode = (countrySelect) => {
  const selectedCode = countrySelect?.value;
  if (selectedCode && getCountryByCode(selectedCode)) return selectedCode;
  return getDefaultCountryCode();
};

const fillSelectOptions = (selectElement, options, selectedValue) => {
  if (!selectElement) return;

  selectElement.innerHTML = "";

  options.forEach(({ value, label }) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    if (value === selectedValue) option.selected = true;
    selectElement.appendChild(option);
  });
};

const initCountriesAndPrefixes = () => {
  const countrySelect = document.getElementById("country");
  const prefixSelect = document.getElementById("phonePrefix");
  const defaultCountry = getDefaultCountryCode();
  const defaultPrefixCountry =
    countryPhoneOptions.find((country) => country.value === getDefaultPhonePrefix())
      ?.code || defaultCountry;

  const sortedCountries = [...countryPhoneOptions].sort((a, b) =>
    a.label.localeCompare(b.label, "pl", { sensitivity: "base" })
  );

  const countryOptions = sortedCountries.map(({ code, label }) => ({
    value: code,
    label,
  }));

  const prefixOptions = sortedCountries.map(({ code, value }) => ({
    value: code,
    label: `+${value}`,
  }));

  fillSelectOptions(countrySelect, countryOptions, defaultCountry);
  fillSelectOptions(prefixSelect, prefixOptions, defaultPrefixCountry);
};

initCountriesAndPrefixes();
