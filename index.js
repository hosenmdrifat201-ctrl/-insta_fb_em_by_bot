const TelegramBot = require('node-telegram-bot-api');

// আপনার BotFather টোকেনটি এখানে বসান
const token = '8977972624:AAHQ_pGjcjUQ3AxBBun5z3qubjG_mby419k'; 
const bot = new TelegramBot(token, { polling: true });

console.log("বটটি সফলভাবে চালু হয়েছে...");

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "স্বাগতম! আপনার অ্যাকাউন্ট তৈরির টাস্ক ডেটা এখানে পাঠান।");
});

bot.on('message', (msg) => {
    const text = msg.text;
    if (text && !text.startsWith('/start')) {
        bot.sendMessage(msg.chat.id, `আপনার পাঠানো ডেটা পেয়েছি: "${text}"। এটা রাত ১২টায় সিটে জমা হবে।`);
    }
});
