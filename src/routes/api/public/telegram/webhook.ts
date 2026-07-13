import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

// Minimal Telegram webhook stub. Production: verify X-Telegram-Bot-Api-Secret-Token
// derived from your bot token, then map callback_query.data → approval id.
export const Route = createFileRoute("/api/public/telegram/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const update = await request.json() as {
            callback_query?: {
              data?: string;
              from?: { id: number };
              message?: { chat: { id: number }; message_id: number; text?: string };
            };
            message?: {
              message_id: number;
              chat: { id: number };
              text?: string;
            };
          };

          const botToken = process.env.TELEGRAM_BOT_TOKEN;

          // 1. Handle Callback Query (Approve/Reject buttons)
          const cb = update.callback_query;
          if (cb?.data) {
            const [action, approvalId] = cb.data.split(":");
            if (approvalId && (action === "approve" || action === "reject")) {
              const decision = action === "approve" ? "approved" : "rejected";
              const { data: appr } = await supabaseAdmin
                .from("approvals")
                .update({ decision, decided_at: new Date().toISOString() })
                .eq("id", approvalId)
                .select("proposal_id")
                .maybeSingle();

              if (appr?.proposal_id) {
                await supabaseAdmin
                  .from("proposals")
                  .update({ status: decision })
                  .eq("id", appr.proposal_id);
              }

              // Update the Telegram message to show the decision
              if (cb.message) {
                const chatId = cb.message.chat.id;
                const messageId = cb.message.message_id;
                const originalText = cb.message.text ?? "";
                const statusLabel = decision === "approved" ? "✅ APPROVED" : "❌ REJECTED";

                const apiKey = process.env.TELEGRAM_API_KEY || botToken;
                if (apiKey) {
                  const isGateway = !!process.env.TELEGRAM_API_KEY && !!process.env.ANTIGRAVITY_LS_ADDRESS;
                  const url = isGateway
                    ? `http://${process.env.ANTIGRAVITY_LS_ADDRESS}/telegram/editMessageText`
                    : `https://api.telegram.org/bot${apiKey}/editMessageText`;

                  const headers: Record<string, string> = { "Content-Type": "application/json" };
                  if (isGateway && process.env.ANTIGRAVITY_CSRF_TOKEN) {
                    headers["X-CSRF-Token"] = process.env.ANTIGRAVITY_CSRF_TOKEN;
                  }

                  await fetch(url, {
                    method: "POST",
                    headers,
                    body: JSON.stringify({
                      chat_id: chatId,
                      message_id: messageId,
                      text: `${originalText}\n\n<b>Decision: ${statusLabel}</b>`,
                      parse_mode: "HTML",
                    }),
                  });
                }
              }

              return Response.json({ ok: true });
            }
          }

          // 2. Handle Direct Messages/Commands
          const msg = update.message;
          if (msg?.text && msg.chat?.id) {
            const chatId = msg.chat.id;
            const text = msg.text.trim();

            // Find user setting by telegram_chat_id
            const { data: userSetting } = await supabaseAdmin
              .from("user_settings")
              .select("user_id")
              .eq("telegram_chat_id", String(chatId))
              .maybeSingle();

            if (!userSetting) {
              if (botToken) {
                await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    chat_id: chatId,
                    text: `❌ Unauthorized chat ID: ${chatId}. Add this ID to the settings page in your FreelanceClaw Cockpit dashboard.`,
                  }),
                });
              }
              return Response.json({ ok: true, reason: "unauthorized" });
            }

            const userId = userSetting.user_id;

            if (text === "/start") {
              if (botToken) {
                await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    chat_id: chatId,
                    text: `👋 <b>FreelanceClaw V3 Cockpit is online!</b>\n\nAvailable commands:\n• <code>/stats</code> — Get weekly pipeline stats\n• <code>/jobs</code> — View scanned jobs count today`,
                    parse_mode: "HTML",
                  }),
                });
              }
            } else if (text === "/stats") {
              const since = new Date(Date.now() - 7 * 86400_000).toISOString();
              const [jobsRes, propsRes, appsRes] = await Promise.all([
                supabaseAdmin.from("jobs").select("score").eq("user_id", userId),
                supabaseAdmin.from("proposals").select("status").eq("user_id", userId),
                supabaseAdmin.from("applications").select("outcome").eq("user_id", userId).gte("submitted_at", since),
              ]);

              const jobs = jobsRes.data ?? [];
              const props = propsRes.data ?? [];
              const apps = appsRes.data ?? [];
              const won = apps.filter((a) => a.outcome === "won").length;
              const submitted = apps.length;

              const avgScore = jobs.filter((j) => j.score != null).length
                ? Math.round(jobs.reduce((a, b) => a + (Number(b.score) || 0), 0) / jobs.filter((j) => j.score != null).length)
                : 0;

              const reply = `📊 <b>FreelanceClaw Stats (7d)</b>\n\n` +
                `• <b>Total jobs scanned:</b> ${jobs.length}\n` +
                `• <b>Average job score:</b> ${avgScore}\n` +
                `• <b>Pending approvals:</b> ${props.filter((p) => p.status === "pending_approval").length}\n` +
                `• <b>Applications (7d):</b> ${submitted}\n` +
                `• <b>Wins (7d):</b> ${won}\n` +
                `• <b>Win Rate:</b> ${submitted ? Math.round((won / submitted) * 100) : 0}%`;

              if (botToken) {
                await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    chat_id: chatId,
                    text: reply,
                    parse_mode: "HTML",
                  }),
                });
              }
            } else if (text === "/jobs") {
              const todayStart = new Date();
              todayStart.setHours(0, 0, 0, 0);
              
              const { data: jobsToday } = await supabaseAdmin
                .from("jobs")
                .select("id")
                .eq("user_id", userId)
                .gte("scanned_at", todayStart.toISOString());

              const count = jobsToday?.length ?? 0;

              if (botToken) {
                await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    chat_id: chatId,
                    text: `🔍 <b>Scanned today:</b> ${count} jobs`,
                    parse_mode: "HTML",
                  }),
                });
              }
            }
            return Response.json({ ok: true });
          }

          return Response.json({ ok: true, ignored: true });
        } catch (e) {
          console.error("telegram webhook error", e);
          return Response.json({ ok: false }, { status: 500 });
        }
      },
    },
  },
});
