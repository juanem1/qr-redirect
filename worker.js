const UTM_SOURCE = "packaging";
const UTM_MEDIUM = "qr";

function parseDestinations(raw) {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function isSafePath(path) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//");
}

export default {
  fetch(request, env) {
    if (!env.STORE) {
      return new Response("Missing STORE configuration", { status: 500 });
    }

    const url = new URL(request.url);
    const sku = url.pathname.replace(/^\/+|\/+$/g, "").toUpperCase();
    const destinations = parseDestinations(env.DESTINATIONS);
    const path = Object.hasOwn(destinations, sku) ? destinations[sku] : null;
    const known = isSafePath(path);

    // Only the path comes from DESTINATIONS; the origin is always STORE's.
    const target = new URL(new URL(env.STORE).origin);
    if (known) target.pathname = path;

    target.searchParams.set("utm_source", UTM_SOURCE);
    target.searchParams.set("utm_medium", UTM_MEDIUM);
    target.searchParams.set("utm_campaign", known ? sku : "unknown");
    // Params that arrive in the scanned URL win over the defaults above.
    url.searchParams.forEach((value, key) => target.searchParams.set(key, value));

    return new Response(null, {
      status: 302,
      headers: {
        Location: target.toString(),
        "Cache-Control": "no-store",
      },
    });
  },
};
