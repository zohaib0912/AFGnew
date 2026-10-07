import { createServiceCategoryRoutes } from "@/components/service/createServiceCategoryPage";

const { Page, generateMetadata, generateStaticParams } =
  createServiceCategoryRoutes("/services/security");

export { generateMetadata, generateStaticParams };
export default Page;
