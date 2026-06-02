const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const BOT_TOKEN = "8694858179:AAGkcNhzBpROVciDFfcV3OsG_bAl853iO3s";
const CHAT_ID = "593099433";

app.post("/rsvp", async (req, res) => {
    const { name, count, attendance } = req.body;

    const message = `
🎉 НОВЫЙ RSVP

👤 Имя: ${name}
👥 Гостей: ${count}
📌 Статус: ${attendance}
`;

    try {
        await axios.post(`https://api.telegram.org/bot${'8694858179:AAGkcNhzBpROVciDFfcV3OsG_bAl853iO3s'}/sendMessage`, {
            chat_id: '593099433',
            text: message
        });

        res.json({ ok: true });
    } catch (e) {
        console.log(e);
        res.status(500).json({ ok: false });
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server started");
});