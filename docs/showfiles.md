# Showfiles

## Importing your caption script

Under **Setup > Showfile**, you can import a caption script in .xlsx format. Capstr auto-detects and creates record for all characters, linetypes and languages present in the script file.

Use the following format for your caption script.


| character | type | *English | *French |
| --- | --- | --- | --- |
| Mr Blobby | dialog | Hello | Bonjour |
| Scene 2 | title | Subtitle | sous-titre |
| [Offstage] | stage direction | Sound of an alarm | son d’une alarme |



### Important notes on formatting:

- make sure the 'character' and 'type' columns are spelt correctly and lowercase as in the example
- you can have as many language columns for translations as you desire - name these as actual languages they represent but precede them with an asterisk (*), so that capstr knows that these columns are dialog lines
- the character name in any rows with a linetype "title" will be excluded from the character list, so you can put scene numbers in there and subtitles in the dialog columns
- Currently, translations of character names are not supported

### Exporting as xlsx
You can also export your showfile in xlsx format - ***but bear in mind that this will not include character color-coding, venue / show info, linetype formatting or character names in other languages***

## Importing a capstr showfile

You can also import and export pre-made .capstr showfiles from **Setup>Showfile**, which includes all captions as well as linetypea and character formatting

## Characters

After importing a xlsx or a .capstr showfile, under **Setup>Character** you can select a display color for each detected character.

Capstr will update this list as lines are edited in the main operator menu in edit mode.

<img width="1148" height="968" alt="Screenshot—Capstr-2026—12-03-16_05_00" src="https://github.com/user-attachments/assets/4ac2db4a-83be-4b09-ad4a-bfd87446d71b" />


## Linetypes

Each caption has a "linetype" associated with it, populated from the type column in your xlsx file on import.

Linetypes can be named anything you want - but the type "title" is special as it will cause the character name in that caption to not be imported into the character list.

Linetypes present in the showfile are listed on the Setup > Linetypes page. here you can select formatting styles and text-decoration to help indicate the different things those captions might be representing. For example a line sing by a character in a show might use a "sung" linetype which wraps the text in musical notes, while a "music" linetype might indicate a song playing over the speakers and utilise both the musical notes and italics / square brackets.

<img width="1148" height="968" alt="Screenshot—Capstr-2026—12-03-16_05_33" src="https://github.com/user-attachments/assets/44b304f0-7cdb-4a4b-9904-d6f40f5febdd" />

*Each caption can be reassigned to a different linetype using the dropdown list next to it in the main operator view.*
