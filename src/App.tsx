import './App.css';
import { CardGenerator } from './components/CardGenerator';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🎉 The Ultimate Festive Birthday Card Generator 🎊</h1>
        <p>Enter the details below to generate a painfully honest birthday wish.</p>
      </header>
      <main>
        <CardGenerator />
      </main>
    </div>
  );
}

export default App;
