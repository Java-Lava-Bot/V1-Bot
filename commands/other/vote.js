const {SlashCommandBuilder} =  require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
    .setName('vote')
    .setDescription('Vote for the bot on top.gg!'),
    async execute (interaction) {
        try {
            await interaction.reply({
                content: 'Thank you for voting for me! here is the link!'
            });
        } catch (error) {
            await interaction.reply({ 
                content: `An error has occurred. Please join the support server:`, 
                flags: 64 
            });
        }
    },
};