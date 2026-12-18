import { useTranslation } from "react-i18next";
import ExperienceCard from "../components/ExperienceCard.tsx";
import { workExperiences } from "../portfolio.tsx";
import { Fade } from "react-awesome-reveal";

export default function WorkExperience() {
  const { t } = useTranslation();
  if (workExperiences.display) {
    return (
      <div id="experience">
        <Fade direction="up" duration={800} triggerOnce>
          <div className="experience-container" id="workExperience">
            <div>
              <h1 className="experience-heading">{t("experience.title")}</h1>
              <div className="experience-cards-div">
                {workExperiences.experience.map((card) => {
                  return (
                    <ExperienceCard
                      key={card.id}
                      cardInfo={{
                        company: card.company,
                        desc: t(`experience.items.${card.id}.desc`),
                        date: t(`experience.items.${card.id}.date`),
                        companylogo: card.companylogo,
                        role: t(`experience.items.${card.id}.role`),
                        descBullets: t(`experience.items.${card.id}.bullets`, { returnObjects: true }),
                      }}
                      backgroundColor={card.backgroundColor}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </Fade>
      </div>
    );
  }
  return null;
}
