import { Resend } from "resend";
export const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendOrderEmail(to: string, orderId: string, total: number, currency: string) {
  if (!to) return;
  await resend.emails.send({
    from: process.env.STORE_FROM_EMAIL || "no-reply@example.com",
    to,
    subject: `Order ${orderId.slice(0,8)} confirmed`,
    html: `<h2>Thank you!</h2>
           <p>Your payment was received.</p>
           <p><b>Order:</b> ${orderId.slice(0,8)}<br/>
              <b>Total:</b> ${(total/100).toFixed(2)} ${currency}</p>
           <p>You can view your orders at <a href="${process.env.NEXTAUTH_URL}/orders">${process.env.NEXTAUTH_URL}/orders</a>.</p>`
  });
}
