import { useState } from 'react';
import './App.css';
import PracticeScreen from './components/PracticeScreen';
import QuitButton from './components/QuitButton';

function App() {
    const [stopped, setStopped] = useState(false);

    // Without the practice screen, a story that is being read ends too.
    return (
        <div className="app">
            {!stopped && <PracticeScreen />}
            <QuitButton stopped={stopped} onStopped={() => setStopped(true)} />
        </div>
    );
}

export default App;
