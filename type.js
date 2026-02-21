
const SDK = globalThis.SDK;

const PLUGIN_CLASS = SDK.Plugins.EMI_INDO_AndroidBillingVerifier;

PLUGIN_CLASS.Type = class EMI_INDO_AndroidBillingVerifierPluginType extends SDK.ITypeBase
{
	constructor(sdkPlugin, iObjectType)
	{
		super(sdkPlugin, iObjectType);
	}
};