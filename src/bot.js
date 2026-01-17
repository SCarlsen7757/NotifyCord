const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

// Load environment variables
const DISCORD_TOKEN = process.env.DISCORD_BOT_TOKEN;
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

// Validate environment variables
if (!DISCORD_TOKEN) {
  console.error('DISCORD_BOT_TOKEN is not set in environment variables');
  process.exit(1);
}

if (!N8N_WEBHOOK_URL) {
  console.error('N8N_WEBHOOK_URL is not set in environment variables');
  process.exit(1);
}

// Create Discord client with necessary intents
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// Bot ready event
client.once('clientReady', () => {
  console.log('Discord bot is ready!');
  console.log(`Logged in as ${client.user.tag}`);
});

// Message event handler
client.on('messageCreate', async (message) => {
  // Ignore messages from bots
  if (message.author.bot) return;

  console.log(`Received message from ${message.author.tag}: ${message.content}`);

  try {
    // Prepare payload for n8n webhook
    const payload = {
      messageId: message.id,
      content: message.content,
      author: {
        id: message.author.id,
        username: message.author.username,
        discriminator: message.author.discriminator,
        tag: message.author.tag,
      },
      channel: {
        id: message.channel.id,
        name: message.channel.name,
        type: message.channel.type,
      },
      guild: message.guild ? {
        id: message.guild.id,
        name: message.guild.name,
      } : null,
      timestamp: message.createdTimestamp,
      attachments: message.attachments.map(att => ({
        id: att.id,
        url: att.url,
        name: att.name,
        size: att.size,
      })),
    };

    // Send webhook to n8n
    console.log('Sending webhook to n8n...');
    axios.post(N8N_WEBHOOK_URL, payload, {
      timeout: 10000, // 10 seconds timeout
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(() => {
      console.log('n8n webhook sent successfully');
    }).catch((error) => {
      console.error('Error sending webhook to n8n:', error.message);
    });

  } catch (error) {
    console.error('Error processing message:', error.message);
  }
});

// Error handling
client.on('error', (error) => {
  console.error('Discord client error:', error);
});

process.on('unhandledRejection', (error) => {
  console.error('Unhandled promise rejection:', error);
});

process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  client.destroy();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nShutting down gracefully...');
  client.destroy();
  process.exit(0);
});

// Login to Discord
console.log('Logging in to Discord...');
client.login(DISCORD_TOKEN);
