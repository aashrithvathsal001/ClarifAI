import { NextRequest, NextResponse } from "next/server";
import { getExplanation } from "@/lib/aiClient";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { topic } = body;

        if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
            return NextResponse.json(
                { error: "Please enter a topic to continue." },
                { status: 400 }
            );
        }

        const explanation = await getExplanation(topic.trim());

        return NextResponse.json({ explanation });
    } catch (error) {
        console.error("Error generating explanation:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
