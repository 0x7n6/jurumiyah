import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = await getCollection("qawaid");

  return rss({
    title: "Jurumiyah.ID",
    description: "Menghubungkan Kaidah Untuk Membangun Makna",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      link: `/qawaid/${post.data.slug}`,
    })),

    stylesheet: "/rss/styles.xsl",
  });
}
