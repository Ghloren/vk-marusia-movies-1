import React from "react";
import styles from "../styles/Footer.module.scss";
import vk from "../assets/svg/vk.svg";
import youtube from "../assets/svg/youtube.svg";
import ok from "../assets/svg/ok.svg";
import telegram from "../assets/svg/telegram.svg";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_social}>
        <a href="#">
          <img src={vk} alt="Лого ВК" />
        </a>
        <a href="#">
          <img src={youtube} alt="Лого Youtube" />
        </a>
        <a href="#">
          <img src={ok} alt="Лого OK" />
        </a>
        <a href="#">
          <img src={telegram} alt="Лого Telegram" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
