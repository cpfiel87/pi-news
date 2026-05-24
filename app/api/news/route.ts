import { NextResponse } from "next/server";
import { fetchAllNews } from "@/lib/fetchNews";

export const revalidate = 600; // 10 minutes

export async function GET() {
  const articles = await fetchAllNews();
  return NextResponse.json(articles);
}
