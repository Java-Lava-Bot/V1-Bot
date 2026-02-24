const { EmbedBuilder, Events } = require('discord.js');
const reminder = require('../schemas/reminder');

module.exports = {
    name: Events.ClientReady,
    async execute (client) {
        const embed = new EmbedBuilder().setColor("Red").setTitle(`⚠ Reminder!!!`);

        async function scheduleReminder(reminderData) {
            const delay = reminderData.RemTime - Date.now();
            if (delay <= 0) return;

            setTimeout(async () => {
                try {
                    const member = await client.users.fetch(reminderData.User);

                    embed.setDescription(reminderData.Reminder);

                    if (reminderData.Urgent) {
                        await member.send({ content: "⚠ Urgent reminder!", embeds: [embed] });
                    } else {
                        await member.send({ embeds: [embed] });
                    }

                    await reminder.deleteOne({ _id: reminderData._id});
                } catch(e) {
                    console.error("Error sending reminder:", e);
                }
            }, delay)
        }

        const data = await reminder.find();
        data.forEach(scheduleReminder);
    
        reminder.watch().on("change", async (change) => {
            if (change.operationType === "insert") {
                const newReminder = change.fullDocument;
                scheduleReminder(newReminder);
            }
        });
    }
}