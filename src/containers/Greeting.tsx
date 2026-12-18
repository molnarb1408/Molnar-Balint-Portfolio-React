import { Fade } from "react-awesome-reveal";
import { useTranslation } from "react-i18next";
import landingPerson from "../assets/lottie/landingPerson.json";
import DisplayLottie from "../components/DisplayLottie.tsx";
import SocialMedia from "../components/SocialMedia.tsx";
import Button from "../components/Button.tsx";
import { illustration, greeting } from "../portfolio.tsx";
import { useStyle } from "../hooks/useStyle.tsx";
import CV_hu from '../assets/cv/CV_Molnar_Balint_HU.pdf';
import CV_en from '../assets/cv/CV_Molnar_Balint_EN.pdf';

export default function Greeting() {
  const { t } = useTranslation();
  const { isDark } = useStyle();

  if (!greeting.displayGreeting) {
    return null;
  }

  return (
    <Fade direction="up" duration={2000} triggerOnce>
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {t("greeting.title")}{" "}
                <span className="wave-emoji">{"👋"}</span>
              </h1>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {t("greeting.subTitle")}
              </p>
              <div id="resume" className="empty-div"></div>
              <SocialMedia />
              <div className="button-greeting-div">
                <Button text={t("greeting.contactButton")} href="#contact" className={undefined} newTab={undefined} isDownload={undefined} downloadFile={undefined} />
                {greeting.resumeLink && (
                  <Button
                    text={t("greeting.resumeHu")}
                    href={CV_hu}
                    isDownload
                    downloadFile="CV_Molnar_Balint_HU.pdf" className={undefined} newTab={undefined} />
                )}
                {greeting.resumeLink && (
                  <Button
                    text={t("greeting.resumeEn")}
                    href={CV_en}
                    isDownload
                    downloadFile="CV_Molnar_Balint_EN.pdf" className={undefined} newTab={undefined} />
                )}
              </div>
            </div>
          </div>
          <Fade direction="right" duration={3000} triggerOnce>
            <div className="greeting-image-div">
              {illustration.animated ? (
                <DisplayLottie animationData={landingPerson} />
              ) : (
                <img
                  alt="placeholder"
                  src={new URL("../../assets/images/placeholder.webp", import.meta.url).href}
                />
              )}
            </div>
          </Fade>
        </div>
      </div>
    </Fade>
  );
}
