import { NextRequest, NextResponse } from "next/server";
import { getBookById } from "@/data/books";
import { getBuiltinChapter } from "@/data/corpus";

/**
 * GET /api/bible?book=PSA&chapter=23
 *
 * Serves built-in study chapters and provides an extensible server-side adapter
 * when BIBLE_API_URL (and optional BIBLE_API_KEY) are configured in environment variables.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const bookId = (searchParams.get("book") ?? "PSA").toUpperCase();
  const chapter = Number(searchParams.get("chapter") ?? "23");

  const book = getBookById(bookId);
  if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) {
    return NextResponse.json(
      { error: "유효하지 않은 성경 책 또는 장 번호입니다." },
      { status: 400 }
    );
  }

  const externalUrl = process.env.BIBLE_API_URL;
  if (externalUrl) {
    try {
      const target = new URL(externalUrl);
      target.searchParams.set("book", bookId);
      target.searchParams.set("chapter", String(chapter));

      const headers: Record<string, string> = {};
      if (process.env.BIBLE_API_KEY) {
        headers["Authorization"] = `Bearer ${process.env.BIBLE_API_KEY}`;
      }

      const upstream = await fetch(target.toString(), {
        headers,
        next: { revalidate: 3600 },
      });
      if (upstream.ok) {
        const data = await upstream.json();
        return NextResponse.json({
          source: "external-api",
          book,
          chapter,
          data,
        });
      }
    } catch {
      // Fall back to built-in corpus if upstream is unreachable
    }
  }

  const builtin = getBuiltinChapter(bookId, chapter);
  return NextResponse.json({
    source: "builtin-corpus",
    book,
    chapter,
    data: builtin ?? null,
  });
}
