const endpoint = '' // google sheets

const getUUID = () => {
    const storageUUID = localStorage.getItem('uuid')

    if (!storageUUID) {
        const uuid = crypto.randomUUID()
        localStorage.setItem('uuid', uuid)
        return uuid
    }

    return storageUUID
}

const sendEvent = async (eventName, message) => {
    fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
            event_name: eventName,
            message,
            uuid: getUUID(),
            url: window.location.href,
            sheet: ''
        }),
        headers: {
            "Content-Type": "application/json"
        }
    })
}

const dispatchEvent = (eventName) => {
    dataLayer.push({ 'event': eventName })
}