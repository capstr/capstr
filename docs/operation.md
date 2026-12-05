# Operation

The main operator window is where you actually run the show from.

<img width="1157" height="991" alt="capstr screenshot" src="https://github.com/user-attachments/assets/a30ff1c5-abc9-4e63-9969-118eccf32de5" />

### Running and Holding the show
When capstr opens, the show will be **held** by default - this means that no captions are being sent to audience members. To send captions out, make sure the show is in run mode first.

Show status is indicated by the operator window border color (green = running, red = held), and by the status text in the bottom right.

### Cueing captions
In the main window, you see scrollable list of all captions. The currently active caption is indicated by a green border, whereas the caption that is cued up be shown next is blue with a traingle playhead indicator.

You can activate the cued caption by pressing **spacebar**, **down arrow**, or the **next caption** button on screen.
You can go back a caption by pressing **up arrow** or the **previous caption** button on screen.

You can jump to a specific caption by scrolling to it and **left clicking** on it.

**Jump to start** scrolls back to the top and activates the first caption in the stack.

If you have scrolled away from the current active caption, you can bring it back into view by pressing **Recenter on current caption**

### Searching for captions

Pressing **alt** or **option** selects the search field (you can also click on it), where you can type text to search for in the caption stack. Hitting **return** (or clicking search) initiates the search.
Matches are highlighted in the stack with a light blue outline. You can navigate betwwen matches using **left and right arrows**, or the arrows next to the search button.

### Live Captions

If you need to send a short specific message - perhaps an announcement or an ad-lib, hitting **ctrl** selects the live caption input field. Type a line and hit **return** or click "send" to send the caption to users.

You can send a blank caption with the **Blank** button.

If you have a longer section that needs to be transcribed, open the LiveType window, and there is a larger box to type in. These captions are continuously sent as you type.
*You could use your computer's dictation feature with this box to live-transcribe speech - on Mac, this is often triggered by pressing the globe keyboard button twice, and on windows is win+H. Check your computer's built-in dictation settings to customize the keyboard shortcut and to choose which microphone to use.*

## Editing Captions

In the main operator window, you will see an edit button and a delete button by each caption.

<img width="993" height="60" alt="SCR-20261125-pkgb" src="https://github.com/user-attachments/assets/c7d94389-62b7-4367-920c-d96beb677bd7" />

As well as editing the text, you can also split a caption into multiple lines by using the **split** button, this will split the caption at wherever the text cursor is in the line.
*(For bilingual capstr showfiles, split will split the current line in the primary language and just duplicate it in the secondary languages - you can go back and edit those by switching primary language in setup)*

*WARNING: Edits in operator mode auto-save - so this action is not undoable. A future version of capstr will add in undo functionality.*

**Delete** removes that entire caption from the showfile.
Edit opens edit mode where you can edit the text in both the character box and the dialog box:

<img width="1003" height="55" alt="SCR-20261125-pkee" src="https://github.com/user-attachments/assets/950b2937-dadc-4f7c-8138-46df3ddad5ab" />


To edit the dialog of one of the other languages in your showfile, you must set that langauge as primary in **Setup>Show / Venue Info**, then you will see that language track in your operator view.

*Please note that changing the primary language also sets what language audience members recieve by default, unless they have specifically set a language preference in their own settings. A future version of capstr will simplify this process.*

## Sending captions to an external monitor

You can use capstr to drive captions on an external display like a tv screen or projector, by opening the **Monitor** window, moving it on to that external display and going into Full-Screen mode by hitting **F** on the keyboard. (Hitting F again restores windowed mode.)

*You can edit font choice, size and language choice with the settings icon that appears upon hovering in the top right corner.*

<img width="1178" height="913" alt="Screenshot—Electron-2026—12-03-16_20_47" src="https://github.com/user-attachments/assets/66a72d7c-702e-4c74-8870-23b6af0a8bae" />

*NOTE: On Mac, this functionality requires **"Displays have seperate spaces"** to be enabled in your system **Settings > Desktop & Dock***
