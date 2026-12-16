import { MouseEvent } from "react";
import { useIonRouter } from "@ionic/react";
import { flyToBasket } from "../../utils/flyToTarget";
import { useBasket } from "../../context/BasketContext";
import styles from "./BuyCourseBtn.module.scss";
import CommonButton from "../CommonButton/CommonButton";

const BuyCourseBtn = ({
  courseId,
  className,
}: {
  courseId: number;
  className?: string;
}) => {
  const basket = useBasket();
  const router = useIonRouter();

  const isCourseInBasket =
    basket?.items.findIndex((item) => item.id === courseId) !== -1;

  const toggleItem = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const buttonEl = e.currentTarget;

    if (isCourseInBasket) {
      basket?.toggleItemToBasket(courseId);
    } else {
      flyToBasket(buttonEl)
        ?.onFinish(() => basket?.toggleItemToBasket(courseId))
        .play();
    }
  };

  const handleOpenNavigateToBasket = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    router.push("/basket");
  };

  return (
    <CommonButton
      label={isCourseInBasket ? "Open cart" : "Add to cart"}
      onClick={isCourseInBasket ? handleOpenNavigateToBasket : toggleItem}
      backgroundColor={
        isCourseInBasket ? "var(--ion-color-light)" : "var(--ion-color-primary)"
      }
      className={`${styles.buyCourseBtn} ${className}`}
    />
  );
};

export default BuyCourseBtn;
