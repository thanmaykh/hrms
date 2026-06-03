import { NextRequest, NextResponse } from "next/server";

import mammoth from "mammoth";

export async function POST(req: NextRequest) {

  try {

    const formData = await req.formData();

    const file = formData.get("file") as File;

    if (!file) {

      return NextResponse.json(
        {
          error: "No file uploaded",
        },
        {
          status: 400,
        }
      );
    }

    // ONLY DOCX
    if (
      file.type !==
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {

      return NextResponse.json(
        {
          error: "Only DOCX files are supported",
        },
        {
          status: 400,
        }
      );
    }

    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const result = await mammoth.extractRawText({
      buffer,
    });

    return NextResponse.json({
      success: true,
      text: result.value,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        error: "DOCX processing failed",
      },
      {
        status: 500,
      }
    );
  }
}