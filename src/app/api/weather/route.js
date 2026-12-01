import { NextResponse } from "next/server";

export async function GET(request) {
  const city = new URL(request.url).searchParams.get("city")?.trim();

  if (!city) {
    return NextResponse.json({ error: "Please provide a city." }, { status: 400 });
  }

  const key = process.env.WEATHER_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "Weather API key is not configured." }, { status: 500 });
  }

  const url = new URL("https://api.weatherapi.com/v1/current.json");
  url.searchParams.set("key", key);
  url.searchParams.set("q", city);

  const response = await fetch(url, { cache: "no-store" });
  const data = await response.json();

  if (!response.ok) {
    return NextResponse.json(
      { error: data.error?.message || "Weather provider request failed." },
      { status: response.status }
    );
  }

  return NextResponse.json(data);
}