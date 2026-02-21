
const C3 = globalThis.C3;

C3.Plugins.EMI_INDO_AndroidBillingVerifier.Instance = class EMI_INDO_AndroidBillingVerifierInstance extends globalThis.ISDKInstanceBase {
    constructor() {
        super();

        // Initialise object properties
        this._project_id = "";
        this._private_key_id = "";
        this._private_key = "";
        this._client_email = "";
        this._client_id = "";
        this._auth_uri = "";
        this._token_uri = "";
        this._auth_provider_x509_cert_url = "";
        this._client_x509_cert_url = "";
        this._universe_domain = "";

        this._enableDebug = false;

        const properties = this._getInitProperties();
        if (properties)		// note properties may be null in some cases
        {
            this._project_id = properties[0];
            this._private_key_id = properties[1];
            this._private_key = properties[2];
            this._client_email = properties[3];
            this._client_id = properties[4];
            this._auth_uri = properties[5];
            this._token_uri = properties[6];
            this._auth_provider_x509_cert_url = properties[7];
            this._client_x509_cert_url = properties[8];
            this._universe_domain = properties[9];

            this._enableDebug = properties[10];
        }


        this._config = {
            "type": "service_account",
            "project_id": this._project_id,
            "private_key_id": this._private_key_id,
            "private_key": this._private_key.replace(/\\n/g, '\n'),
            "client_email": this._client_email,
            "client_id": this._client_id,
            "auth_uri": this._auth_uri,
            "token_uri": this._token_uri,
            "auth_provider_x509_cert_url": this._auth_provider_x509_cert_url,
            "client_x509_cert_url": this._client_x509_cert_url,
            "universe_domain": this._universe_domain
        }


        this._isCordovaReady = false;


        if (typeof cordova !== 'undefined') {

            this._isCordovaReady = true;

        }



        this._status = 0;
        this._isPremium = 0;
        this._expiryTimeMillis = 0;
        this._paymentState = 0;
        this._productId = "";
        this._isSandboxFix = false;

        // prevent racing conditions
        this._activeProductsList = [];
        this._ownedProductId = "";    
        this._approvedProductId = ""; 
        this._verifiedProductId = ""; 
        
        // State Checks
        this._isStoreReady = false;
        this._isVerifying = false;
        
        // COMPLETE TRANSACTION DATA
        this._approvedToken = "";
        this._approvedTransactionID = "";
        this._approvedPurchaseDate = 0;
        this._approvedRawJSON = "{}";

        // GCP quota safety net
        this._lastCheckTimeMap = new Map();

        this._eventResponse = "";
        this._lastError = "";
       

    }

    _release() {
        super._release();
    }

    _setTestProperty(n) {
        //	this._testProperty = n;
    }

    _getTestProperty() {
        //return this._testProperty;
    }

    _saveToJson() {
        return {
            // data to be saved for savegames
        };
    }

    _loadFromJson(o) {
        // load state for savegames
    }


    _InitializeStore(productId, packageName) {
        if (this._isCordovaReady) {

            const store = CdvPurchase.store;

            // --- GLOBAL ERROR LISTENER ---
            store.error((error) => {
                if (error.code === CdvPurchase.ErrorCode.PAYMENT_CANCELLED) {
                    this._enableDebug && (this._eventResponse = "User Cancelled Purchase");
                    this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnPurchaseCancelled);
                } else {
                    this._lastError = `[Billing Error ${error.code}] ${error.message}`;
                    this._enableDebug && (this._eventResponse = this._lastError);
                    this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnStoreError);
                }
            });

            const idList = productId.split(",").map(id => id.trim());

            const productsToRegister = idList.map(id => ({
                id: id,
                type: CdvPurchase.ProductType.PAID_SUBSCRIPTION,
                platform: CdvPurchase.Platform.GOOGLE_PLAY
            }));

            store.register(productsToRegister);

            store.when().productUpdated((p) => {
                if (p.owned) {
                    this._ownedProductId = p.id;
                    this._enableDebug && (this._eventResponse = "On Product Owned: " + p.id);
                    this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnProductOwned);
                }
            });

            store.ready(() => {
                this._isStoreReady = true;
                this._enableDebug && (this._eventResponse = "On Store Ready");
                this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnStoreReady);
            });

            store.when().approved((transaction) => {
                const prod = transaction.products[0];

                if (prod) {
                    this._approvedProductId = prod.id;
                    this._approvedTransactionID = transaction.transactionId || "";
                    this._approvedPurchaseDate = transaction.purchaseDate ? transaction.purchaseDate.getTime() : 0;

                    const token = transaction.purchaseToken || (transaction.nativePurchase && transaction.nativePurchase.purchaseToken);

                    /*Create Raw JSON for backup in Firebase
                    Recommended use: https://www.construct.net/en/game-assets/addons/firebase-web-gt-mobile-gt-1881
                    */
                    const rawData = {
                        id: transaction.transactionId,
                        productId: prod.id,
                        token: token,
                        date: this._approvedPurchaseDate,
                        platform: "android"
                    };
                    this._approvedRawJSON = JSON.stringify(rawData);

                    if (token) {
                        this._approvedToken = token;
                        this._status = "PENDING";
                        this._isPremium = false;
                        this._enableDebug && (this._eventResponse = "On Approved: " + this._approvedTransactionID);
                        this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnApproved);
                        this._GetSubscriptionStatus(token, prod.id, packageName, 0);

                        transaction.finish();
                    }
                } else {
                    transaction.finish();
                }
            });

            store.initialize([CdvPurchase.Platform.GOOGLE_PLAY]);
        }
    }


    _PurchaseProduct(productId) {
        if (this._isCordovaReady) {
            const p = CdvPurchase.store.get(productId);
            if (p && p.getOffer()) {
                this._enableDebug && (this._eventResponse = "Opening Google Play Billing UI for: " + productId);
                p.getOffer().order();
            } else {
                this._enableDebug && (this._eventResponse = "Store not ready or Product ID not found.");
            }
        }
    }


    _GetSubscriptionStatus(token, productId, packageName, interval) {
        if (this._isCordovaReady) {
        const now = Date.now();

        const lastCheck = this._lastCheckTimeMap.get(productId) || 0;
        const intervalMs = interval * 60 * 1000;

        if (interval > 0 && (now - lastCheck < intervalMs)) {
            const remaining = Math.round((intervalMs - (now - lastCheck)) / 1000);
            this._enableDebug && (this._eventResponse = `Throttled: ${productId}. Retry in ${remaining}s`);
            this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnVerifyError);
            return;
        }

        this._lastCheckTimeMap.set(productId, now);

        this._isVerifying = true;
        const params = {
            purchaseToken: token,
            subscriptionId: productId,
            packageName: packageName,
            credentials: this._config
        };

        this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnVerificationStarted);

        cordova.plugins.GoogleSubVerify.getSubscriptionStatus(params, (res) => {
            this._isVerifying = false;

            this._status = res.status;
            this._isPremium = res.isPremium;
            this._expiryTimeMillis = res.expiryTimeMillis;
            this._paymentState = res.paymentState;
            this._productId = res.productId;
            this._isSandboxFix = res.isSandboxFix || false;

            // console.log(res.debugLog);
            this._verifiedProductId = res.productId;

            if (this._isPremium) {
                if (!this._activeProductsList.includes(res.productId)) {
                    this._activeProductsList.push(res.productId);
                }
                this._enableDebug && (this._eventResponse = "Verified: " + res.debugLog);
                this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnVerified);
            } else {
                this._enableDebug && (this._eventResponse = "Verification Failed: Expired/Invalid");
                this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnVerificationFailed);
            }

        }, (err) => {
            this._isVerifying = false;
            if (err.includes("410")) {
                this._enableDebug && (this._eventResponse = "Token Expired (410). User is not premium.");
                this._isPremium = false;
                this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnVerificationFailed);
            } else {
                this._lastError = err;
                this._enableDebug && (this._eventResponse = "System Error: " + err);
                this._trigger(C3.Plugins.EMI_INDO_AndroidBillingVerifier.Cnds.OnVerifyError);
            }
        });
       }
     }
    


}; 