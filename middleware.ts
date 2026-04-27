// src/middleware.ts
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Rotas públicas
  const publicRoutes = ["/login", "/register"];
  const isPublicRoute = publicRoutes.includes(pathname);

  // Obtém os cookies do Supabase
  const supabaseAuthToken = request.cookies.get("sb-uxpmieaigovcfxikkkdf-auth-token");

  // Se NÃO tem token e NÃO está em rota pública → redireciona para /login
  if (!supabaseAuthToken && !isPublicRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Se TEM token e está em rota pública → redireciona para /banner
  if (supabaseAuthToken && isPublicRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/banner";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};