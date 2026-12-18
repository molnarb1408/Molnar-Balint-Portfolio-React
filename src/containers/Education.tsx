import { useTranslation } from "react-i18next";
import EducationCard from "../components/EducationCard.tsx";
import {educationInfo} from "../portfolio.tsx";

export default function Education() {
  const { t } = useTranslation();
  if (educationInfo.display) {
    return (
      <div className="education-section" id="education">
        <h1 className="education-heading">{t("education.title")}</h1>
        <div className="education-card-container">
          {educationInfo.schools.map((school) => (
            <EducationCard
              key={school.id}
              school={{
                logo: school.logo,
                schoolName: t(`education.items.${school.id}.schoolName`),
                subHeader: t(`education.items.${school.id}.subHeader`),
                duration: t(`education.items.${school.id}.duration`),
                desc: t(`education.items.${school.id}.desc`),
                descBullets: t(`education.items.${school.id}.bullets`, { returnObjects: true }),
              }}
            />
          ))}
        </div>
      </div>
    );
  }
  return null;
}
