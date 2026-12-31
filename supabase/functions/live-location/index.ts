import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Cache-Control": "no-store"
};
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const WRITE_TOKEN_PATTERN = /^[0-9a-f]{64}$/i;
const supabaseUrl = Deno.env.get("SUPABASE_URL");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.");
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

async function hashWriteToken(token: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

function hashesMatch(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

function validCoordinates(latitude: unknown, longitude: unknown): boolean {
  return (
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

function expiryTime(): string {
  return new Date(Date.now() + 60 * 60 * 1000).toISOString();
}

Deno.serve(async request => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method === "GET") {
    const shareId = new URL(request.url).searchParams.get("shareId") || "";
    if (!UUID_PATTERN.test(shareId)) return jsonResponse({ error: "Invalid share link." }, 400);

    const { data, error } = await supabase
      .from("live_locations")
      .select("latitude, longitude, location_name, updated_at, expires_at")
      .eq("share_id", shareId)
      .maybeSingle();

    if (error) {
      console.error("Could not read live location:", error.message);
      return jsonResponse({ error: "Could not read shared location." }, 500);
    }

    if (!data || Date.parse(data.expires_at) <= Date.now()) {
      return jsonResponse({ error: "This location share has ended." }, 404);
    }

    return jsonResponse({
      lat: data.latitude,
      lng: data.longitude,
      name: data.location_name,
      updatedAt: data.updated_at
    });
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  let body: Record<string, unknown>;
  try {
    const parsedBody: unknown = await request.json();
    if (
      typeof parsedBody !== "object" ||
      parsedBody === null ||
      Array.isArray(parsedBody)
    ) {
      return jsonResponse({ error: "Invalid JSON body." }, 400);
    }
    body = parsedBody as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON body." }, 400);
  }

  const action = body.action;
  const shareId = body.shareId;
  const writeToken = body.writeToken;

  if (!["create", "update", "stop"].includes(String(action))) {
    return jsonResponse({ error: "Unsupported action." }, 400);
  }
  if (typeof shareId !== "string" || !UUID_PATTERN.test(shareId)) {
    return jsonResponse({ error: "Invalid share ID." }, 400);
  }
  if (typeof writeToken !== "string" || !WRITE_TOKEN_PATTERN.test(writeToken)) {
    return jsonResponse({ error: "Invalid write token." }, 400);
  }

  const tokenHash = await hashWriteToken(writeToken);
  const { data: existing, error: lookupError } = await supabase
    .from("live_locations")
    .select("write_token_hash")
    .eq("share_id", shareId)
    .maybeSingle();

  if (lookupError) {
    console.error("Could not verify live-location owner:", lookupError.message);
    return jsonResponse({ error: "Could not update shared location." }, 500);
  }

  if (action === "create" && existing && !hashesMatch(existing.write_token_hash, tokenHash)) {
    return jsonResponse({ error: "Share ID is already in use." }, 409);
  }
  if (action !== "create" && (!existing || !hashesMatch(existing.write_token_hash, tokenHash))) {
    return jsonResponse({ error: "Share session is no longer available." }, 403);
  }
  if (action === "stop") {
    const { error } = await supabase
      .from("live_locations")
      .delete()
      .eq("share_id", shareId)
      .eq("write_token_hash", tokenHash);
    if (error) {
      console.error("Could not stop live location:", error.message);
      return jsonResponse({ error: "Could not stop location sharing." }, 500);
    }
    return jsonResponse({ ok: true });
  }

  const latitude = body.lat;
  const longitude = body.lng;
  if (!validCoordinates(latitude, longitude)) {
    return jsonResponse({ error: "Invalid coordinates." }, 400);
  }
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    return jsonResponse({ error: "Invalid coordinates." }, 400);
  }

  const locationName = typeof body.name === "string"
    ? body.name.slice(0, 200)
    : "Vị trí đang được chia sẻ";
  const locationData = {
    latitude,
    longitude,
    location_name: locationName,
    updated_at: new Date().toISOString(),
    expires_at: expiryTime()
  };

  const result = existing
    ? await supabase
        .from("live_locations")
        .update(locationData)
        .eq("share_id", shareId)
        .eq("write_token_hash", tokenHash)
    : await supabase.from("live_locations").insert({
        share_id: shareId,
        write_token_hash: tokenHash,
        ...locationData
      });

  if (result.error) {
    console.error("Could not publish live location:", result.error.message);
    return jsonResponse({ error: "Could not publish live location." }, 500);
  }

  return jsonResponse({ ok: true });
});
