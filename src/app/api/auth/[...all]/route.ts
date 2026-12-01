import { NextResponse } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";
import { getMongoClient } from "@/lib/mongodb";

let cachedHandler: ReturnType<typeof toNextJsHandler> | null = null;

function getHandler() {
  if (!cachedHandler) {
    cachedHandler = toNextJsHandler(getAuth());
  }
  return cachedHandler;
}

export async function GET(request: Request) {
  try {
    await getMongoClient();
    return await getHandler().GET(request);
  } catch (error) {
    console.error(
      "[Better Auth GET] Handler error:",
      error instanceof Error ? error.message : "UnknownError"
    );
    return NextResponse.json(
      { error: "Authentication service error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await getMongoClient();
    return await getHandler().POST(request);
  } catch (error) {
    console.error(
      "[Better Auth POST] Handler error:",
      error instanceof Error ? error.message : "UnknownError"
    );
    return NextResponse.json(
      { error: "Authentication service error" },
      { status: 500 }
    );
  }
}
