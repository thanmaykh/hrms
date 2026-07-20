import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const job = await prisma.job.create({
      data: {
        title: body.title,
        department: body.department,
        description: body.description,
        skills: body.skills,
      },
    });

    return NextResponse.json({
      success: true,
      job,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to create job",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(jobs);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to fetch jobs",
      },
      {
        status: 500,
      }
    );
  }
}