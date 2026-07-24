export default {
  expo: {
    name: "InvestCapital Hub",
    slug: "investcapital-hub",
    version: "1.0.0",
    scheme: "investcapital",
    orientation: "default",
    icon: "./assets/images/icon.png",
    userInterfaceStyle: "dark",
    splash: {
      image: "./assets/images/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#0f172a"
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.investcapital.hub"  // ✅ Agregar para iOS
    },
    android: {
      package: "com.investcapital.hub",          // ✅ Agregar para Android
      softwareKeyboardLayoutMode: "pan"
    },
    web: {
      favicon: "./assets/images/favicon.png"
    },
    extra: {
      eas: {
        projectId: "9b04a215-25ec-4b93-a84e-b3425558f0d8"
      }
    }
  }
};