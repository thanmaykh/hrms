import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function POST(
  req: NextRequest
) {
  try {

    const body = await req.json();

    const candidate =
      await prisma.candidate.create({
        data: {
          name: body.name,
          role: body.role,
          score: body.score,
          recommendation:
            body.recommendation,
          verdict:
            body.verdict,
          skills:
            body.skills,
        },
      });

    return NextResponse.json({
      success: true,
      candidate,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to save candidate",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {

    const candidates =
      await prisma.candidate.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(
      candidates
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to fetch candidates",
      },
      {
        status: 500,
      }
    );
  }
}