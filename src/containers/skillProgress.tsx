import { illustration, techStack } from "../portfolio.tsx";
import { Fade } from "react-awesome-reveal";
import { useTranslation } from "react-i18next";
import Build from "../assets/lottie/build.json";
import DisplayLottie from "../components/DisplayLottie.tsx";

export default function StackProgress() {
  const { t } = useTranslation();
  if (techStack.viewSkillBars) {
    return (
      <Fade direction="up" duration={500} triggerOnce>
        <div className="skills-container">
          <div className="skills-bar">
            <h1 className="skills-heading">{t("stack.title")}</h1>
            {techStack.experience.map((exp, i) => {
              const progressStyle = {
                width: exp.progressPercentage
              };
              return (
                <div key={i} className="skill">
                  <p>{t(`stack.items.${exp.id}`)}</p>
                  <div className="meter">
                    <span style={progressStyle}></span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="skills-image">
            {illustration.animated ? (
              <DisplayLottie animationData={Build} />
            ) : (
              <img
                alt="placeholder"
                src={new URL("../../assets/images/placeholder.webp", import.meta.url).href}
              />
            )}
          </div>
        </div>
      </Fade>
    );
  }
  return null;
}
