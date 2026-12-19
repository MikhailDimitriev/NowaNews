import {type MetaFunction} from "react-router";
import {CategoriesSectionsList} from "~/widgets/categories-sections";
import HeroSection from "~/widgets/hero-section";
import {createPageMeta} from "~/shared/lib/seo/createPageMeta";

export const meta: MetaFunction = () => createPageMeta({
  title: "NowaNews | Latest News Across Every Category",
  description: "Read the latest news and category highlights from AI, business, culture, entertainment, and health on NowaNews.",
  path: "/",
  image: "/og/homepage.png",
})

export default function Home() {
  return (
    <>
      <main className="xl:mt-8 lg:mt-6 mt-4">
        <h1 className="visually-hidden">NowaNews</h1>
        <HeroSection />
        <CategoriesSectionsList />
      </main>
    </>
  )
}
