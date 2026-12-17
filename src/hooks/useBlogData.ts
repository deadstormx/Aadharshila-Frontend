import {
  BLOG_CATEGORIES_STORAGE_KEY,
  blogCategories,
} from "../data/blogCategoriesData";
import { BLOGS_STORAGE_KEY, blogsData } from "../data/blogsData";
import { useLocalStorage } from "../admin/hooks/useLocalStorage";

export function useBlogPosts() {
  return useLocalStorage(BLOGS_STORAGE_KEY, blogsData);
}

export function useBlogCategories() {
  return useLocalStorage(BLOG_CATEGORIES_STORAGE_KEY, blogCategories);
}
