const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    devCommand: true,
    data: new SlashCommandBuilder()
        .setName('test-error')
        .setDescription('Command to test error handling')
        .addSubcommand(sub => sub.setName('crash').setDescription('Force a crash with a thrown error'))
        .addSubcommand(sub => sub.setName('type').setDescription('Cause a type error (accessing property on undefined)'))
        .addSubcommand(sub => sub.setName('async').setDescription('Cause an error inside async setTimeout')),

    async execute(interaction) {
        const sub = interaction.options.getSubcommand();

        if (sub === 'crash') {
            // ❌ Throw a manual error
            throw new Error('This is a test crash!');
        }

        if (sub === 'type') {
            // ❌ Trigger a type error
            const foo = undefined;
            console.log(foo.bar); // Access property on undefined
        }

        if (sub === 'async') {
            // ❌ Trigger an async error that might be missed
            setTimeout(() => {
                throw new Error('Async timeout error!');
            }, 1000);
            await interaction.reply({ content: '⏱ Triggered async error. Check logs in 1 second.', flags: 64 });
        }
    },
};
