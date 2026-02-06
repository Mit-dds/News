import NewsArticleEntry from "@/components/NewsArticleEntry";
import { NewsResponse } from "@/models/NewsArticles";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const categorySlugs = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  return categorySlugs.map((category) => ({
    category,
  }));
}

interface CategoryNewsPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryNewsPageProps): Promise<Metadata> {
  const { category } = await params;

  return {
    title: category.charAt(0).toUpperCase() + category.slice(1),
    description: `Latest news about ${category}`,
  };
}

const CategoryNewsPage = async ({ params }: CategoryNewsPageProps) => {
  const { category } = await params;

  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${process.env.NEWS_API_KEY}`,
    { next: { revalidate: 3600 } },
  );

  //   return {
  //     revalidate: 5 * 60,
  //   }

  const newsResponse: NewsResponse = await response.json();

  //   const router = useRouter();
  //   const categoryName = router.query.category?.toString();
  //   const title = "Category: " + categoryName;
  if (!newsResponse.articles || newsResponse.articles.length === 0) {
    notFound();
  }

  return (
    <main className="px-4 py-8">
      <h6 className="text-center text-gray-400 font-bold mb-6 capitalize">
        {category} News
      </h6>
      <div className="grid grid-cols-[repeat(auto-fit,306px)] justify-center gap-5">
        {newsResponse.articles?.map((article) => (
          <NewsArticleEntry key={article.url} article={article} />
        ))}
      </div>
    </main>
  );
};

export default CategoryNewsPage;
