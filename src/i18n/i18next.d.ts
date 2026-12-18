import "i18next";
import type { resources } from "./index";

// Type-safe translation keys: t("nav.skils") is a compile error.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: (typeof resources)["hu"];
  }
}
