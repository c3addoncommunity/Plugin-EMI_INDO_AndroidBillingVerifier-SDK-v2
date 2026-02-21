globalThis.C3.Plugins.EMI_INDO_AndroidBillingVerifier.Exps = {
    Status() {
        return this._status;
    },

    IsPremium() {
        return this._isPremium;
    },

    ExpiryTimeMillis() {
        return this._expiryTimeMillis;
    },

    PaymentState() {
        return this._paymentState;
    },

    ProductId() {
        return this._productId;
    },

    ExpiryDate() {
        return new Date(this._expiryTimeMillis).toLocaleString();
    },

    ApprovedToken() {
        return this._approvedToken || "";
    },

    Error() {
        return JSON.stringify(this._lastError);
    },

    EventResponse() {

        return this._eventResponse;

    },
    ApprovedTransactionId() {

        return this._approvedTransactionID || "";

    },
    ApprovedPurchaseDate() {

        return this._approvedPurchaseDate;

    },
    ApprovedRawJson() {

        return this._approvedRawJSON || "{}";

    },
    StatusString() {
        if (this._status === "PENDING") {
            return "PENDING";
        }
        return this._isPremium ? "ACTIVE" : "EXPIRED";
    }
};