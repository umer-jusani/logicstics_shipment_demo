"use server";
import { cookies } from "next/headers";

const resolveCookieName = (name) =>
  name || process.env.NEXT_PUBLIC_ACCESS_TOKEN || 'access_token'

export const setCookie = async (
  name,
  value,
  options = {}
) => {
  const cookiesStore = await cookies();
  const cookieName = resolveCookieName(name)
  cookiesStore.set(cookieName, value, options);
};

export const getCookie = async (name) => {
  const cookiesStore = await cookies();
  const cookieName = resolveCookieName(name)
  return cookiesStore.get(cookieName);
};

export const removeCookie = async (name) => {
  const cookiesStore = await cookies();
  const cookieName = resolveCookieName(name)
  cookiesStore.delete(cookieName);
};

export const getCookies = async () => {
  const cookiesStore = await cookies();
  let cookie = cookiesStore.get(resolveCookieName())?.value;
  let parsedCookie = await JSON.parse(cookie || "{}");
  return parsedCookie;
};
