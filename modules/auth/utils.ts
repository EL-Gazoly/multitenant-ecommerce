import { cookies as getCookies } from "next/headers";

interface props {
  prefix: string;
  value: string;
}

/** Expire the auth cookie using the same attributes it was set with. */
export const clearAuthCookie = (prefix: string) => async () => {
  const cookies = await getCookies();
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN;
  cookies.set(`${prefix}-token`, "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
    ...(process.env.NODE_ENV !== "development" &&
      (process.env.NEXT_PUBLIC_SUBDOMAIN_ROUTING_ENABLED === "true"
        ? { sameSite: "lax", secure: true }
        : { sameSite: "none", secure: true, domain: rootDomain })),
  });
};

export const generateAuthCookie =
  ({ prefix, value }: props) =>
  async () => {
    const cookies = await getCookies();
    const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN;
    cookies.set(`${prefix}-token`, value, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      // Host-only cookie when stores live on paths; shared across subdomains otherwise.
      ...(process.env.NODE_ENV !== "development" &&
        (process.env.NEXT_PUBLIC_SUBDOMAIN_ROUTING_ENABLED === "true"
          ? { sameSite: "lax", secure: true }
          : { sameSite: "none", secure: true, domain: rootDomain })),
    });
    return cookies;
  };
