import { next } from "@vercel/edge";

export default function middleware(request: Request) {
  const gateUser = process.env.REVIEW_GATE_USER;
  const gatePassword = process.env.REVIEW_GATE_PASSWORD;

  if (!gateUser || !gatePassword) {
    return new Response("Review gate is not configured", { status: 500 });
  }

  const auth = request.headers.get("authorization");
  const expected = "Basic " + btoa(`${gateUser}:${gatePassword}`);

  if (auth === expected) {
    return next();
  }

  return new Response("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="SkillGraph review"' },
  });
}

export const config = {
  matcher: "/((?!favicon.ico).*)",
};
