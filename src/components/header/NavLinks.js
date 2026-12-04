const navLinks = [
  { id: 1, key: "home", path: "/" },
  { id: 2, key: "courses", path: "/courses" },
  { id: 3, key: "blogs", path: "/blogs" },
  { id: 4, key: "about", path: "/about" },
];

export const navLinksMobile = [
  {
    id: 1,
    key: "home",
    path: "/",
    descriptionKey: "homeDescription",
    Icon: "src/assets/icon/header/home.png",
  },
  {
    id: 2,
    key: "courses",
    path: "/courses",
    descriptionKey: "coursesDescription",
    Icon: "src/assets/icon/header/book.png",
  },
  {
    id: 3,
    key: "blogs",
    path: "/blogs",
    descriptionKey: "blogsDescription",
    Icon: "src/assets/icon/header/news.png",
  },
  {
    id: 4,
    key: "contact",
    path: "/about",
    descriptionKey: "contactDescription",
    Icon: "src/assets/icon/header/phone.png",
  },
];

export default navLinks;