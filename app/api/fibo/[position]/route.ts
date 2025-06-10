interface RouteParams {
  params: {
    position: string;
  }
}

function fibonacci(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

export async function GET(request: Request, { params }: RouteParams) {
  const { position } = params;
  const pos = parseInt(position, 10);

  if (isNaN(pos) || pos < 0) {
    return Response.json(
      { error: 'Position must be non-negative integer' },
      { status: 400 }
    );
  }

  const result = fibonacci(pos);
  
  return Response.json({
    position: pos,
    value: result
  });
}