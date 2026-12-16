import { FC, ReactNode, useEffect, useState } from "react";
import styles from "./BottomDrawer.module.scss";

type BottomDrawerProps = {
  hidden?: boolean;
  className?: string;
  children?: ReactNode;
};

const BottomDrawer: FC<BottomDrawerProps> = ({
  hidden = false,
  className = "",
  children,
}) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className={`${styles.container} ${hidden ? styles.hidden : ""} ${
        isReady ? styles.animated : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default BottomDrawer;
