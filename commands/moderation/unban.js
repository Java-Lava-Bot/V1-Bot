const { SlashCommandBuilder } = require('@discordjs/builders');
const { EmbedBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unban')
        .setDescription('Unban a user from the server')
        .addStringOption(option => option.setName('userid').setDescription('The user ID you want to unban').setRequired(true))
        .addStringOption(option =>option.setName('reason').setDescription('Reason for unbanning the user')),

    async execute(interaction, client) {
        const userID = interaction.options.getString('userid');
        const reason = interaction.options.getString('reason') || "No reason given.";

        // Check permissions
        if (!interaction.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
            return interaction.reply({ content: "❌ You don't have permission to unban members.", flags: 64 });
        }

        // Prevent self-unban attempt
        if (interaction.member.id === userID) {
            return interaction.reply({ content: "❌ You can't unban yourself.", flags: 64 });
        }

        // Fetch bans
        let bannedUser;
        try {
            const bans = await interaction.guild.bans.fetch();
            if (bans.size === 0) {
                return interaction.reply({ content: "🚫 No one is currently banned in this server.", flags: 64 });
            }

            bannedUser = bans.get(userID);
            if (!bannedUser) {
                return interaction.reply({ content: "🚫 This user is not banned from the server.", flags: 64 });
            }
        } catch (err) {
            return interaction.reply({ content: "❌ I couldn't fetch bans. Please try again.", flags: 64 });
        }

        // Try unbanning
        try {
            await interaction.guild.bans.remove(userID, reason);
        } catch (err) {
            return interaction.reply({ content: `❌ Failed to unban the user, please join the support server! `, flags: 64 });
        }

        // Final success embed
        const embed = new EmbedBuilder()
            .setColor("DarkAqua")
            .setDescription(`✅ <@${userID}> has been unbanned | ${reason}`);

        return interaction.reply({ embeds: [embed] });
    }
};
