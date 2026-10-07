import { createServiceCategoryRoutes } from "@/components/service/createServiceCategoryPage";

const { Page, generateMetadata, generateStaticParams } =
  createServiceCategoryRoutes("/services/cleaning");

export { generateMetadata, generateStaticParams };
export default Page;
