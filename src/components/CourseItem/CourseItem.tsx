import React, { useRef } from "react";
import { IonRippleEffect, IonRouterLink } from "@ionic/react";
import { CourseType, useCourses } from "../../context/CoursesContext";
import { serverName } from "../../http/server";
import { getBrandTints } from "../../utils/getBrandTints";
import CardPrice from "../CardPrice/CardPrice";
import ProgressBar from "../ProgressBar/ProgressBar";
import CardGrade from "../CardGrade/CardGrade";
import BuyCourseBtn from "../BuyCourseBtn/BuyCourseBtn";
import styles from "./CourseItem.module.scss";

interface CourseItemTypes {
  course: CourseType;
  variant?: "card" | "row";
}

const SaleBadge = ({
  price,
  old_price,
}: {
  price: number;
  old_price?: number;
}) => {
  if (!old_price || old_price <= price) return null;
  const discount = Math.round(((old_price - price) / old_price) * 100);

  return (
    <div className={styles.saleBadleContainer}>
      <span>-{discount}%</span>
    </div>
  );
};

const CourseItem: React.FC<CourseItemTypes> = ({ course, variant = "row" }) => {
  const itemRef = useRef<HTMLLIElement>(null);
  const categoies = useCourses()?.categories;

  const isCourseCompleted = course.progress === 100;

  const category = categoies?.find((cat) => cat.id === course.category_id);

  return (
    <li className={styles.itemWrapper} ref={itemRef}>
      <IonRouterLink
        className={`${styles.link} ${
          variant === "row" ? styles.row : ""
        } ion-activatable`}
        routerLink={`/course/${course.id}` + `${course.bought ? "/tasks" : ""}`}
        routerDirection="forward"
        style={getBrandTints(category?.brand_color)}
      >
        <div className={styles.content}>
          <div
            className={styles.courseAvatarWrapper}
            style={{
              backgroundImage: `url(${encodeURI(
                `${serverName}/${course.image_path}`,
              )})`,
            }}
          >
            <div className={styles.imageWrapper}>
              <div
                style={{
                  backgroundImage: `url(${encodeURI(
                    `${serverName}/${course.image_path}`,
                  )})`,
                }}
              ></div>
            </div>
          </div>
          <div className={styles.courseInfo}>
            <h3 className={styles.courseTitle}>
              <span>{course.title}</span>
            </h3>
            <div className={styles.categoryInfo}>
              <div className={styles.brandTints} />
              <p className={styles.categoryTitle}>{category?.title}</p>
            </div>
            <div className={styles.btnsWrapper}>
              {course.bought ? (
                <>
                  <div className={styles.progress}>
                    Progress:{" "}
                    <ProgressBar
                      value={course.progress}
                      width={128}
                      height={10}
                      showValue={false}
                    />
                  </div>
                  <CardGrade
                    grade={course.grade}
                    showLetter={isCourseCompleted}
                  />
                </>
              ) : (
                <>
                  <CardPrice oldPrice={course.old_price} price={course.price} />
                  <BuyCourseBtn courseId={course.id} />
                </>
              )}
            </div>
          </div>
        </div>
        <IonRippleEffect></IonRippleEffect>
        <SaleBadge price={course.price} old_price={course.old_price} />
      </IonRouterLink>
    </li>
  );
};

export default CourseItem;
