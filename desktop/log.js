/*
 * Capstr
 * Copyright (C) 2026 Timothy Kelly
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */

//WRITE LOGS TO A FILE IN THE USER'S HOME DIRECTORY IN A FOLDER CALLED /CAPSTR

//IMPORTS
const path = require('path');
const fs = require('fs');
const os = require('os');


//GET THE LOG DIRECTORY
const logDir = path.join(os.homedir(), 'capstr');

//MAKE THE LOG DIRECTORY IF IT DOESN'T EXIST
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

//WRITE AN ENTRY TO THE LOG
// Relays up to main.js via IPC so everything lands in one combined log. Only
// called from server.js (or anything required directly into it), which is always
// forked and so always has process.send available.
const log = (message) => {
    try {
        console.log(message);
        process.send({ type: 'log', message });
    } catch (err) {
        console.error(`Failed to relay log message: ${err.message}`);
    }
};

//METHOD FOR USE IN OTHER MODULES
module.exports = { log, logDir };