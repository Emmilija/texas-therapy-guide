import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";
import MDXContent from "../../components/MDXContent";

type Props = {
  params: { city: string };
};

export default async function CityPage({ params }: Props) {
  const city = params.city.toLowerCase();

  const filePath = path.join(
    process.cwd(),
    "content",
    "cities",
    `${city}.mdx`
  );

  // Safety check (VERY important for demo quality)
  if (!fs.existsSync(filePath)) {
    return <h1>City not found</h1>;
  }

  const file = fs.readFileSync(filePath, "utf8");
  const { content } = matter(file);
  const mdxSource = await serialize(content);

  const formattedCity =
    city.charAt(0).toUpperCase() + city.slice(1);

  return (
    <main style={{ padding: "4rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Therapy in {formattedCity}, Texas</h1>
      <MDXContent source={mdxSource} />
    </main>
  );
}
