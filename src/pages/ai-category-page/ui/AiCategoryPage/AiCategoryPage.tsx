import {type MetaFunction} from "react-router";
import {useNewsByCategoryAiStore} from "~/pages/ai-category-page/model/store/useNewsByCategoryAiStore";
import {CategoryPageBody} from "~/widgets/category-page-body";
import {getCategoryMeta} from "~/shared/lib/seo/categoryMeta";

export const meta: MetaFunction = () => getCategoryMeta("ai")

const AiCategoryPage = () => {
  return (
    <CategoryPageBody
      store={useNewsByCategoryAiStore}
      category={"ai"}
    />
  );
};

export default AiCategoryPage;
