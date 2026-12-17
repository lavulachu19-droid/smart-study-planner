
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from 'react-router-dom';

import { DashBoardComponent } from './components/dashboardComponent.jsx';
import { AddSessionComponent } from './components/addsessionComponents.jsx';
import { LoginComponent } from './components/loginComponent.jsx';
import { RegisterComponent } from './components/registerComponent.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="bg-info text-white p-3">
        <h1>Smart Study Planner</h1>
      </header>

      <nav className="bg-dark p-3">
        <Link className="m-2 text-white" to="/login">Login</Link>
        <Link className="m-2 text-white" to="/register">Register</Link>
        <Link className="m-2 text-white" to="/dashboard">Dashboard</Link>
        <Link className="m-2 text-white" to="/addsession">Add Session</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginComponent />} />
        <Route path="/register" element={<RegisterComponent />} />
        <Route path="/dashboard" element={<DashBoardComponent />} />
        <Route path="/addsession" element={<AddSessionComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
