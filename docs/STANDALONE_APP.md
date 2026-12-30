# Standalone app: how Fluency Coach runs

Fluency Coach is a web page with a small local server. Chrome can install that page as an app with
its own window and Dock icon. This page explains the pieces. Install steps are in the
[README](../README.md#standalone-app).

## Before and after

**Before:** two servers in two terminals, and the coach was one more browser tab.

```mermaid
flowchart LR
    t1[Terminal 1] --> api["Express :3001"]
    t2[Terminal 2] --> vite["Vite :5173"]
    tab[Browser tab] --> vite
    vite -- "/api" --> api
```

**After:** one server gives the built page and the API, and one script opens the app.

```mermaid
flowchart LR
    hotkey[Hotkey or terminal] --> script["scripts/open-app.sh"]
    script -- "starts it, detached" --> server["Express 127.0.0.1:3200<br/>page + /api"]
    server -.-> log[("fluency-coach.log")]
    script -- "launch by app id" --> app["Fluency Coach<br/>own window, Dock icon"]
    app --> server
```

## What the script does

```mermaid
flowchart TD
    start([open-app.sh]) --> ready["Install and build what is<br/>missing or out of date"]
    ready --> up{"Does /api/health<br/>say fluency-coach?"}
    up -- yes --> show
    up -- no --> busy{Is the port taken?}
    busy -- yes --> stop[Say so and end]
    busy -- no --> run["Start the server detached"]
    run --> wait{"Answers within 30 s?"}
    wait -- no --> log[Point to the log and end]
    wait -- yes --> show{Installed app found?}
    show -- yes --> launch["Chrome --app-id"]
    show -- no --> window["Chrome --app<br/>its own window, no Dock icon"]
```

- **It ends at once.** A launcher runs one script at a time. If the script stayed with the server,
  the second press of a hotkey would wait forever and look ignored.
- **It launches the app by its id,** read from the installed app's `Info.plist`, as the Dock does.
  Opening the `.app` only activates it, which shows nothing when its window is closed.
- **It checks who answers.** Another program on the same port is not mistaken for the coach.

## What makes the page installable

`client/public/manifest.json`, linked from `client/index.html`, with the name, the icons and
`display: standalone`. `launch_handler: focus-existing` brings back the open window instead of opening
a second one.

## Who may talk to the server

The server can hold an OpenAI key, so it listens on this machine only, and `server/requestGuard.js`
refuses `/api` and `/__quit` requests that come from another device, another site or a plain form.

## Quitting

**Quit** sends `POST /__quit`, which stops the server, and closes the window. A browser tab may not
close itself, so there it says that the tab can be closed.

## Settings

| Variable | What it changes | Default |
| --- | --- | --- |
| `PORT` | Address of the coach. The installed app keeps the port it was installed with | `3200` |
| `COACH_APP` | Path of the installed app | `~/Applications/Chrome Apps.localized/Fluency Coach.app` |
| `COACH_LOG` | Server log file | `$TMPDIR/fluency-coach.log` |

An older server environment file may still set `PORT=3001`. Remove that line when you run `npm start`
by hand, because the development page expects the server on 3200. The script always sets the port.
