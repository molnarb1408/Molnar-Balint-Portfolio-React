import DisplayLottie from "../components/DisplayLottie.tsx";
import { useTranslation } from "react-i18next";
import { splashScreen } from "../portfolio.tsx";
import { useStyle } from "../hooks/useStyle.tsx";

export default function SplashScreen() {
  const { t } = useTranslation();
  const { isDark } = useStyle();
  return (
    <div className={isDark ? "dark-mode splash-container" : "splash-container"}>
      <div className="splash-animation-container">
        <DisplayLottie animationData={splashScreen.animation} />
      </div>
      <div className="splash-title-container">
        <span className="grey-color"> &lt;</span>
        <span className="splash-title">{t("person.name")}</span>
        <span className="grey-color">/&gt;</span>
      </div>
    </div>
  );
}
