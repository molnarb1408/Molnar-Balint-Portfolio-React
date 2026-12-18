import { useTranslation } from "react-i18next";
import { useStyle } from "../hooks/useStyle";

export default function Footer() {
  const { t } = useTranslation();
  const { isDark } = useStyle();
  const year = new Date().getFullYear();

  return (
    <div className="footer-div">
      <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
        {t("footer.rights", { year })}
      </p>
    </div>
  );
}