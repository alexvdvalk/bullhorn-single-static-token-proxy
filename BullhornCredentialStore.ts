

export const BullhornCredentialStore = {
    restUrl: "",
    BhRestToken: "",
    sessionExpires: ""
}

export const updateBullhornCredentialStore = (restUrl: string, BhRestToken: string, sessionExpires: string) => {
    BullhornCredentialStore.restUrl = restUrl;
    BullhornCredentialStore.BhRestToken = BhRestToken;
    BullhornCredentialStore.sessionExpires = sessionExpires;
}

export const getBullhornCredentialStore = () => {
    return BullhornCredentialStore;
}