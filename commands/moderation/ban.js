const { SlashCommandBuilder } = require('@discordjs/builders');
const { EmbedBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Ban a user from the server')
        .addUserOption(option => 
            option.setName('user')
                .setDescription('The user you want to ban')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('reason')
                .setDescription('Reason for banning the user')),

    async execute(interaction, client) {
        const user = interaction.options.getUser('user');
        const reason = interaction.options.getString('reason') || "No reason given.";

        // Check permission
        if (!interaction.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
            return interaction.reply({ content: "❌ You don't have permission to ban members.", flags: 64 });
        }

        // Prevent banning self
        if (interaction.member.id === user.id) {
            return interaction.reply({ content: "❌ You can't ban yourself.", flags: 64 });
        }

        // Get user object (might be uncached)
        const banUser = await client.users.fetch(user.id).catch(() => null);
        if (!banUser) {
            return interaction.reply({ content: "❌ Couldn't find the user to ban.", flags: 64 });
        }

        // Try to send DM first
        const dmEmbed = new EmbedBuilder()
            .setColor("Red")
            .setDescription(`You have been banned from **${interaction.guild.name}** | ${reason}`);

        try {
            await banUser.send({ embeds: [dmEmbed] });
        } catch (err) {
            // Ignore if DM fails
        }

        // Try banning the user
        try {
            await interaction.guild.bans.create(banUser.id, { reason });
        } catch (err) {
            return interaction.reply({ content: `❌ Failed to ban, please report this to the support server: `, flags: 64 });
        }

        // Final response
        const resultEmbed = new EmbedBuilder()
            .setColor("DarkAqua")
            .setDescription(`✅ **${banUser.tag}** has been banned | ${reason}`);

        return interaction.reply({ embeds: [resultEmbed] });
    }
};