import { Client, GatewayIntentBits, Partials, REST, Routes, SlashCommandBuilder } from "discord.js";
import Redis from "ioredis";

const {
  TOKEN,
  CLIENT_ID,
  UPSTASH_REDIS_URL,    // اختياري
  UPSTASH_REDIS_TOKEN   // اختياري
} = process.env;

if (!TOKEN || !CLIENT_ID) {
  console.error("❌ لازم تضيف متغيرات البيئة: TOKEN و CLIENT_ID");
  process.exit(1);
}

// Redis اختياري للتخزين الخفيف
let redis = null;
if (UPSTASH_REDIS_URL && UPSTASH_REDIS_TOKEN) {
  redis = new Redis(UPSTASH_REDIS_URL, {
    username: "default",
    password: UPSTASH_REDIS_TOKEN,
    tls: { rejectUnauthorized: false }
  });
  console.log("✅ Redis متصل");
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages
  ],
  partials: [Partials.Channel]
});

// أوامر سلاش
const commands = [
  new SlashCommandBuilder().setName("ping").setDescription("يقول بونج"),
  new SlashCommandBuilder().setName("uptime").setDescription("مدة تشغيل البوت")
].map(c => c.toJSON());

async function registerCommands() {
  const rest = new REST({ version: "10" }).setToken(TOKEN);
  await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
  console.log("✅ تم تسجيل الأوامر عالمستوى العام");
}

client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    const sent = await interaction.reply({ content: "Pinging...", fetchReply: true });
    const latency = sent.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply(`🏓 Pong! Latency: ${latency}ms`);
  }

  if (interaction.commandName === "uptime") {
    const s = Math.floor(process.uptime());
    const fmt = (n)=>String(n).padStart(2,"0");
    const h = fmt(Math.floor(s/3600));
    const m = fmt(Math.floor((s%3600)/60));
    const sec = fmt(s%60);
    await interaction.reply(`⏱️ Uptime: ${h}:${m}:${sec}`);
  }
});

// مثال بسيط لتخزين مفتاح في Redis (اختياري)
async function demoRedis() {
  if (!redis) return;
  await redis.set("bot:lastStart", Date.now().toString());
}

(async () => {
  try {
    await registerCommands();
    await demoRedis();
    await client.login(TOKEN);
  } catch (e) {
    console.error("Failed to start bot:", e);
    process.exit(1);
  }
})();
