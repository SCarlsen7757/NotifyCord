# Discord Webhook Bot

A Discord bot that reads messages from channels and sends them to a webhook for processing. The bot runs in a Docker container and can be built and deployed using GitHub Actions.

## Features

- Monitors Discord channels for new messages
- Sends message data to a webhook
- Runs in Docker container
- Automated builds with GitHub Actions
- Published to GitHub Container Registry

## Prerequisites

- Docker and Docker Compose
- Discord Bot Token ([Create a bot](https://discord.com/developers/applications))
- Webhook URL to receive message notifications

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DiscordBot-n8n.git
cd DiscordBot-n8n
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and fill in your values:

```env
DISCORD_BOT_TOKEN=your_discord_bot_token_here
DISCORD_CHANNEL_ID=your_discord_channel_id_here
WEBHOOK_URL=https://your-webhook-url.com/webhook-endpoint
```

### 3. Run with Docker Compose

```bash
docker-compose up -d
```

View logs:

```bash
docker-compose logs -f
```

Stop the bot:

```bash
docker-compose down
```

## Discord Bot Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section and create a bot
4. Copy the bot token and add it to your `.env` file
5. Enable the following Privileged Gateway Intents:
   - MESSAGE CONTENT INTENT
   - SERVER MEMBERS INTENT (optional)
6. Go to OAuth2 → URL Generator
7. Select scopes: `bot`
8. Select bot permissions: `View Channels`, `Send Messages`, `Read Message History`
9. Copy the generated URL and invite the bot to your server

## Webhook Configuration

Configure your webhook endpoint to receive Discord message notifications at the URL specified in the `WEBHOOK_URL` environment variable. The bot will send message data to this endpoint whenever a message is received in the monitored channel.

## Channel Configuration

The bot monitors a specific Discord channel. To find your channel ID:
1. Enable Developer Mode in Discord (User Settings → Advanced → Developer Mode)
2. Right-click on the channel and select "Copy Channel ID"
3. Add the ID to your `.env` file as `DISCORD_CHANNEL_ID`

## Message Payload Structure

The bot sends the following data to your n8n webhook:

```json
{
  "messageId": "123456789",
  "content": "Message content",
  "author": {
    "id": "user_id",
    "username": "username",
    "discriminator": "0",
    "tag": "username#0"
  },
  "channel": {
    "id": "channel_id",
    "name": "channel-name",
    "type": 0
  },
  "guild": {
    "id": "guild_id",
    "name": "Server Name"
  },
  "timestamp": 1234567890123,
  "attachments": []
}
```

## Docker Usage

### Build Locally

```bash
docker build -t discord-n8n-bot .
```

### Run with Docker

```bash
docker run -d \
  --name discord-n8n-bot \
  --env-file .env \
  --restart unless-stopped \
  discord-n8n-bot
```

### Pull from GitHub Container Registry

After GitHub Actions builds the image:

```bash
docker pull ghcr.io/YOUR_USERNAME/discordbot-n8n:latest
```

```bash
docker run -d \
  --name discord-n8n-bot \
  --env-file .env \
  --restart unless-stopped \
  ghcr.io/YOUR_USERNAME/discordbot-n8n:latest
```

## GitHub Actions

The project includes a GitHub Actions workflow that automatically:
- Builds the Docker image
- Pushes to GitHub Container Registry
- Creates multi-platform images (amd64, arm64)
- Generates proper tags (latest, version, SHA)

### Setup GitHub Actions

1. Push your code to GitHub
2. The workflow triggers automatically on push to `main`
3. Images are published to `ghcr.io/YOUR_USERNAME/discordbot-n8n`

## Development

### Local Development (without Docker)

```bash
npm install
cp .env.example .env
# Edit .env with your credentials
npm start
```

### Watch Mode

```bash
npm run dev
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DISCORD_BOT_TOKEN` | Yes | Your Discord bot token |
| `DISCORD_CHANNEL_ID` | Yes | The Discord channel ID to monitor for messages |
| `WEBHOOK_URL` | Yes | Your webhook URL to receive message notifications |

## Troubleshooting

### Bot doesn't respond

- Check that MESSAGE CONTENT INTENT is enabled
- Verify the bot has permissions in the channel
- Verify the DISCORD_CHANNEL_ID is correct
- Check Docker logs: `docker-compose logs -f`

### Webhook errors

- Verify your webhook URL is correct
- Ensure your webhook endpoint is accessible
- Check webhook logs for incoming requests

### GitHub Actions fails

- Ensure repository has GitHub Actions enabled
- Check workflow permissions in repository settings
- Verify the workflow file syntax

## License

MIT

## Contributing

Pull requests are welcome! Please open an issue first to discuss major changes.
