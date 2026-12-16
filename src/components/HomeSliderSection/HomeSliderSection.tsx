import { ReactNode } from "react";
import { IonIcon } from "@ionic/react";
import { Link } from "react-router-dom";
import ArrowIcon from "../../assets/icons/arrow-right.svg";
import HomeSlider from "../HomeSlider/HomeSlider";
import CommonInternalLink from "../CommonInternalLink/CommonInternalLink";
import styles from "./HomeSliderSection.module.scss";

type HomeSliderSectionProps<T> = {
  title: string;
  link: string;
  linkInline?: boolean;
  linkText?: string;
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
};

const HomeSliderSection = <T,>({
  title,
  link,
  linkInline = true,
  linkText,
  items,
  renderItem,
}: HomeSliderSectionProps<T>) => {
  return (
    <div>
      <div className={styles.header}>
        <h3>{title}</h3>
        {linkInline && (
          <Link to={link}>
            <span>Show all</span>
            <IonIcon src={ArrowIcon} />
          </Link>
        )}
      </div>
      <HomeSlider items={items} renderItem={renderItem} />
      {!linkInline && linkText && (
        <CommonInternalLink to={link} text={linkText} className={styles.sliderBlockLink} bgVariant="dark"/>
      )}
    </div>
  );
};

export default HomeSliderSection;
