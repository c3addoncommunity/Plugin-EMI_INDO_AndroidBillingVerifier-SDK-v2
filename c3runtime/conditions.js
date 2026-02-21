globalThis.C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds = {
    OnApproved(productId) {
        if (productId === "") return true;
        return this._approvedProductId === productId;
    },
    OnVerified(productId) {
        if (productId === "") return true;
        return this._verifiedProductId === productId;
    },
    OnStoreReady() {
        return true;
    },
    OnVerificationFailed(productId) {
        if (productId === "") return true;
        return this._verifiedProductId === productId;
    },
    OnVerifyError() {
        return true;
    },
    OnPurchaseCancelled() {
        return true;
    },
    OnProductOwned(productId) {
        if (productId === "") return true;
        return this._ownedProductId === productId;
    },
    OnVerificationStarted() {
        return true;
    },
    IsPremium(productId) {
        if (productId === "") return this._isPremium;
        return this._isPremium && (this._verifiedProductId === productId);
    },
    IsProductOwned(productId) {
        if (productId === "") return (this._ownedProductId !== "");
        return this._ownedProductId === productId;
    },
    IsStoreReady() {
        return this._isStoreReady;
    },
    IsVerifying() {
        return this._isVerifying;
    },
    OnStoreError() {
        return true;
    }
};