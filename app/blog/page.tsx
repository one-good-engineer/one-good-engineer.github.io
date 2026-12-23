import BlogIndex, {blogMetadata} from "./BlogIndex";

export const dynamic = "force-static";

export const metadata = blogMetadata("pl");

export default function Page() {
  return <BlogIndex locale="pl" />;
}
