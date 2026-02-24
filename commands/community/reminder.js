const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const rem = require('../../schemas/reminder');
const ms = require('ms');

module.exports = {
    data: new SlashCommandBuilder()
    .setName('reminder')
    .setDescription('Sets a reminder')
    .addStringOption(option => option.setName('reminder').setDescription('What do you want to remind yourself?').setRequired(true))
    .addStringOption(option => option.setName('when').setDescription('When do you want to remind yourself?').setRequired(true))
    .addBooleanOption(option => option.setName('urgency').setDescription('Is this urgent? Do you need me to get multiple notifications?').setRequired(true)),
    async execute (interaction) {

        const { options } = interaction;
        const reminder = options.getString('reminder');
        const when = options.getString('when');
        const urgency = options.getBoolean('urgency');
        const duration = ms(when);

        async function sendMessage(message) {
            const embed = new EmbedBuilder()
            .setColor("Blurple")
            .setDescription(message);

            await interaction.reply({ embeds: [embed], ephemeral: true});
        }

        if (isNaN(duration)) return await sendMessage(`⚠ ${when} is not a number! use your number followed by time: 5s, 1m, 1d`);

        await rem.create({
            User: interaction.user.id,
            RemTime: Date.now() + duration,
            Urgent: urgency,
            Reminder: reminder
        });

        await sendMessage(`✅ I have set a reminder for \`${when}\` for now saying **${reminder}** and will notify you then, and it is ${urgency ? 'urgent' : 'not urgent'}!`);
    }
}