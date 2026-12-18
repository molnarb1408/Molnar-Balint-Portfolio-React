import { Fade } from "react-awesome-reveal";
import { useTranslation } from "react-i18next";
import { illustration, skillsSection } from "../portfolio.tsx";
import { useStyle } from "../hooks/useStyle.tsx";
import SoftwareSkill from "../components/SoftwareSkill.tsx";
import codingPerson from "../assets/lottie/codingPerson.json";
import DisplayLottie from "../components/DisplayLottie.tsx";


export default function Skills() {
  const { t } = useTranslation();
  const { isDark } = useStyle();
  const skillItems = t("skills.items", { returnObjects: true });
  if (!skillsSection.display) {
    return null;
  }
  return (
    <div className={isDark ? "dark-mode main" : "main"} id="skills">
      <div className="skills-main-div">
        <Fade direction="left" duration={1000} className="skills-image-div" triggerOnce>
          <div className="skills-image-div">
            {illustration.animated ? (
              <DisplayLottie animationData={codingPerson} />
            ) : (
              <img
                alt="placeholder"
                src={new URL("../../assets/images/placeholder.webp", import.meta.url).href}
              />
            )}
          </div>
        </Fade>
        <Fade direction="right" duration={1000} triggerOnce>
          <div className="skills-text-div">
            <h1
              className={isDark ? "dark-mode skills-heading" : "skills-heading"}
            >
              {t("skills.title")}{" "}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle skills-text-subtitle"
                  : "subTitle skills-text-subtitle"
              }
            >
              {t("skills.subTitle")}
            </p>
            <SoftwareSkill />
            <div>
              {skillItems.map((skills, i) => {
                return (
                  <p
                    key={i}
                    className={
                      isDark
                        ? "dark-mode subTitle skills-text"
                        : "subTitle skills-text"
                    }
                  >
                    {skills}
                  </p>
                );
              })}
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
