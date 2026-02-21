globalThis.C3.Plugins.EMI_INDO_AndroidBillingVerifier.Acts = {
    async GetSubscriptionStatus(token, productId, packageName, interval) { 
        if (this._isCordovaReady) {
            await this._GetSubscriptionStatus(token, productId, packageName, interval);
        }
    
    },
    async PurchaseProduct(productId) { 
        if (this._isCordovaReady) {
            await this._PurchaseProduct(productId);
        }
    },
    async InitializeStore(productId, packageName) { 
        if (this._isCordovaReady) {
            await this._InitializeStore(productId, packageName);
        }
    }
};