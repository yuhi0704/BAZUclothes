import { createClient } from "@/lib/supabase/server";

export type SellerProfile = {
  id: string;
  userId: string;
  handle: string;
  name: string;
  stripeAccountId: string | null;
  chargesEnabled: boolean;
};

function handleFromEmail(email: string): string {
  const base = email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 20);
  return base || "seller";
}

export async function getSellerByUserId(
  userId: string
): Promise<SellerProfile | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("sellers")
    .select("id, user_id, handle, name, stripe_account_id, charges_enabled")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) return null;

  return {
    id: data.id,
    userId: data.user_id,
    handle: data.handle,
    name: data.name,
    stripeAccountId: data.stripe_account_id,
    chargesEnabled: Boolean(data.charges_enabled),
  };
}

export async function getOrCreateSellerProfile(
  userId: string,
  email: string
): Promise<SellerProfile> {
  const existing = await getSellerByUserId(userId);
  if (existing) return existing;

  const supabase = createClient();
  const handle = `${handleFromEmail(email)}_${userId.slice(0, 6)}`;

  const { data, error } = await supabase
    .from("sellers")
    .insert({
      user_id: userId,
      handle,
      name: handle,
    })
    .select("id, user_id, handle, name, stripe_account_id, charges_enabled")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "出品者プロフィールの作成に失敗しました。");
  }

  return {
    id: data.id,
    userId: data.user_id,
    handle: data.handle,
    name: data.name,
    stripeAccountId: data.stripe_account_id,
    chargesEnabled: Boolean(data.charges_enabled),
  };
}

export async function updateSellerStripeAccount(
  sellerId: string,
  stripeAccountId: string,
  chargesEnabled: boolean
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("sellers")
    .update({
      stripe_account_id: stripeAccountId,
      charges_enabled: chargesEnabled,
    })
    .eq("id", sellerId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function getSellerConnectBySellerId(
  sellerId: string
): Promise<{ stripeAccountId: string | null; chargesEnabled: boolean } | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("sellers")
    .select("stripe_account_id, charges_enabled")
    .eq("id", sellerId)
    .maybeSingle();

  if (error || !data) return null;

  return {
    stripeAccountId: data.stripe_account_id,
    chargesEnabled: Boolean(data.charges_enabled),
  };
}
