class LeadSDK {
  constructor(config) {
    this.baseUrl = config.baseUrl;
    this.draftUuid = null;
    this.orderUuid = null;
    this.sessionUUID = localStorage.getItem("sessionUUID") || null;
    this.isSubmitting = false;
    this.debounceTimeout = null;
    this.initLeadData();
  }

  mapDataToDraft(data) {
    return {
      lead: {
        contact: {
          phone: data.contact.phone || "",
          email: data.contact.email || "",
          firstName: data.contact.firstName || "",
          lastName: data.contact.lastName || "",
          address: {
            address: data.contact.address.address || "",
            houseNumber: data.contact.address.houseNumber || "",
            localNumber: data.contact.address.localNumber || "",
            city: data.contact.address.city || "",
            postCode: data.contact.address.postCode || "",
            country: data.contact.address.country || "",
          },
        },
        order: {
          offerType: data.order.offerType || "",
          draftUuid: this.draftUuid,
          category: data.order.category || "",
          additionalInfo: data.order.additionalInfo || "",
          courier_provider: data.order.courier_provider || "",
          payment_type: data.order.payment_type || "",
          payment_provider: data.order.payment_provider || "",
          customerMeta: data.order.customerMeta || {},
          orderData: data.order.orderData.map((orderItem) => ({
            product: orderItem.product || "",
            quantity: parseInt(orderItem.quantity) || 1,
            price: parseFloat(orderItem.price) || 0,
          })),
        },
        campaign: {
          campaignCode: data.campaign.campaignCode || null,
          uri: data.campaign.uri || document.location.href,
          language: data.campaign.language || navigator.language.slice(0, 2),
          utm_source: data.campaign.utm_source || "",
          utm_medium: data.campaign.utm_medium || "",
          utm_campaign: data.campaign.utm_campaign || "",
          utm_term: data.campaign.utm_term || "",
          utm_content: data.campaign.utm_content || "",
          device: data.campaign.device || this.getDeviceType(),
        },
      },
    };
  }

  mapDataToOrder(data) {
    return {
      lead: {
        contact: {
          phone: data.contact.phone || "",
          email: data.contact.email || "",
          firstName: data.contact.firstName || "",
          lastName: data.contact.lastName || "",
          address: {
            address: data.contact.address.address || "",
            houseNumber: data.contact.address.houseNumber || "",
            localNumber: data.contact.address.localNumber || "",
            city: data.contact.address.city || "",
            postCode: data.contact.address.postCode || "",
            country: data.contact.address.country || "",
          },
        },
        order: {
          offerType: data.order.offerType || "",
          draftUuid: this.draftUuid,
          category: data.order.category || "",
          additionalInfo: data.order.additionalInfo || "",
          courier_provider: data.order.courier_provider || "",
          payment_type: data.order.payment_type || "",
          payment_provider: data.order.payment_provider || "",
          customerMeta: data.order.customerMeta || {},
          orderData: data.order.orderData.map((orderItem) => ({
            product: orderItem.product || "",
            quantity: parseInt(orderItem.quantity) || 1,
            price: parseFloat(orderItem.price) || 0,
          })),
        },
        campaign: {
          campaignCode: data.campaign.campaignCode || null,
          uri: data.campaign.uri || document.location.href,
          language: data.campaign.language || navigator.language.slice(0, 2),
          utm_source: data.campaign.utm_source || "",
          utm_medium: data.campaign.utm_medium || "",
          utm_campaign: data.campaign.utm_campaign || "",
          utm_term: data.campaign.utm_term || "",
          utm_content: data.campaign.utm_content || "",
          device: data.campaign.device || this.getDeviceType(),
          project: data.campaign.project || "",
          leadProvider: data.campaign.leadProvider || "",
          adChannel: data.campaign.adChannel || "",
        },
        sync: {
          buffer_time: data.sync.buffer_time || 1800,
          list_id: data.sync.list_id || 4,
        },
      },
    };
  }

