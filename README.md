# Fluency Coach

An application that generates stories, in both the native and the target language, and helps users to practice and improve their pronunciation and intonation.

## Running the Application Locally

1. Clone the repository and install dependencies:
    ```bash
    # Clone repository
    git clone [your-repo-url]
    cd fluency-coach

    # Install server dependencies
    cd server
    npm install

    # Install client dependencies
    cd ../client
    npm install
    ```

2. Open it:
    ```bash
    # From the project folder
    scripts/open-app.sh
    ```

    The first run also installs what is missing and builds the page. Speech needs a browser with
    speech synthesis; an OpenAI key in the server's environment file is optional and only improves
    the voice.

To work on the code, run `npm start` in one terminal and `npm --prefix client run dev` in another,
and open `http://localhost:5173`. After a change in `client/`, run `npm run build` to see it in the
app. `npm test` checks the server, the stories, the saved progress and the playback.

## Standalone App

Fluency Coach can run as its own app, with its own window, Dock icon and Cmd-Tab entry (macOS and
Google Chrome):

1. Run `scripts/open-app.sh`. The coach opens in its own window, without tabs or an address bar.
2. To give it a Dock icon too, open `http://localhost:3200` in a normal Chrome tab and press the
   install icon at the right of the address bar. From then on, the script opens the installed app and
   brings back its window when it is already open.
3. Point a launcher hotkey (Alfred, Raycast, Shortcuts) at the script to open the coach from anywhere.

**Quit** stops the server and closes the window. The app needs its local server, so open it with the
script and not from the Dock after quitting.

Step-by-step guide for a new user: [docs/OPENING_THE_COACH.md](docs/OPENING_THE_COACH.md).
How it works, with diagrams: [docs/STANDALONE_APP.md](docs/STANDALONE_APP.md).

## Using the Application

### Step-by-Step Practice Guide

1. Initial Setup:
    - Choose a level (Easy, Medium or Hard) and press "Start a story"
    - There are 12 stories, in English and Spanish, and each one repeats a structure or a sound
    - ✏️ opens another story of the level, 📚 lists them all, 💾 saves the story and its phase
    - The coach opens again where you left it. It keeps this in the browser, on your computer

2. Practice Phases:
    - **Phase 1**:
        - Read and listen to both languages
        - Compare English and Spanish texts
        - Use play buttons to hear proper pronunciation

    - **Phase 2**:
        - Focus on English text only
        - Practice pronunciation without Spanish reference

    - **Phase 3**:
        - Listen to full story in English
        - Practice speaking without reading

3. Best Practices:
    - Start with short sentences
    - Repeat each phase multiple times
    - Record yourself for comparison
    - Practice daily for best results

## Application Flow

```mermaid
graph TD
    A[Start App] --> B{Story Exists?}
    B -->|No| C[Show Welcome Screen]
    C --> D[Choose a level and start]
    B -->|Yes| E[Show Practice Screen]
    E --> F{Select Phase}
    F -->|Phase 1| G[Show Both Languages]
    F -->|Phase 2| H[Show English Only]
    F -->|Phase 3| I[Audio Only Mode]
    G --> J[Play Individual Sentences]
    H --> J
    I --> K[Play Full Story]
```

## Technical Implementation

### Core Components

1. Frontend (React + Vite):
    - `PracticeScreen.jsx`: Main practice interface
    - `App.jsx`: Root component
    - `App.css`: Styling and layout

2. Backend (Express):
    - `index.js`: Starts the server on this machine only
    - `app.js`: Serves the built page and the API from one address
    - `requestGuard.js`: Refuses requests from other sites and devices

### Key Features

1. Speech Synthesis (`client/src/lib/speaker.js`): reads one sentence after another, with the
   browser's voice or with OpenAI's, and stops when you ask or open something else.

2. Phase Management:
    - State-based UI rendering
    - Conditional content display
    - Progressive learning approach

### Stories

`client/src/data/stories.js` holds the stories. To add one, copy an entry and change its `id`,
`title`, `level`, `focus` (what it repeats), `sentences` and `words` (hints for words of the text).
`npm test` finds a missing translation or a hint for a word that is not in the text.

## Future Enhancements

1. Language Support:
    - Add Japanese support
    - Implement language selection
    - Support multiple writing systems

2. Audio Features:
    - Custom voice selection
    - Speed control
    - Pitch adjustment
    - Record user's voice

3. Learning Features:
    - Progress tracking
    - Pronunciation scoring
    - Vocabulary lists
    - Practice reminders

4. UI Improvements:
    - Mobile responsiveness
    - Dark/light themes
    - Customizable layouts
    - Animation effects

## Current Limitations

1. Speech Synthesis:
    - Robotic voice quality
    - Limited language support
    - Browser dependency

2. Story Management:
    - Fixed list of stories
    - No editing in the app

## Contributing

Guidelines for contributing:
1. Fork the repository
2. Create feature branch
3. Submit pull request
4. Follow code style

## License

MIT License - See LICENSE file for details

## OpenAI Text-to-Speech Integration

The application uses OpenAI's TTS service for higher quality voice synthesis. To enable this feature:

1. Get your OpenAI API key:
   - Visit https://platform.openai.com
   - Sign in or create an account
   - Go to API Keys section (top-right menu)
   - Click "Create new secret key"
   - Copy the key immediately (you won't be able to see it again)

2. Set up environment variables:
   ```bash
   # In the server directory
   cp .env.example .env
   ```

3. Edit your `.env` file:
   ```env
   OPENAI_API_KEY=your-api-key-here
   ENABLE_OPENAI_TTS=true
   ```

4. Restart your server for changes to take effect

### Voice Selection
- English text uses the 'nova' voice
- Spanish text uses the 'alloy' voice

### Fallback Behavior
The application will automatically fall back to browser TTS if:
- OpenAI API key is missing or invalid
- OpenAI TTS is disabled in settings
- Network errors occur
- API rate limits are exceeded

### Cost Considerations
- OpenAI's TTS service is not free
- Charges are based on character count
- Monitor usage in your OpenAI dashboard
- Set spending limits to avoid unexpected charges

### Troubleshooting
If you see the red warning banner:
1. Check that your API key is correctly set in `.env`
2. Verify `ENABLE_OPENAI_TTS=true` in `.env`
3. Restart the server
4. Clear browser cache and refresh

## Word Meaning Hover Feature

The application includes an interactive word translation feature that helps users understand English text:

### How to Use

1. Hold the Alt key (or Command key on Mac) to activate the meaning mode
2. Hover over any English word to see:
   - The word itself
   - Its Spanish translation
   - A detailed explanation in Spanish

### Features

- Works only on English text sections
- Activates only with clean Alt/Command press (no other modifier keys)
- Shows contextual explanations for better understanding
- Displays tooltips that stay above all other content

### Technical Notes

- Each story keeps the hints for its words in `client/src/data/stories.js`
- Tooltips are positioned dynamically based on viewport space
- The feature is automatically disabled for Spanish text sections
- Uses styled-components for consistent styling

### Keyboard Support

- Alt key (Windows/Linux)
- Command key (MacOS)
- Feature disables automatically when key is released
- Prevents activation with modifier key combinations (Shift+Alt, Ctrl+Alt, etc.)
