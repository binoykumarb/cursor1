# WhatsApp Automation Starter

This repository now contains a minimal Node.js service that connects to your
WhatsApp Business account using the **official WhatsApp Cloud API**, then lets
you send messages manually or on a schedule.

## What you get

- Express API server
- `POST /send` endpoint to trigger outbound WhatsApp text messages
- `GET /webhook` verification endpoint for Meta
- `POST /webhook` receiver for incoming webhook events
- Cron-based automated message sender

## Prerequisites

1. Meta Developer account
2. WhatsApp Business account + Cloud API app
3. Values from Meta:
   - `WHATSAPP_ACCESS_TOKEN`
   - `WHATSAPP_PHONE_NUMBER_ID`
4. A verify token you choose yourself:
   - `WHATSAPP_VERIFY_TOKEN`
5. Node.js 18+

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
WHATSAPP_ACCESS_TOKEN=your_permanent_access_token
WHATSAPP_API_VERSION=v22.0
WHATSAPP_VERIFY_TOKEN=choose_a_random_verify_token

# Optional automation
AUTO_MESSAGE_CRON=*/5 * * * *
AUTO_MESSAGE_TO=15551234567
AUTO_MESSAGE_TEXT=This is an automated WhatsApp message.
```

Run:

```bash
npm run dev
```

## Send a message manually

```bash
curl -X POST http://localhost:3000/send \
  -H "Content-Type: application/json" \
  -d '{"to":"15551234567","text":"Hello from my bot"}'
```

## Webhook configuration (Meta dashboard)

Set callback URL to:

`https://your-domain.com/webhook`

Set verify token to the same value as `WHATSAPP_VERIFY_TOKEN`.

## Important notes

- Phone numbers should be in international format (no `+`, no spaces).
- In Cloud API test mode, you can only message approved test recipients.
- For production use, complete business verification and templates in Meta.
