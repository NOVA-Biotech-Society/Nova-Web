import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, metadata files (sitemap, robots,
  // opengraph-image, icons) and anything with a file extension.
  matcher: [
    "/((?!api|_next|_vercel|opengraph-image|icon|favicon|sitemap|robots|.*\\..*).*)",
  ],
};
