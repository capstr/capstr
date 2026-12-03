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

const xlsx = require('xlsx');
const showfileActions = require('./showfileActions.js');


function writeXLSX() {

const showfile = showfileActions.load();


const header = ['type', 'character', ...showfile.showinfo.languages.map(l => '*' + l)];
const captions = []

showfile.captions.forEach((caption, index) => {
  const lines = caption.line;
  const row = [caption['line-type'], caption.character];
  row.push(...lines);
  captions.push(row);
});

const arrayToWrite = [header, ...captions];

// Create a new workbook and add the data
const workbook = xlsx.utils.book_new();
const worksheet = xlsx.utils.aoa_to_sheet(arrayToWrite);
xlsx.utils.book_append_sheet(workbook, worksheet, 'Captions');

return workbook;

}

module.exports = { writeXLSX };