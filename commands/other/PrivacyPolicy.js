const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('privacy-policy')
        .setDescription('Get the link to the Privacy Policy of the bot!'),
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