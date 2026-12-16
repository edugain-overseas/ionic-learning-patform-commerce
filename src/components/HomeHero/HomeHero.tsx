import { FC } from "react";
import { IonIcon } from "@ionic/react";
import { useAuthUi } from "../../context/AuthUIContext";
import ArrowIcon from "../../assets/icons/arrow-right.svg";
import CommonInternalLink from "../CommonInternalLink/CommonInternalLink";
import styles from "./HomeHero.module.scss";

const HomeHero: FC = () => {
  const authUiInterface = useAuthUi();

  return (
    <div className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.heroTitle}>
          Online Learning is <span className={styles.accentColor}>Now</span>
          <br />
          in Your Hands
        </h1>
        <h2 className={styles.benefitsText}>
          You will acquire the skills necessary to
          <br /> achieve success in today's business world.
        </h2>

        <div className={styles.heroCTA}>
          <CommonInternalLink to="/courses" text="View all courses" />
          <button onClick={() => authUiInterface?.openAuthUI("sing-up")}>
            <span>Register</span>
            <IonIcon src={ArrowIcon} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeHero;
