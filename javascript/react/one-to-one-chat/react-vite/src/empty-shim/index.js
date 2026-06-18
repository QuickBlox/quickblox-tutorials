// Stub for NativeScript/Node XMPP shims that QuickBlox SDK declares as
// dependencies but only requires when running on those platforms. In the
// browser they're dead-branched after Utils.getEnv() — but bundlers still
// try to resolve them at build time.
module.exports = {}
