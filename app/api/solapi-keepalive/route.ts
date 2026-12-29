import { createHmac, randomBytes } from "node:crypto";

/*
  솔라피 API 키 유지용
  솔라피는 오랫동안 API를 부르지 않은 키를 자동으로 꺼 버립니다.
  하루 한 번(vercel.json 의 crons) 잔액만 조회해서 "사용 중"으로 남깁니다.
  메시지는 발송되지 않고 요금도 들지 않으며, 잔액 같은 내용은 응답에 담지 않습니다.
*/

function solapiAuth() {
  const date = new Date().toISOString();
  const salt = randomBytes(16).toString("hex");
  const signature = createHmac("sha256", process.env.SOLAPI_API_SECRET ?? "")
    .update(date + salt)
    .digest("hex");
  return `HMAC-SHA256 apiKey=${process.env.SOLAPI_API_KEY}, date=${date}, salt=${salt}, signature=${signature}`;
}

export async function GET() {
  const res = await fetch("https://api.solapi.com/cash/v1/balance", {
    headers: { Authorization: solapiAuth() },
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("솔라피 키 유지 호출 실패", res.status);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
