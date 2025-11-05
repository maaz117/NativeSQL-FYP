import fs from "fs";
import { OpenAIApi, Configuration } from "openai";
import path from "path";
import { writeFile } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Missing env var from OpenAI");
}

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file'); 

  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "No file uploaded or invalid file type" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  // Replace spaces in the file name with underscores
  const filename = file.name.replace(/ /g, "_");

  // Write the file to the specified directory (public/assets) with the modified filename
  // const filePath = path.join(process.cwd(), "public", filename);

  // Write the file to the /tmp directory with the modified filename for serverless environment(Vercel)
  const filePath = path.join("/tmp", filename);
  
  await writeFile(filePath, buffer);

  // Check if the file exists
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "File not found" }, { status: 400 });
  }

  // Create a readable stream for the file
  const fileStream = fs.createReadStream(filePath);

  try {
    const translation = await openai.createTranslation(
      // @ts-ignore
      fileStream,
      "whisper-1"
    );

    return NextResponse.json({ text: translation.data.text }, { status: 200 });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    // Clean up the file from /tmp
    fs.unlinkSync(filePath);
  }
}
