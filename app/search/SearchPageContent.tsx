"use client";

import { NewsArticle, NewsResponse } from "@/models/NewsArticles";
import { useState, useEffect, Suspense } from "react";
import NewsArticleEntry from "@/components/NewsArticleEntry";
import { useSearchParams } from "next/navigation";

const SearchNewsPageContent = () => {
  const [searchResult, setSearchResult] = useState<NewsArticle[] | null>(null);
  const [searchResultLoading, setSearchResultLoading] = useState(false);
  const [searchResultLoadingIsError, setSearchResultLoadingIsError] =
    useState(false);

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q");

  useEffect(() => {
    const fetchNews = async () => {
      if (!searchQuery) return;

      try {
        setSearchResult(null);
        setSearchResultLoadingIsError(false);
        setSearchResultLoading(true);

        const response = await fetch(`/api/search-news?q=${searchQuery}`);
        const data: NewsResponse = await response.json();

        if (data.articles) {
          setSearchResult(data.articles);
        } else {
          setSearchResult([]);
        }
      } catch (error) {
        console.error(error);
        setSearchResultLoadingIsError(true);
      } finally {
        setSearchResultLoading(false);
      }
    };

    if (searchQuery) {
      fetchNews();
    }
  }, [searchQuery]);

  return (
    <main className="py-10 px-4 text-white">
      <div className="max-w-7xl mx-auto">
        {searchQuery && (
          <h6 className="font-bold mb-8 text-gray-400 capitalize text-center">
            Results for "{searchQuery}"
          </h6>
        )}

        {searchResultLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        )}

        <div className="flex flex-col items-center w-full">
          {searchResultLoadingIsError && (
            <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-200 mb-8">
              Something went wrong. Please try again later.
            </div>
          )}

          {searchResult?.length === 0 && !searchResultLoading && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-xl font-medium">
                No results found for your query.
              </p>
              <p className="text-gray-600 mt-2">
                Try searching for something else.
              </p>
            </div>
          )}

          {searchResult && searchResult.length > 0 && (
            <div className="grid grid-cols-[repeat(auto-fit,306px)] justify-center gap-5 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
              {searchResult.map((article, index) => (
                <NewsArticleEntry
                  key={`${article.url}-${index}`}
                  article={article}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default function SearchPageContent() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-white">
          Loading search...
        </div>
      }
    >
      <SearchNewsPageContent />
    </Suspense>
  );
}
