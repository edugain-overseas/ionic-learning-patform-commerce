import { useMemo } from "react";
import { getBrandTints } from "../../utils/getBrandTints";
import { serverName } from "../../http/server";

type CategoryIconProps = {
  icon?: string;
  color: string;
  size?: string;
  borderWidth?: string;
  borderRadius?: string;
  iconSize?: string;
};

const CategoryIcon = ({
  icon,
  color,
  size = "48rem",
  borderWidth = "1.6rem",
  borderRadius = "8rem",
  iconSize = "25.6rem",
}: CategoryIconProps) => {
  const outerStyle = useMemo(
    () => ({
      ...getBrandTints(color),
      width: size,
      height: size,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "var(--brand-lightest)",
      border: `${borderWidth} solid var(--brand-light)`,
      borderRadius,
      flexShrink: 0,
    }),
    [color, size, borderWidth, borderRadius],
  );

  const innerStyle = useMemo(() => {
    const mask = icon
      ? `url("${serverName}${encodeURI(icon)}") center / contain no-repeat`
      : "none";
    return {
      width: iconSize,
      height: iconSize,
      backgroundColor: "var(--brand-color)",
      WebkitMask: mask,
      mask,
    };
  }, [icon, iconSize]);

  return (
    <div style={outerStyle}>
      <div style={innerStyle} />
    </div>
  );
};

export default CategoryIcon;
