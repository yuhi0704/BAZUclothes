import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSellerByUserId, updateSellerStripeAccount } from "@/lib/sellers";
import { getStripe } from "@/lib/stripe/server";

export async function GET() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ connected: false, loggedIn: false });
  }

  const seller = await getSellerByUserId(user.id);
  if (!seller) {
    return NextResponse.json({
      loggedIn: true,
      connected: false,
      chargesEnabled: false,
      handle: null,
    });
  }

  const stripe = getStripe();
  if (stripe && seller.stripeAccountId) {
    try {
      const account = await stripe.accounts.retrieve(seller.stripeAccountId);
      const chargesEnabled = Boolean(account.charges_enabled);
      if (chargesEnabled !== seller.chargesEnabled) {
        await updateSellerStripeAccount(
          seller.id,
          seller.stripeAccountId,
          chargesEnabled
        );
      }
      return NextResponse.json({
        loggedIn: true,
        connected: true,
        chargesEnabled,
        handle: seller.handle,
        stripeAccountId: seller.stripeAccountId,
      });
    } catch {
      // Stripe取得失敗時はDBの値を返す
    }
  }

  return NextResponse.json({
    loggedIn: true,
    connected: Boolean(seller.stripeAccountId),
    chargesEnabled: seller.chargesEnabled,
    handle: seller.handle,
    stripeAccountId: seller.stripeAccountId,
  });
}
