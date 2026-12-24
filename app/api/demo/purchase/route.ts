import { NextRequest, NextResponse } from "next/server";

const demoBalances = new Map<number, number>();

const gifts: Record<string, { name: string; price: number }> = {
  rose: { name: "Роза", price: 15 },
  teddy: { name: "Мишка", price: 35 },
  rocket: { name: "Ракета", price: 75 },
  crown: { name: "Корона", price: 120 },
  diamond: { name: "Алмаз", price: 200 },
  star: { name: "Звезда", price: 300 },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const userId = Number(body.userId);
    const giftId = String(body.giftId || "");

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { success: false, error: "Invalid user" },
        { status: 400 }
      );
    }

    const gift = gifts[giftId];

    if (!gift) {
      return NextResponse.json(
        { success: false, error: "Gift not found" },
        { status: 404 }
      );
    }

    const balance = demoBalances.get(userId) ?? 500;

    if (balance < gift.price) {
      return NextResponse.json(
        { success: false, error: "Недостаточно звёзд" },
        { status: 400 }
      );
    }

    const newBalance = balance - gift.price;
    demoBalances.set(userId, newBalance);

    return NextResponse.json({
      success: true,
      message: `Подарок ${gift.name} куплен`,
      balance: newBalance,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
