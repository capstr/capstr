# OSC

Capstr also sends captions out over OSC, for you to use in the media server of your choice. You can set this up in Setup > OSC:

<img width="914" height="173" alt="Screenshot—Capstr-2026—12-03-16_05_19" src="https://github.com/user-attachments/assets/42ec8247-3fe0-4514-8afb-95d11484d615" />

Currently, capstr sends captions out at the address /capstr as a string in the format {character}: {line in primary language}

capstr also sends out all data per caption as a JSON object to the address /capstrjson so you can parse that in your media server to pull character name, specific language, color etc for more advanced control.
