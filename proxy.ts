// proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// يسأل الباك إند مين صاحب الكوكي ويرجع دوره (admin / user)
// يرجع null إذا التوكن غلط أو منتهي أو السيرفر مش شغال
async function getUserRole(request: NextRequest): Promise<string | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user`, {
      headers: {
        cookie: request.headers.get("cookie") ?? "", // نمرر نفس كوكي المتصفح للباك إند
        accept: "application/json",
      },
    });
    if (!res.ok) return null;
    const user = await res.json();
    return user.role ?? null;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("token");
  const { pathname } = request.nextUrl;

  // صفحات مستثناة → خليها تفتح بدون فحص
  if (
    pathname === "/User/landing" ||
    pathname === "/User/shop" ||
    pathname.startsWith("/User/product/") // تفاصيل المنتج
  ) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // صفحات الأدمن → لازم يكون الدور admin
  if (pathname.startsWith("/Admin")) {
    const role = await getUserRole(request);
    if (!role) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/User/landing", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/Admin/:path*", "/User/:path*"],
};
