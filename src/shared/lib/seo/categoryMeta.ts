import type {MetaDescriptor} from "react-router";
import type {Categories} from "~/entities/article";
import {createPageMeta, type PageMetaOptions} from "~/shared/lib/seo/createPageMeta";

const CATEGORY_META: Record<Categories, PageMetaOptions> = {
  ai: {
    title: "AI News | NowaNews",
    description: "Read the latest artificial intelligence news, research, product launches, and industry updates on NowaNews.",
    path: "/category=ai",
    image: "/og/ai-category.png",
  },
  business: {
    title: "Business News | NowaNews",
    description: "Follow the newest business news, company updates, markets, and economy stories on NowaNews.",
    path: "/category=business",
    image: "/og/business-category.png",
  },
  culture: {
    title: "Culture News | NowaNews",
    description: "Discover culture news about art, books, music, movies, and creative trends on NowaNews.",
    path: "/category=culture",
    image: "/og/culture-category.png",
  },
  entertainment: {
    title: "Entertainment News | NowaNews",
    description: "Get the latest entertainment news, celebrity updates, movies, music, and streaming stories on NowaNews.",
    path: "/category=entertainment",
    image: "/og/entertainment-category.png",
  },
  health: {
    title: "Health News | NowaNews",
    description: "Read current health news, medical research, wellness advice, and healthcare updates on NowaNews.",
    path: "/category=health",
    image: "/og/health-category.png",
  },
}

export const getCategoryMeta = (category: Categories): MetaDescriptor[] => createPageMeta(CATEGORY_META[category])
