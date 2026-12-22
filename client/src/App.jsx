import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import ReminderNotification from "./components/ReminderNotification";

import {
  BrowserRouter,
  Route,
  Routes,
  Navigate
} from 'react-router-dom';

import { useState } from 'react';

import { DashBoardComponent } from './components/dashboardComponent.jsx';
import { AddSessionComponent } from './components/addsessionComponents.jsx';
import { LoginComponent } from './components/loginComponent.jsx';
import { RegisterComponent } from './components/registerComponent.jsx';
import Navbar from './components/Navbar.jsx';

const quotes = [
  "Success is the sum of small efforts repeated every day.",
  "The secret of getting ahead is getting started.",
  "Study today, shine tomorrow.",
  "Small progress every day leads to big results.",
  "Learning never exhausts the mind.",
  "Your future is created by what you learn today.",
  "Dream big, study hard, achieve more.",
  "Every page you read takes you one step closer to success."
];

function App() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showEmoji, setShowEmoji] = useState(false);
  const [emojiKey, setEmojiKey] = useState(0);

  const changeQuote = () => {
    setQuoteIndex((previousIndex) =>
      (previousIndex + 1) % quotes.length
    );
  };

  const handleEmojiClick = (e) => {
    if (e.target.closest("button, a")) {
      setShowEmoji(true);
      setEmojiKey(previous => previous + 1);

      setTimeout(() => {
        setShowEmoji(false);
      }, 1000);
    }
  };

  return (
    <BrowserRouter>
      <div onClick={handleEmojiClick}>

        {showEmoji && (
          <div className="click-emoji" key={emojiKey}>
            😍
          </div>
        )}

        <header className="app-header text-center">
          <h1>📚 Smart Study Planner</h1>

          <p
            className="header-quote"
            onMouseEnter={changeQuote}
            title="Move your cursor here for another quote"
          >
            "{quotes[quoteIndex]}"
          </p>

          <p className="header-subtitle">
            Plan Your Studies • Track Your Progress • Achieve Your Goals
          </p>
        </header>

        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginComponent />} />
          <Route path="/register" element={<RegisterComponent />} />
          <Route path="/dashboard" element={<DashBoardComponent />} />
          <Route path="/addsession" element={<AddSessionComponent />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
 