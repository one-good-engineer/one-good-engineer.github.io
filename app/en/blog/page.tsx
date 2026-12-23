import BlogIndex, {blogMetadata} from "../../blog/BlogIndex";

export const dynamic = "force-static";

export const metadata = blogMetadata("en");

export default function Page() {
  return <BlogIndex locale="en" />;
}
