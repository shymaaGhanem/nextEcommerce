import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
  try {
    const decodedToken =
      (await cookies()).get("next-auth.session-token")?.value ||
      (await cookies()).get("_secure_next-auth.session-token")?.value;
    if (!decodedToken) {
      return null;
    }

    const token = await decode({
      token: decodedToken,
      secret: process.env.NEXTAUTH_SECRET!,
    });

    return token?.token;
  } catch (err) {
    return null;
  }
}
