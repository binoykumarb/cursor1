const cron = require("node-cron");
const { sendTextMessage } = require("./whatsapp");

function startScheduler() {
  if (process.env.ENABLE_SCHEDULER !== "true") {
    console.log("[scheduler] Disabled. Set ENABLE_SCHEDULER=true to enable.");
    return;
  }

  const cronExpression = process.env.SCHEDULE_CRON;
  const to = process.env.SCHEDULE_TO;
  const text = process.env.SCHEDULE_TEXT;

  if (!cronExpression || !to || !text) {
    console.log(
      "[scheduler] Missing config. Set SCHEDULE_CRON, SCHEDULE_TO, and SCHEDULE_TEXT in .env"
    );
    return;
  }

  if (!cron.validate(cronExpression)) {
    console.log(`[scheduler] Invalid cron expression: ${cronExpression}`);
    return;
  }

  cron.schedule(cronExpression, async () => {
    try {
      await sendTextMessage(to, text);
      console.log(`[scheduler] Automated message sent to ${to}`);
    } catch (error) {
      console.error("[scheduler] Failed to send automated message:", error.message);
    }
  });

  console.log(`[scheduler] Scheduled automated message with "${cronExpression}"`);
}

module.exports = { startScheduler };
