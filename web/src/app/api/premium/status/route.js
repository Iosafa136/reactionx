import sql from "@/app/api/utils/sql";
import Stripe from "stripe";

export const POST = async (request) => {
  const { email, sessionId } = await request.json();

  if (!email) {
    return Response.json({ isPremium: false, message: "Email required" });
  }

  try {
    // Check database first
    const result = await sql`
      SELECT is_active, stripe_session_id 
      FROM premium_users 
      WHERE user_email = ${email} AND is_active = true
    `;

    if (result.length > 0) {
      return Response.json({ isPremium: true });
    }

    // If sessionId provided, verify payment and add to database
    if (sessionId) {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.retrieve(sessionId);

      if (
        session.payment_status === "paid" &&
        session.metadata.user_email === email
      ) {
        // Add to premium users
        await sql`
          INSERT INTO premium_users (user_email, stripe_session_id)
          VALUES (${email}, ${sessionId})
          ON CONFLICT (user_email) 
          DO UPDATE SET is_active = true, stripe_session_id = ${sessionId}
        `;

        return Response.json({ isPremium: true });
      }
    }

    return Response.json({ isPremium: false });
  } catch (error) {
    console.error("Premium status error:", error);
    return Response.json({ isPremium: false, error: error.message });
  }
};
