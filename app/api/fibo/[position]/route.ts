import { NextRequest, NextResponse } from 'next/server';

function fibonacci(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ position: string }> }
): Promise<NextResponse> {
  const { position: positionString } = await params;    // ← await aquí
  const pos = parseInt(positionString, 10);

  if (isNaN(pos) || pos < 0) {
    return NextResponse.json(
      { error: 'Position must be a non-negative integer' },
      { status: 400 }
    );
  }

  return NextResponse.json({
    position: pos,
    value: fibonacci(pos),
  });
}
