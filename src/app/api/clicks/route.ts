import { NextResponse } from "next/server";
import { DEFAULT_LINKS } from "@/data/profile";
import { getLinkClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const VALID_LINK_IDS = new Set(DEFAULT_LINKS.map((link) => link.id));

function buildEmptyCounts(): Record<string, number> {
  return DEFAULT_LINKS.reduce<Record<string, number>>((acc, link) => {
    acc[link.id] = 0;
    return acc;
  }, {});
}

export async function GET() {
  try {
    const collection = await getLinkClicksCollection();
    const docs = await collection
      .find({ _id: { $in: Array.from(VALID_LINK_IDS) } })
      .toArray();

    const counts = buildEmptyCounts();
    for (const doc of docs) {
      if (typeof doc.clicks === "number" && Number.isFinite(doc.clicks) && doc.clicks >= 0) {
        counts[doc._id] = doc.clicks;
      }
    }

    return NextResponse.json(
      { counts },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to fetch link click counts:", error);
    return NextResponse.json(
      { error: "Failed to fetch click counts." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const id =
    typeof body === "object" && body !== null && "id" in body
      ? (body as { id: unknown }).id
      : undefined;

  if (typeof id !== "string" || !VALID_LINK_IDS.has(id)) {
    return NextResponse.json({ error: "Invalid link id." }, { status: 400 });
  }

  try {
    const collection = await getLinkClicksCollection();
    const updated = await collection.findOneAndUpdate(
      { _id: id },
      {
        $inc: { clicks: 1 },
        $set: { updatedAt: new Date() },
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );

    const clicks =
      updated && typeof updated.clicks === "number" && Number.isFinite(updated.clicks)
        ? updated.clicks
        : 1;

    return NextResponse.json(
      { id, clicks },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to increment link click count:", error);
    return NextResponse.json(
      { error: "Failed to increment click count." },
      { status: 500 },
    );
  }
}
