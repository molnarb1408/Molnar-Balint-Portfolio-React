import type { ParseKeys } from "i18next";
import { Fade } from "react-awesome-reveal";
import { useTranslation } from "react-i18next";
import { achievementSection } from "../portfolio.tsx";
import { useStyle } from "../hooks/useStyle.tsx";
import AchievementCard from "../components/AchievementCard.tsx";

export default function Achievement() {
  const { t } = useTranslation();
  const { isDark } = useStyle();
  if (!achievementSection.display) {
    return null;
  }
  return (
    <Fade direction="up" duration={800} triggerOnce>
      <div className="main" id="achievements">
        <div className="achievement-main-div">
          <div className="achievement-header">
            <h1
              className={
                isDark
                  ? "dark-mode heading achievement-heading"
                  : "heading achievement-heading"
              }
            >
              {t("achievements.title")}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle achievement-subtitle"
                  : "subTitle achievement-subtitle"
              }
            >
              {t("achievements.subtitle")}
            </p>
          </div>
          <div className="achievement-cards-div">
            {achievementSection.achievementsCards.map((card) => {
              return (
                <AchievementCard
                  key={card.id}
                  cardInfo={{
                    title: t(`achievements.items.${card.id}.title`),
                    description: t(`achievements.items.${card.id}.subtitle`),
                    image: card.image,
                    imageAlt: card.imageAlt,
                    footer: card.footerLink.map((link) => ({
                      name: t(`achievements.items.${card.id}.links.${link.id}` as ParseKeys),
                      url: link.url,
                    }))
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
