const { ActivityType } = require('discord.js');
const mongoose = require('mongoose');
const mongoURL = process.env.mongoURL;

const statuses = [
    { name: 'Your status', type: ActivityType.Streaming, url: '' } // Add your desired statuses here with the appropriate type and URL if needed
];

module.exports = {
    name: 'clientReady',
    once: true,
    async execute(client) {
        let i = 0;
        client.user.setActivity({ name: statuses[i].name, type: statuses[i].type, url: statuses[i].url });

        setInterval(() => {
            i = (i + 1) % statuses.length; // Loop through the statuses
            client.user.setActivity({ name: statuses[i].name, type: statuses[i].type, url: statuses[i].url });
        }, 15000); // 15 seconds
    },
};