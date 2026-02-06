import NewsArticleEntry from "@/components/NewsArticleEntry";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Breaking News",
  description: "Breaking News",
};

async function getBreakingNews() {
  const response = await fetch(
    `https://newsapi.org/v2/everything?q=bitcoin&apiKey=${process.env.NEWS_API_KEY}`,
    { cache: "no-store" },
    //     Dynamic Rendering (SSR equivalent): Inside
    // getBreakingNews
    // , you are using:
    // typescript
    // fetch(..., { cache: "no-store" })
    // The { cache: "no-store" } option tells Next.js to fetch new data on every request, which is the exact equivalent behavior of getServerSideProps in the old Pages Router.
  );

  if (!response.ok) {
    throw new Error("Failed to fetch breaking news");
  }

  return response.json();
}

// this runs on server
// Direct Server Fetching: You have an async Page component (
// BreakingNewsPage
// ) that calls await getBreakingNews() directly (Line 23). This runs on the server.
export default async function BreakingNewsPage() {
  const news = await getBreakingNews();
  console.log(news);
  return (
    <>
      <main className="py-10 px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* <h1 className="text-amber-400 text-4xl font-bold pb-10 ">
          Breaking News
        </h1> */}

        <div className="grid grid-cols-[repeat(auto-fit,306px)] justify-center gap-5">
          {news.articles.map((article: any) => (
            <NewsArticleEntry key={article.url} article={article} />
          ))}
        </div>
      </main>
    </>
  );
}
