const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('support')
        .setDescription('Get the link to the support server of the bot!'),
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
                content: `Somehow the bot had an error... anyways, here is the link! `, 
                flags: 64     
            });
        }
    },
};