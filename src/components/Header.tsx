import { useTranslation } from "react-i18next";
import ToggleSwitch from "./ToggleSwitch.tsx";
import LanguageSwitcher from "./LanguageSwitcher.tsx";
import { useHeadroom } from "../hooks/useHeadroom.tsx";
import { useStyle } from "../hooks/useStyle.tsx";
import { workExperiences, skillsSection, openSource, achievementSection, resumeSection } from "../portfolio.tsx";

function Header() {
  const { t } = useTranslation();
  const visible = useHeadroom(50); // 50px után kezd reagálni
  const { isDark } = useStyle();
  const viewExperience: boolean = workExperiences.display;
  const viewOpenSource: boolean = openSource.display;
  const viewSkills: boolean = skillsSection.display;
  const viewAchievement: boolean = achievementSection.display;
  const viewResume: boolean = resumeSection.display;

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.3s ease-in-out",
      }}
    >
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="/" className="logo">
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{t("person.name")}</span>
          <span className="grey-color">/&gt;</span>
        </a>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label
          className="menu-icon"
          htmlFor="menu-btn"
          style={{ color: "white" }}
        >
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </label>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          {viewSkills && (
            <li>
              <a href="#skills">{t("nav.skills")}</a>
            </li>
          )}
          {viewExperience && (
            <li>
              <a href="#experience">{t("nav.experience")}</a>
            </li>
          )}
          {viewAchievement && (
            <li>
              <a href="#achievements">{t("nav.achievements")}</a>
            </li>
          )}
          {viewResume && (
            <li>
              <a href="#resume">{t("nav.resume")}</a>
            </li>
          )}
          {viewOpenSource && (
            <li>
              <a href="#opensource">{t("nav.github")}</a>
            </li>
          )}
          <li>
            <a href="#contact">{t("nav.contact")}</a>
          </li>
          <li className="lang-switch-item">
            <LanguageSwitcher />
          </li>
          <li>
            <a>
              <ToggleSwitch />
            </a>
          </li>
        </ul>
      </header>
    </div>
  );
}
export default Header;
