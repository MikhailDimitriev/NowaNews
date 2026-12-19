import {type MetaFunction} from "react-router";
import {CategoryPageBody} from "~/widgets/category-page-body";
import {useNewsByCategoryCultureStore} from "~/pages/culture-category-page/model/store/useNewsByCategoryCultureStore";
import {getCategoryMeta} from "~/shared/lib/seo/categoryMeta";

export const meta: MetaFunction = () => getCategoryMeta("culture")

const CultureCategoryPage = () => {
  return (
    <CategoryPageBody
      store={useNewsByCategoryCultureStore}
      category={"culture"}
    />
  );
};

export default CultureCategoryPage;
