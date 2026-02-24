const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Get help on certain commands within the bot!')
        .addStringOption(option =>
            option.setName('command')
                .setDescription('What command do you need help with?')
                .setRequired(true)
                .addChoices(
                    { name: 'your-reply', value: 'your-reply' }
                )
        ),

    async execute(interaction) {
        const command = interaction.options.getString('command');

        const replies = {
            'your-reply': 'The your-reply command replies with a custom message that you can set!'
        };

        const reply = replies[command];
        if (reply) {
            await interaction.reply(reply, { flags: 64 });
        } else {
            await interaction.reply('Command not available.', { flags: 64 });
        }
    }
};
