const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bot-invite')
        .setDescription('Get a invite link to invite the bot to your server!'),
    async execute(interaction) {
        try {
            // Reply to the interaction
            await interaction.reply({ 
                content: 'Here is the link! ', 
                flags: 64
            });
        } catch (error) {
            await interaction.reply({ 
                content: `An error has occured,
                Please run this command again. If this issue persists, report it to the support server: `, 
                flags: 64 
            });
        }
    },
};