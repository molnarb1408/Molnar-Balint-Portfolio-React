import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Top() {
  const { t } = useTranslation();
  function TopEvent() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  useEffect(() => {
    function scrollFunction() {
      const button = document.getElementById("topButton");
      if (!button) return;
      if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        button.style.visibility = "visible";
      } else {
        button.style.visibility = "hidden";
      }
    }

    scrollFunction(); // kezdeti állapot
    window.addEventListener("scroll", scrollFunction);
    return () => window.removeEventListener("scroll", scrollFunction);
  }, []);

  return (
    <button onClick={TopEvent} id="topButton" title={t("ui.goToTop")}>
      <i className="fas fa-arrow-up" aria-hidden="true"></i>
    </button>
  );
}
