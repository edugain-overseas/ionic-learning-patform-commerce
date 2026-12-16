import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import courseCertificate from "../../assets/images/course_certificate_sample.webp";
import programCertificate from "../../assets/images/program_certificate_sample.webp";
import styles from "./HomeCertificate.module.scss";

const HomeCertificate = () => {
  return (
    <div className={styles.homeCertificate}>
      <h3>What do you get?</h3>
      <p>
        Your achievements are <b>recognized with a certificate of completion</b>
        , confirming the knowledge and skills gained during your course.
      </p>
      <Swiper
        className={styles.swiper}
        modules={[Pagination]}
        pagination={{
          clickable: true,
          bulletClass: styles.bullet,
          bulletActiveClass: styles.bulletActive,
          horizontalClass: styles.pagination,
        }}
      >
        <SwiperSlide>
          <div className={styles.imageWrapper}>
            <img
              src={courseCertificate}
              alt="course certificate"
              loading="eager"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.imageWrapper}>
            <img
              src={programCertificate}
              alt="course certificate"
              loading="eager"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeCertificate;
