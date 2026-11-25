import { NextResponse } from "next/server";
import { fetchTebexStats } from "@/lib/tebex";

export async function GET() {
    const secret = process.env.TEBEX_GAME_SERVER_KEY;
    if (!secret) {
        return NextResponse.json({ error: "Missing TEBEX_SECRET" }, { status: 500 });
    }

    try {
        const payload = await fetchTebexStats(secret);
        return NextResponse.json(payload, {
            status: 200,
            headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown Tebex error";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
