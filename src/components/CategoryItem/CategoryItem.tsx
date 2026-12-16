import React from "react";
import { IonRippleEffect, IonRouterLink, IonText } from "@ionic/react";
import { CategoryType, useCourses } from "../../context/CoursesContext";
import { getBrandTints } from "../../utils/getBrandTints";
import { formatCount } from "../../utils/formatCount";
import CategoryIcon from "./CategoryIcon";
import styles from "./CategoryItem.module.scss";

interface CategoryItemTypes {
  category: CategoryType;
  index: number;
}

const CategoryItem: React.FC<CategoryItemTypes> = ({ category, index }) => {
  const courseCountByCategory = useCourses()?.courseCountByCategory;

  const categoryCoursesCount = courseCountByCategory?.get(category.id) || 0;

  return (
    <li
      key={category.id}
      className={`${styles.categoriesItem} ion-activatable`}
      style={getBrandTints(category.brand_color)}
    >
      <IonRouterLink
        className={`${styles.link} ion-activatable`}
        routerLink={`/category/${category.id}`}
      >
        <div className={styles.contentWrapper}>
          <CategoryIcon
            icon={category.brand_icon}
            color={category.brand_color}
          />
          <div className={styles.textContainer}>
            <IonText>
              <h3 style={{ margin: 0 }}>
                <span>{category.title}</span>
              </h3>
            </IonText>
            <IonText>
              <p>{formatCount(categoryCoursesCount, "course", "courses")}</p>
            </IonText>
          </div>
        </div>
        <IonRippleEffect></IonRippleEffect>
      </IonRouterLink>
    </li>
  );
};

export default CategoryItem;
