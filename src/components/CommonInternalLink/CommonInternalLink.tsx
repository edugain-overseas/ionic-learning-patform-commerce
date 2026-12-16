import { Link } from "react-router-dom";
import { IonIcon, IonRippleEffect } from "@ionic/react";
import ArrowIcon from "../../assets/icons/arrow-right.svg";
import styles from "./CommonInternalLink.module.scss";

type CommonInternalLinkProps = {
  to?: string;
  text?: string;
  arrow?: boolean;
  className?: string;
  bgVariant?: "primary" | "dark" | "light";
};

const colors = {
  primary: "var(--ion-color-primary)",
  dark: "var(--ion-color-dark)",
  light: "var(--custom-bg-rgba-primary)",
};

const contrastColors = {
  primary: "var(--ion-color-primary-contrast)",
  dark: "var(--ion-color-primary-contrast)",
  light: "var(--ion-color-dark)",
};

const CommonInternalLink = ({
  to = "/",
  text = "Home",
  arrow = true,
  className = "",
  bgVariant = "primary",
}: CommonInternalLinkProps) => {
  return (
    <Link
      to={to}
      className={`${styles.link} ${className} ion-activatable`}
      style={{
        backgroundColor: colors[bgVariant],
        color: contrastColors[bgVariant],
      }}
    >
      <span>{text}</span>
      {arrow && <IonIcon src={ArrowIcon} />}
      <IonRippleEffect />
    </Link>
  );
};

export default CommonInternalLink;
