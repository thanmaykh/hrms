import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const application =
      await prisma.application.create({
        data: {
          jobId: body.jobId,
          applicant: body.applicant,
          email: body.email,
          resumeText: body.resumeText,
          score: body.score,
          matchScore: body.matchScore,
        },
      });

    return NextResponse.json({
      success: true,
      application,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to create application",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {

    const applications =
      await prisma.application.findMany({
        include: {
          job: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(
      applications
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to fetch applications",
      },
      {
        status: 500,
      }
    );
  }
}