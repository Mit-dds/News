"use client";

import { NewsArticle } from "@/models/NewsArticles";
import Image from "next/image";
import placeholderImage from "@/public/images/no-image.jpg";

interface NewsArticleEntryProps {
  article: NewsArticle;
}

const NewsArticleEntry = ({
  article: { title, description, url, urlToImage, publishedAt, author },
}: NewsArticleEntryProps) => {
  const validImageUrl =
    urlToImage?.startsWith("http://") || urlToImage?.startsWith("https://")
      ? (urlToImage as string)
      : undefined;

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      })
    : "";

  const timeAgo = publishedAt
    ? (
        (new Date().getTime() - new Date(publishedAt).getTime()) /
        (1000 * 60 * 60)
      ).toFixed(0) + "h"
    : "";

  // Attempt to extract domain for favicon
  const domain = url ? new URL(url).hostname : "";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col w-[306px] h-[368px] bg-[#292f4d]/50 backdrop-blur-md p-3.5 rounded-[38px] overflow-hidden shadow-lg hover:shadow-2xl border border-gray-700 "
    >
      {/* Image Section */}
      <div className="relative w-full h-[180px] aspect-video mb-4 overflow-hidden rounded-3xl bg-gray-800">
        {validImageUrl ? (
          // <img
          //   src={validImageUrl}
          //   alt={title}
          //   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          // />
          <Image
            src={validImageUrl || placeholderImage}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            alt={title}
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            <span className="text-sm font-medium">No Image</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3 px-5 pt-2">
        {/* Source & Time */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
          {/* Favicon */}
          {domain && (
            <img
              src={`https://www.google.com/s2/favicons?sz=64&domain_url=${url}`}
              alt="source"
              className="w-4 h-4 rounded-full"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          )}

          <span className="text-gray-300 truncate max-w-[150px]">
            {author || "News Source"}
          </span>
          <span className="text-gray-500">•</span>
          <span>{timeAgo || formattedDate}</span>
        </div>

        {/* Title */}
        <h2 className="text-white text-base font-bold leading-snug line-clamp-3 group-hover:text-gray-400 transition-colors">
          {title}
        </h2>

        {/* Description - Hidden to match design, but available if needed */}
        {/* <p className="text-gray-400 text-sm line-clamp-2">{description}</p> */}
      </div>
    </a>
  );
};

export default NewsArticleEntry;
