# Installation

Please download the latest version from [Releases](https://github.com/capstr/capstr/releases).

### Mac Installation
Download the dmg and move capstr into your Applications folder.
As the app is unsigned, so you will likely encounter a popup telling you that it cannot be opened. This can be bypassed by going to your Mac's system **Settings>Privacy & Security**, scrolling down and allowing capstr. It should then open.

### Windows Installation
Download the .exe and run it. It will install capstr and can be run from shortcut or searching in your start menu.

## Boot Screen
The first thing you will see when capstr opens is the boot screen, which asks you to select a network adapter, choose a network port and a serial port.

<img width="612" height="712" alt="SCR-20261125-pkzg" src="https://github.com/user-attachments/assets/97bdf64e-67e4-4baa-bef7-efccf0cc0adf" />


The network port defaults to 3001, but you can choose whatever you want.

The network adapter choice currently dictates which of your computer's networks capstr will use to:
- run the local capstr server that audiences on your local network can acccess at **capstr.local:{whatever port you chose}**
- communicate with the capstr web server (if you are using that)

## Serial Port Setup (Experimental)

The serial port setup is currently considered experimental. If you have an old-style LED caption board that communicates over serial, you can plug that in and select it here and capstr will also send each caption to it.

*These are pretty hard to come by these days so this functionality has only been tested on one make of caption board. Currently color-coding per character is not supported for serial connections.*
