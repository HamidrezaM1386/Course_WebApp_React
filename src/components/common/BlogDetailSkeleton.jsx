import AppSkeleton from "./Skeleton";

const BlogDetailSkeleton = () => {
  return (
    <main  className="mt-20 min-h-screen w-full [direction:rtl] min-w-0 overflow-x-clip bg-background-default-bg px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <AppSkeleton width={20} height={20} />
          <AppSkeleton width={45} height={16} />
          <AppSkeleton width={10} height={16} />
          <AppSkeleton width={55} height={16} />
          <AppSkeleton width={10} height={16} />
          <AppSkeleton width={90} height={16} />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.58fr)] xl:gap-10">
          {/* Blog Content */}
          <section className="min-w-0">
            <header className="mb-5 space-y-3 sm:mb-7">
              <AppSkeleton width="75%" height={30} />
              <AppSkeleton count={2} height={14} />
            </header>

            {/* Blog Image */}
            <AppSkeleton
              width="100%"
              height={350}
              borderRadius={16}
            />

            {/* Tags and Reactions */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <AppSkeleton width={65} height={26} borderRadius={30} />
                <AppSkeleton width={85} height={26} borderRadius={30} />
                <AppSkeleton width={70} height={26} borderRadius={30} />
              </div>

              <div className="flex items-center gap-4">
                <AppSkeleton width={45} height={20} />
                <AppSkeleton width={45} height={20} />
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="flex min-w-0 flex-col gap-5 sm:gap-6">
            {/* Blog Information */}
            <section className="rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_8px_25px_rgba(98,70,223,0.12)] sm:px-7 sm:py-6 lg:px-8 lg:py-10">
              <AppSkeleton width={120} height={22} />

              <div className="mt-7 space-y-6">
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3"
                  >
                    <AppSkeleton width="40%" height={18} />
                    <AppSkeleton width="30%" height={18} />
                  </div>
                ))}
              </div>

              {/* Favorite Button */}
              <div className="mt-6">
                <AppSkeleton
                  width="100%"
                  height={40}
                  borderRadius={30}
                />
              </div>

              {/* Author */}
              <div className="mt-5 flex items-center gap-3 rounded-full border border-light-gray bg-default-light p-2">
                <AppSkeleton circle width={48} height={48} />

                <div className="flex-1 space-y-2">
                  <AppSkeleton width="45%" height={14} />
                  <AppSkeleton width="65%" height={11} />
                </div>
              </div>
            </section>

            {/* Blog Rating */}
            <section className="rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_0_20px_rgba(98,70,223,0.12)] sm:p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-8">
                  <AppSkeleton width="85%" height={20} />

                  <div className="flex gap-2">
                    {Array.from({ length: 5 }, (_, index) => (
                      <AppSkeleton
                        key={index}
                        width={22}
                        height={22}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-8">
                  <AppSkeleton width="65%" height={20} />
                  <AppSkeleton width="90%" height={16} />
                </div>
              </div>
            </section>
          </aside>

          {/* Blog Description */}
          <section className="min-w-0 rounded-3xl bg-default-light px-4 py-6 shadow-[0_0_24px_rgba(98,70,223,0.06)] sm:px-7 sm:py-8 lg:col-span-2 lg:px-8 lg:py-10">
            <AppSkeleton width={110} height={28} />

            <div className="mt-6 space-y-3">
              <AppSkeleton count={7} height={16} />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default BlogDetailSkeleton;