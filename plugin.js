
const SDK = globalThis.SDK;

////////////////////////////////////////////
// The plugin ID is how Construct identifies different kinds of plugins.
// *** NEVER CHANGE THE PLUGIN ID! ***
// If you change the plugin ID after releasing the plugin, Construct will think it is an entirely different
// plugin and assume it is incompatible with the old one, and YOU WILL BREAK ALL EXISTING PROJECTS USING THE PLUGIN.
// Only the plugin name is displayed in the editor, so to rename your plugin change the name but NOT the ID.
// If you want to completely replace a plugin, make it deprecated (it will be hidden but old projects keep working),
// and create an entirely new plugin with a different plugin ID.

const PLUGIN_ID = "EMI_INDO_AndroidBillingVerifier";
const PLUGIN_CATEGORY = "monetisation";

const PLUGIN_CLASS = SDK.Plugins.EMI_INDO_AndroidBillingVerifier = class EMI_INDO_AndroidBillingVerifierPlugin extends SDK.IPluginBase {
    constructor() {
        super(PLUGIN_ID);

        SDK.Lang.PushContext("plugins." + PLUGIN_ID.toLowerCase());

        this._info.SetName(globalThis.lang(".name"));
        this._info.SetDescription(globalThis.lang(".description"));
        this._info.SetCategory(PLUGIN_CATEGORY);
        this._info.SetAuthor("EMI_INDO");
        this._info.SetHelpUrl(globalThis.lang(".help-url"));
        this._info.SetIsSingleGlobal(true);
        this._info.SetRuntimeModuleMainScript("c3runtime/main.js");

        SDK.Lang.PushContext(".properties");

        this._info.SetProperties([

            new SDK.PluginProperty("text", "project-id", "xxxxx-sub-verify"),
            new SDK.PluginProperty("text", "private-key-id", "9008xxxxx"),
            new SDK.PluginProperty("text", "private-key", "-----BEGIN PRIVATE KEY-----\nMIxxxx"),
            new SDK.PluginProperty("text", "client-email", "xxx.iam.gserviceaccount.com"),
            new SDK.PluginProperty("text", "client-id", "11xxxxxx13"),
            new SDK.PluginProperty("text", "auth-uri", "https://accounts.google.com/o/oauth2/auth"),
            new SDK.PluginProperty("text", "token-uri", "https://oauth2.googleapis.com/token"),
            new SDK.PluginProperty("text", "auth_provider-cert-url", "https://www.googleapis.com/oauth2/v1/certs"),
            new SDK.PluginProperty("text", "client-cert-url", "https://www.googleapis.com/robot/v1/metadata/x509/xxxxxxxxxerify.iam.gserviceaccount.com"),
            new SDK.PluginProperty("text", "universe-domain", "googleapis.com"),
            new SDK.PluginProperty("group", "debug"),
            new SDK.PluginProperty("check", "is-debug", false),

        ]);


        this._info.AddCordovaPluginReference({
            id: "cordova-plugin-google-play-verify"
            });


        SDK.Lang.PopContext(); //.properties
        SDK.Lang.PopContext();
    }
};

PLUGIN_CLASS.Register(PLUGIN_ID, PLUGIN_CLASS); 