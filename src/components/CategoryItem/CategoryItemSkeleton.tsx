import React from "react";
import { IonSkeletonText } from "@ionic/react";
import styles from "./CategoryItem.module.scss";

const CategoryItemSkeleton: React.FC = () => {
  return (
    <li className={styles.categoriesItem} aria-hidden="true">
      <div className={styles.link} style={{ pointerEvents: "none" }}>
        <div className={styles.contentWrapper}>
          <div className={styles.iconContainer}>
            <IonSkeletonText
              animated
              style={{
                width: "48rem",
                height: "48rem",
                borderRadius: "8rem",
                margin: 0,
              }}
            />
          </div>

          <div className={styles.textContainer} style={{ width: "100%" }}>
            <h3 style={{ margin: 0 }}>
              <IonSkeletonText
                animated
                style={{
                  width: "75%",
                  height: "32rem",
                  borderRadius: "4rem",
                  margin: "0 0 6rem 0",
                }}
              />
            </h3>
            <p style={{ margin: 0 }}>
              <IonSkeletonText
                animated
                style={{
                  width: "45%",
                  height: "10rem",
                  borderRadius: "4rem",
                  margin: 0,
                }}
              />
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CategoryItemSkeleton;
