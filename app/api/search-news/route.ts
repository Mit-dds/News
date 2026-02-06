import { NextRequest, NextResponse } from "next/server";
import { NewsResponse } from "@/models/NewsArticles";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get("q");

  if (!q) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required" },
      { status: 400 }
    );
  }

  const apiKey = process.env.NEWS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "NEWS_API_KEY is not configured" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${q}&apiKey=${apiKey}`,
      { cache: "no-store" } // Don't cache search results
    );

    const data: NewsResponse = await response.json();

    if (!response.ok) {
       return NextResponse.json(
         { error: data.status || "Failed to fetch news" },
         { status: response.status }
       );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching news:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
