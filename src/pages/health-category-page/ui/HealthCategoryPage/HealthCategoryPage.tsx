import {type MetaFunction} from "react-router";
import {CategoryPageBody} from "~/widgets/category-page-body";
import {useNewsByCategoryHealthStore} from "~/pages/health-category-page/model/store/useNewsByCategoryHealthStore";
import {getCategoryMeta} from "~/shared/lib/seo/categoryMeta";

export const meta: MetaFunction = () => getCategoryMeta("health")

const HealthCategoryPage = () => {
  return (
    <CategoryPageBody
      store={useNewsByCategoryHealthStore}
      category={"health"}
    />
  );
};

export default HealthCategoryPage;
