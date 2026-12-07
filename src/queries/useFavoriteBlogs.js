import { useQuery } from "@tanstack/react-query";
import {
  getMyFavoriteNews,
  MY_FAVORITE_NEWS_QUERY_KEY,
} from "../service/myFavoriteNews";

const listKeys = [
  "favoriteNewsDto",
  "favoriteNewsDtos",
  "favoriteNews",
  "favoriteNewsList",
  "myFavoriteNews",
  "myFavoriteNewsDto",
  "myFavoriteNewsDtos",
  "newsFavoriteDto",
  "newsFavoriteDtos",
  "newsFavorites",
  "news",
  "newsList",
  "items",
];

const selectFavoriteBlogs = (response) => {
  const rows = [response, response?.data]
    .flatMap((container) => [
      container,
      ...listKeys.map((key) => container?.[key]),
    ])
    .find(Array.isArray);

  if (!rows) return [];

  return rows.map((row) => {
    const news = row.news ?? row.newsDto ?? row.detailsNewsDto ?? row;
    return {
      id:
        row.favoriteId ??
        row.favoriteNewsId ??
        row.id ??
        row.newsId ??
        news.newsId ??
        news.id,
      title: news.title || news.newsTitle || row.newsTitle || row.title || "_",
      author:
        news.addUserFullName ||
        news.authorName ||
        row.addUserFullName ||
        row.authorName ||
        "_",
      date:
        news.insertDate ??
        news.publishDate ??
        row.insertDate ??
        row.publishDate,
      imageAddress:
        news.currentImageAddress ||
        news.imageAddress ||
        row.currentImageAddress ||
        row.imageAddress ||
        null,
    };
  });
};

export const useFavoriteBlogs = () => {
  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(
    token && token !== "undefined" && token !== "null",
  );

  const query = useQuery({
    queryKey: [...MY_FAVORITE_NEWS_QUERY_KEY, token],
    queryFn: getMyFavoriteNews,
    select: selectFavoriteBlogs,
    enabled: isLoggedIn,
    retry: false,
    staleTime: 0,
  });

  return { ...query, isLoggedIn };
};
