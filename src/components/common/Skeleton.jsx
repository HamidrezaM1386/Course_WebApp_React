import Skeleton from "react-loading-skeleton";

const AppSkeleton = ({
  count = 1,
  height = 20,
  width = "100%",
  borderRadius = 8,
  circle = false,
  className = "",
}) => {
  return (
    <Skeleton
      count={count}
      height={height}
      width={width}
      borderRadius={borderRadius}
      circle={circle}
      className={className}
    />
  );
};

export default AppSkeleton;