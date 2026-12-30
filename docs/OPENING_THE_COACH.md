# Opening Fluency Coach

Fluency Coach helps you practice spoken English with short stories. It now opens with one command, in
its own window, like any other app on your Mac.

You don't need an account or an API key. Your stories and your progress stay on your computer.

## What changed

| | Before | Now |
| --- | --- | --- |
| To open it | Two terminals, one command in each | One command, or a keyboard shortcut |
| Where it opens | One more browser tab | Its own window, with a Dock icon once installed |
| To close it | Stop both terminals | The **Quit** button |
| When you come back | It started from zero | Your last story, in the phase where you left it |

## The first time

You need a Mac, [Google Chrome](https://www.google.com/chrome/), [Node.js](https://nodejs.org) and Git.
It was tested with Node.js 22.

1. Open the Terminal app and run:

   ```bash
   git clone https://github.com/e2matheus/fluency-coach.git
   cd fluency-coach
   scripts/open-app.sh
   ```

   The first run takes longer, because it installs what the coach needs. Then the window opens.

2. To give it an icon in the Dock, close that window without pressing **Quit**, and open `http://localhost:3200` in a normal Chrome tab and press the
   install icon at the right end of the address bar. If you don't see it, look in the **⋮** menu for
   **Cast, save, and share** and then **Install page as app**.

## Every day

1. Run `scripts/open-app.sh` from the `fluency-coach` folder. To skip the terminal, point a keyboard
   shortcut at that file with Alfred, Raycast or Shortcuts.
2. Practice.
3. Press **Quit** when you finish.

Open it with the script and not from the Dock after you quit: the script also starts the small server
that the window needs.

## What happens when you open it

```mermaid
flowchart LR
    you([You run the script]) --> ready["It prepares the coach<br/>if something is missing or changed"]
    ready --> server["It starts a small server<br/>only on your Mac"]
    server --> window["It opens the window"]
```

If the coach is already running, the script goes straight to the window. Before you install the app, it
opens a new window each time.

Before you download a new version, press **Quit**, so that the next run starts the new one.

## Your first practice, in five minutes

1. Choose a level and press **Start a story**.
2. **Phase 1:** listen to each sentence with ▶️ and compare the English with the Spanish.
3. **Phase 2:** the Spanish goes away. Listen and repeat out loud.
4. **Phase 3:** the text goes away. Press **Play the whole story** and repeat it without reading.
5. Press 💾 to save the story and its phase. Find it later in 📚.

Hold **⌘** or **Alt** and move over an underlined word to see what it means in Spanish.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| The window can't reach the page | The server is stopped. Run `scripts/open-app.sh` |
| «Another program is using port 3200» | Close that program and run `scripts/open-app.sh` again. Or use another port with `PORT=3300 scripts/open-app.sh`: it opens in its own window, and it keeps separate progress |
| A message that points to a log | Open that file: its last lines say why the server stopped |
| The terminal works but the shortcut does nothing | The shortcut may not find Node.js. The script looks in Homebrew's folders and in `/usr/local/bin` |
| A red message about an OpenAI key | You can ignore it. The coach uses your Mac's voice |

How it works inside, for developers: [STANDALONE_APP.md](STANDALONE_APP.md).
