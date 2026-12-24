import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function verifyTelegramData(initData: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token || !initData) {
    return false;
  }

  const params = new URLSearchParams(initData);
  const hash = params.get("hash");

  if (!hash) return false;

  params.delete("hash");

  const dataCheckString = Array.from(params.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = crypto
    .createHmac("sha256", "WebAppData")
    .update(token)
    .digest();

  const calculatedHash = crypto
    .createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest("hex");

  const a = Buffer.from(calculatedHash, "hex");
  const b = Buffer.from(hash, "hex");

  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const initData = body.initData;

    if (!verifyTelegramData(initData)) {
      return NextResponse.json(
        { success: false, error: "Invalid Telegram data" },
        { status: 401 }
      );
    }

    const params = new URLSearchParams(initData);
    const user = JSON.parse(params.get("user") || "null");

    if (!user?.id) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        first_name: user.first_name,
        username: user.username || null,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
