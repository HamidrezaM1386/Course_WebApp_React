import AppSkeleton from "./Skeleton";

const BlogCommentSkeleton = ({ count = 3, compact = false }) => {
  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={`rounded-2xl p-5 ${
            compact
              ? "rounded-xl bg-default-gray"
              : "border border-light-gray bg-default-light"
          }`}
        >
          {/* Comment Header */}
          <div className="flex items-center justify-between gap-3">
            <AppSkeleton width={compact ? 100 : 120} height={14} />
            <AppSkeleton width={75} height={13} />
          </div>

          {/* Comment Title */}
          <div className="mt-4">
            <AppSkeleton width="45%" height={17} />
          </div>

          {/* Comment Description */}
          <div className="mt-3 space-y-2">
            <AppSkeleton count={2} height={13} />
          </div>

          {/* Like and Dislike */}
          {!compact && (
            <div className="mt-5 flex items-center gap-5">
              <AppSkeleton width={50} height={20} />
              <AppSkeleton width={50} height={20} />
            </div>
          )}

          {/* Replies */}
          {!compact && (
            <div className="mt-5 space-y-3 border-r-2 border-purple-primary pr-4">
              <AppSkeleton width="80%" height={14} />
              <AppSkeleton width="60%" height={14} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default BlogCommentSkeleton;