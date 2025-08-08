import './index.css';
import React, { useState } from 'react';
import Navbar from "./components/Navbar";
import Card from "./components/Card";
import data from "./components/data";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const cards = data.map(item => (
    <Card key={item.title} item={item} />
  ));

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <div className="cards">
        {cards}
      </div>
    </div>
  );
}

export default App;
