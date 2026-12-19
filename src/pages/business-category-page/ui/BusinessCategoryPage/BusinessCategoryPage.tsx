import {type MetaFunction} from "react-router";
import {CategoryPageBody} from "~/widgets/category-page-body";
import {useNewsByCategoryBusinessStore} from "~/pages/business-category-page/model/store/useNewsByCategoryBusinessStore";
import {getCategoryMeta} from "~/shared/lib/seo/categoryMeta";

export const meta: MetaFunction = () => getCategoryMeta("business")

const BusinessCategoryPage = () => {
  return (
    <CategoryPageBody
      store={useNewsByCategoryBusinessStore}
      category={"business"}
    />
  );
};

export default BusinessCategoryPage;