  async createDraft(data) {
    const response = await fetch(`${this.baseUrl}/leads/drafts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(this.mapDataToDraft(data)),
    });
    const responseData = await response.json();
    if (responseData.order_uuid) {
      this.setSessionUUID(responseData.order_uuid);
    }
    return responseData;
  }

  async updateDraft(uuid, data) {
    const response = await fetch(`${this.baseUrl}/leads/drafts/${uuid}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(this.mapDataToDraft(data)),
    });
    return response.json();
  }

  async createOrder(data) {
    const existingOrderUuid = this.getOrderUUID();

    if (existingOrderUuid) {
      // Aktualizuj istniejące zamówienie
      return this.updateOrder(data);
    } else {
      // Utwórz nowe zamówienie
      const mappedData = this.mapDataToOrder(data);

      const response = await fetch(`${this.baseUrl}/leads/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(mappedData),
      });
      const responseData = await response.json();

      if (responseData.order_uuid) {
        this.setOrderUUID(responseData.order_uuid);
      }
      return responseData;
    }
  }

  async updateOrder(data) {
    const response = await fetch(
      `${this.baseUrl}/leads/orders/${this.getOrderUUID()}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(this.mapDataToOrder(data)),
      }
    );
    const responseData = await response.json();
    if (responseData.order_uuid) {
      this.setOrderUUID(responseData.order_uuid);
    }
    return responseData;
  }

  handleInputChange(event) {
    if (this.isSubmitting) return;

    clearTimeout(this.debounceTimeout);

    const formData = new FormData(event.target.form);
    const data = Object.fromEntries(formData.entries());

    this.debounceTimeout = setTimeout(async () => {
      if (!this.draftUuid) {
        const response = await this.createDraft(data);
        this.draftUuid = response.uuid;
      } else {
        await this.updateDraft(this.draftUuid, data);
      }
    }, 1000);
  }

  async handleFormSubmit(storageKey, event) {
    event.preventDefault();

    this.isSubmitting = true;

    const formValue = JSON.parse(localStorage.getItem(storageKey));

    if (!formValue) {
      console.error("Brak danych w localStorage dla klucza:", storageKey);
      return;
    }

    if (document.location.href.includes("localhost")) {
      console.log("Form Value from localStorage:", formValue);
    }

    const leadData = {
      contact: {
        phone: formValue.contact.phone || "",
        email: formValue.contact.email || "",
        firstName: formValue.contact.firstName || "",
        lastName: formValue.contact.lastName || "",
        address: {
          address: formValue.contact.address.address || "",
          houseNumber: formValue.contact.address.houseNumber || "",
          localNumber: formValue.contact.address.localNumber || "",
          city: formValue.contact.address.city || "",
          postCode: formValue.contact.address.postCode || "",
          country: formValue.contact.address.country || "",
        },
      },
      order: {
        offerType: formValue.order.offerType || "",
        draftUuid: formValue.order.draftUuid || this.draftUuid,
        category: formValue.order.category || "",
        additionalInfo: formValue.order.additionalInfo || "",
        orderData: formValue.order.orderData.map((orderItem) => ({
          product: orderItem.product || "",
          quantity: parseInt(orderItem.quantity) || 1,
          price: parseFloat(orderItem.price) || 0,
        })),
      },
      campaign: {
        campaignCode: formValue.campaign.campaignCode || null,
        uri: formValue.campaign.uri || document.location.href,
        language: formValue.campaign.language || navigator.language.slice(0, 2),
        utm_source: formValue.campaign.utm_source || "",
        utm_medium: formValue.campaign.utm_medium || "",
        utm_campaign: formValue.campaign.utm_campaign || "",
        utm_term: formValue.campaign.utm_term || "",
        utm_content: formValue.campaign.utm_content || "",
        device: formValue.campaign.device || this.getDeviceType(),
        project: formValue.campaign.project || "",
        leadProvider: formValue.campaign.leadProvider || "",
        adChannel: formValue.campaign.adChannel || "",
      },
      sync: {
        buffer_time: formValue.sync.buffer_time || LEAD_SYNC_BUFFER_TIME,
        list_id: formValue.sync.list_id || LEAD_SYNC_LIST_ID,
        dev: 1,
      },
      sessionUUID: this.sessionUUID,
    };

    if (document.location.href.includes("localhost")) {
      console.log("Lead Data to be submitted:", leadData);
    }

    if (!this.orderUuid) {
      const response = await this.createOrder(leadData);
      if (response.order_uuid) {
        this.orderUuid = response.order_uuid;
        this.draftUuid = null;
      }
      this.isSubmitting = false;
      return response;
    } else {
      const response = await this.updateOrder(this.orderUuid, leadData);
      this.isSubmitting = false;
      return response;
    }
  }

  initLeadData() {
    const utmParams = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ];
    const urlParams = new URLSearchParams(window.location.search);
    const leadData = JSON.parse(localStorage.getItem("leadData")) || {};

    // Set UTM parameters
    leadData.campaign = leadData.campaign || {};
    utmParams.forEach((param) => {
      const value = urlParams.get(param);
      if (value) {
        leadData.campaign[param] = value;
      }
    });

    // Set default values if not already set
    leadData.campaign.campaignCode = leadData.campaign.campaignCode || null;
    leadData.campaign.uri = leadData.campaign.uri || window.location.href;
    leadData.campaign.language =
      leadData.campaign.language || navigator.language.slice(0, 2);
    leadData.campaign.device = leadData.campaign.device || this.getDeviceType();

    leadData.campaign.project =
      leadData.campaign.project || dataConfig.project || "";
    leadData.campaign.leadProvider =
      leadData.campaign.leadProvider || dataConfig.leadProvider || "";
    leadData.campaign.adChannel =
      leadData.campaign.adChannel || dataConfig.adChannel || "";

    if (!localStorage.getItem("originalUri")) {
      localStorage.setItem("originalUri", leadData.campaign.uri);
    }

    localStorage.setItem("leadData", JSON.stringify(leadData));

    const newUrl = `${window.location.pathname}${
      urlParams.toString() ? "?" + urlParams.toString() : ""
    }`;
    window.history.replaceState({}, document.title, newUrl);
  }

  getOrderUUID() {
    const leadData = JSON.parse(localStorage.getItem("leadData"));
    const uuid = leadData?.order_uuid || "";
    this.orderUuid = uuid; // Synchronizuj z instancją
    return uuid;
  }

  setOrderUUID(uuid) {
    const leadData = JSON.parse(localStorage.getItem("leadData")) || {};
    leadData.order_uuid = uuid;
    localStorage.setItem("leadData", JSON.stringify(leadData));
    this.orderUuid = uuid;
  }

  getDeviceType() {
    const ua = navigator.userAgent;
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
      return "tablet";
    } else if (
      /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
        ua
      )
    ) {
      return "mobile";
    }
    return "desktop";
  }

  attachFormListeners(formSelector, storageKey) {
    const form = document.querySelector(formSelector);

    if (!form) {
      console.error(`Form with selector "${formSelector}" not found.`);
      return;
    }

    form.addEventListener("submit", (event) =>
      this.handleFormSubmit(storageKey, event)
    );

    form.querySelectorAll("input, textarea, select").forEach((input) => {
      input.addEventListener("input", this.handleInputChange.bind(this));
      input.addEventListener("blur", this.handleInputChange.bind(this));
    });
  }
}

window.LeadSDK = LeadSDK;
