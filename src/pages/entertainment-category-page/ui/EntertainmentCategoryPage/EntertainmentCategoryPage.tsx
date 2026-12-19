import {type MetaFunction} from "react-router";
import {CategoryPageBody} from "~/widgets/category-page-body";
import {useNewsByCategoryEntertainmentStore} from "~/pages/entertainment-category-page/model/store/useNewsByCategoryEntertainmentStore";
import {getCategoryMeta} from "~/shared/lib/seo/categoryMeta";

export const meta: MetaFunction = () => getCategoryMeta("entertainment")

const EntertainmentCategoryPage = () => {
  return (
    <CategoryPageBody
      store={useNewsByCategoryEntertainmentStore}
      category={"entertainment"}
    />
  );
};

export default EntertainmentCategoryPage;
