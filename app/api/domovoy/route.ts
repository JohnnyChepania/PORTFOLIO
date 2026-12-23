import Anthropic from "@anthropic-ai/sdk";
import { NextResponse, type NextRequest } from "next/server";
import { askDomovoy } from "@/lib/domovoy";

export const dynamic = "force-dynamic";
export const maxDuration = 45;

const on = () => Boolean(process.env.ANTHROPIC_API_KEY);
const no = (status: number) => NextResponse.json({ error: status }, { status });

/** Счётчик живёт в памяти одного сервера, поэтому это защита от случайного потока. Точный потолок задаёт лимит расходов в консоли. */
const MINUTE = 60_000, PER_PERSON = 8, PER_MINUTE = 40;
let calls: { who: string; at: number }[] = [];
function tooMany(who: string) {
  const now = Date.now();
  calls = calls.filter((c) => now - c.at < MINUTE);
  if (calls.length >= PER_MINUTE || calls.filter((c) => c.who === who).length >= PER_PERSON) return true;
  calls.push({ who, at: now });
  return false;
}

export function GET() {
  return NextResponse.json({ ai: on() }, { headers: { "cache-control": "no-store" } });
}

export async function POST(request: NextRequest) {
  if (!on()) return no(503);
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return no(403);
  if (Number(request.headers.get("content-length") ?? 0) > 4000) return no(413);

  const body = (await request.json().catch(() => null)) as { question?: unknown; before?: unknown } | null;
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  const before = typeof body?.before === "string" ? body.before.trim().slice(0, 300) : "";
  if (!question || question.length > 300) return no(400);
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?")) return no(429);

  try {
    return NextResponse.json(await askDomovoy(question, before));
  } catch (error) {
    // вопрос жильца в журнал не пишем
    console.error("domovoy:", error instanceof Anthropic.APIError ? `${error.name} ${error.status ?? ""}` : (error as Error).message);
    return no(502);
  }
}
