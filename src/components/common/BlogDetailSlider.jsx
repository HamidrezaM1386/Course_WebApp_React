import AppSkeleton from "./Skeleton";

const BlogSliderSkeleton = ({ count = 3 }) => {
  return (
    <div className="mt-4 grid w-full grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex min-h-[285px] w-full max-w-[360px] flex-col justify-center gap-4 rounded-[32px] bg-default-light p-3 shadow-3xl"
        >

          <div className="my-4 flex items-center justify-center">
            <AppSkeleton width={120} height={120} borderRadius={12} />
          </div>

    
          <div className="flex justify-center px-2 py-2">
            <AppSkeleton width="75%" height={18} />
          </div>

         
          <div className="flex items-center justify-center gap-3">
            <AppSkeleton width={65} height={13} />
            <AppSkeleton width={75} height={13} />
            <AppSkeleton width={35} height={13} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogSliderSkeleton;