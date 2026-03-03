import { NextResponse } from "next/server";

// export async function GET() {
//   const res = await fetch(
//     "https://generativelanguage.googleapis.com/v1beta/models",
//     {
//       headers: {
//         "Content-Type": "application/json",
//         "x-goog-api-key": process.env.GOOGLE_API_KEY!,
//       },
//     }
//   );

//   const data = await res.json();
//   return NextResponse.json(data);
// }

export async function GET() {
  const res = await fetch("https://api.openai.com/v1/models", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
  });

  const data = await res.json();
  return NextResponse.json(data);
}
