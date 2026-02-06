import { Metadata, Viewport } from "next";
import SearchPageContent from "./SearchPageContent";

export const metadata: Metadata = {
  title: "Search News",
  description: "Search for the latest news headlines and articles.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const SearchNewsPage = () => {
  return <SearchPageContent />;
};

export default SearchNewsPage;
