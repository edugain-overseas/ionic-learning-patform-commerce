import React from "react";
import { IonSkeletonText } from "@ionic/react";
import { useListStyle } from "../../context/ListStyleContext";
import styles from "./CourseItem.module.scss";

interface CourseItemSkeletonProps {
  variant?: "card" | "row";
  boughtVariant?: "default" | "bought";
}

const CourseItemSkeleton: React.FC<CourseItemSkeletonProps> = ({
  variant = "row",
  boughtVariant = "default",
}) => {
  return (
    <li className={styles.itemWrapper} aria-hidden="true">
      <div
        className={`${styles.link} ${variant === "row" ? styles.row : ""}`}
        style={{ pointerEvents: "none" }}
      >
        {variant === "card" && (
          <div className={styles.courseAvatarWrapper}>
            <IonSkeletonText
              animated
              style={{
                width: "100%",
                height: "100%",
                margin: 0,
                borderRadius: "inherit",
              }}
            />
          </div>
        )}

        <div className={styles.courseInfo}>
          <h3 className={styles.courseTitle}>
            <IonSkeletonText
              animated
              style={{ width: "85%", height: "18rem", borderRadius: "4rem" }}
            />
          </h3>

          <div className={styles.categoryInfo}>
            <IonSkeletonText
              animated
              style={{
                width: "4rem",
                height: "4rem",
                borderRadius: "1rem",
                margin: 0,
                flexShrink: 0,
                marginInline: "2rem 8rem",
              }}
            />
            <IonSkeletonText
              animated
              style={{
                width: "40%",
                height: "14rem",
                borderRadius: "4rem",
              }}
            />
          </div>

          <div className={styles.btnsWrapper}>
            {boughtVariant === "bought" ? (
              <>
                <div className={styles.progress} style={{ width: "100%" }}>
                  <IonSkeletonText
                    animated
                    style={{
                      width: "140rem",
                      height: "12rem",
                      borderRadius: "4rem",
                      margin: 0,
                    }}
                  />
                </div>
                <IonSkeletonText
                  animated
                  style={{
                    width: "36rem",
                    height: "24rem",
                    borderRadius: "4rem",
                    margin: 0,
                  }}
                />
              </>
            ) : (
              <>
                <IonSkeletonText
                  animated
                  style={{
                    width: "65rem",
                    height: "14rem",
                    borderRadius: "4rem",
                    margin: 0,
                  }}
                />
                <IonSkeletonText
                  animated
                  style={{
                    width: "66rem",
                    height: "24rem",
                    borderRadius: "4rem",
                    margin: 0,
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

export default CourseItemSkeleton;
