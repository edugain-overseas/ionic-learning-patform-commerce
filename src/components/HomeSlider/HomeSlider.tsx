import { ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { remToPx } from "../../utils/pxToRem";
import styles from "../HomeSliderSection/HomeSliderSection.module.scss";

type HomeSliderProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
};

const HomeSlider = <T,>({ items, renderItem }: HomeSliderProps<T>) => {
  return (
    <Swiper
      className={styles.swiper}
      spaceBetween={remToPx(8)}
      slidesPerView="auto"
      style={{ padding: "16rem 18rem 16rem" }}
    >
      {items.map((item, index) => (
        <SwiperSlide
          key={index}
          className={styles.slide}
          style={{ width: "252rem" }}
        >
          {renderItem(item, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HomeSlider;
