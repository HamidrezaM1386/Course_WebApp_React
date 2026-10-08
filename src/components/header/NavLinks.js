
const navLinks = [
  { id: 1, title: "خانه", path: "/" },
  { id: 2, title: "دوره‌ها", path: "/courses" },
  { id: 3, title: "بلاگ‌ها", path: "/blogs" },
  { id: 4, title: "درباره ما", path: "/about" },
];
export const navLinksMobile = [
  {
    id: 1,
    title: "خانه",
    path: "/",
    description: "صفحه اصلی سایت",
    Icon: "src/assets/icon/header/home.png",
  },
  {
    id: 2,
    title: "دوره ها",
    path: "/courses",
    description: "تماشی دوره های برگزار...",
    Icon: "src/assets/icon/header/book.png",
  },
  {
    id: 3,
    title: "اخبار و مقالات",
    path: "/blogs",
    description: "خبر های پژوهشگاه و ...",
    Icon: "src/assets/icon/header/news.png",
  },
  {
    id: 4,
    title: "ارتباط با ما",
    path: "/about",
    description: "",
    Icon: "src/assets/icon/header/phone.png",
  },
];

export default navLinks;
