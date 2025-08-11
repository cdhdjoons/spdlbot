require('dotenv').config();
const { Bot } = require("grammy");

// Telegram 봇 토큰
const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// 봇 초기화
await bot.init();

// /start 명령어 처리
bot.command("start", async (ctx) => {
  const keyboard = {
    inline_keyboard: [
      [{ text: "🔘 Start Now", web_app: { url: "https://spendler.vercel.app" } }],  // 게임 링크 수정
      [{ text: "💬 Telegram", url: "https://t.me/payspendler" }],
      [{ text: "🧵 Twitter (X)", url: "https://x.com/payspendler" }],
      [{ text: "🌐 Website", url: "https://spendler.xyz" }],
      [{ text: "📄 Whitepaper", url: "https://spendler.gitbook.io/spendler-docs/" }],
    ],
  };

  const message = `
🧠 Welcome to Spendler!
You've just entered the AI-powered spending layer — where crypto meets the real world, and your SPDL finally knows how to pay.

🔍 What you can do here:

💳 Preview your Spendler digital card
🤖 Simulate payments using the Spendler AI agent
🏪 Pay at offline merchants via QR/NFC and partner cards
🌐 Spend SPDL & stablecoins across on-chain and Web2 rails
🔗 RWA-informed routing, risk checks, and payment logic
📈 Track balances, history, budgets, and insights
🏆 Earn usage rewards and merchant perks

🚀 This isn't just a wallet.
It's your intelligent crypto payment companion.
Simulate it. Optimize it. Spend with confidence.
  `;

  const pngUrl = 'https://spdlbot.vercel.app/spdlpic.png';  // public 폴더에 있는 이미지 파일 경로

  // ✅ GIF + 메시지 + 버튼을 한 번에 보냄
  await ctx.replyWithPhoto(pngUrl, {
    caption: message,
    reply_markup: keyboard,
    parse_mode: "Markdown",
  });
});

// ✅ Vercel 서버리스 API로 실행
export async function POST(req) {
  try {
    const body = await req.json();
    await bot.handleUpdate(body);
    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("Bot Error:", error);
    return new Response("Error", { status: 500 });
  }
}

