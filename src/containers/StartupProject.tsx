import { bigProjects } from "../portfolio.tsx";
import { Fade } from "react-awesome-reveal";
import type { ParseKeys } from "i18next";
import { useTranslation } from "react-i18next";
import { useStyle } from "../hooks/useStyle.tsx";

export default function StartupProject() {
  function openUrlInNewTab(url?: string) {
    if (!url) {
      return;
    }
    const win = window.open(url, "_blank");
    win?.focus();
  }

  const { t } = useTranslation();
  const { isDark } = useStyle();
  if (!bigProjects.display) {
    return null;
  }
  return (
    <Fade direction="up" duration={800} triggerOnce>
      <div className="main" id="projects">
        <div>
          <h1 className="skills-heading">{t("projects.title")}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {t("projects.subtitle")}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project) => {
              return (
                <div
                  key={project.id}
                  className={
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light"
                  }
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.projectName}
                        className="card-image"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h5
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h5>
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {t(`projects.items.${project.id}.desc`)}
                    </p>
                    {project.footerLink ? (
                      <div className="project-card-footer">
                        {project.footerLink.map((link) => {
                          return (
                            <span
                              key={link.id}
                              className={
                                isDark ? "dark-mode project-tag" : "project-tag"
                              }
                              onClick={() => openUrlInNewTab(link.url)}
                            >
                              {t(`projects.items.${project.id}.links.${link.id}` as ParseKeys)}
                            </span>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
