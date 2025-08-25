import './App.css';
import Navbar from './Component/Navbar/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import EmojiCursor from './Component/Emojicursor/Emojicursor';

function App() {
  return (
    <Router>
      <EmojiCursor/>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );;
}

export default App;
