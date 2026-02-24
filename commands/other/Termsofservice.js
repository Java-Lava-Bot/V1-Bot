const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('terms-of-service')
        .setDescription('Get the link to the Terms of service of the bot!'),
    async execute(interaction) {
        try {
            // Reply to the interaction
            await interaction.reply({ 
                content: 'Here is the link! ', 
                flags: 64
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({ 
                content: `An error has occurred. Please join the support server: `, 
                flags: 64 
            });
        }
    },
};