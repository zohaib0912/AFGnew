import { createServiceCategoryRoutes } from "@/components/service/createServiceCategoryPage";

const { Page, generateMetadata, generateStaticParams } =
  createServiceCategoryRoutes("/services/front-of-house");

export { generateMetadata, generateStaticParams };
export default Page;
