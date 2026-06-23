import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

// Locale-aware navigation helpers. <Link> automatically prefixes "/en" for the
// English locale and leaves French URLs unprefixed.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
