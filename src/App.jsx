import React, { useState } from 'react';
import './App.css';
import Footer from './components/Footer';
import Services from './components/Services';
import BookingSection from './components/BookingSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';

function App() {
  const [selectedEvent, setSelectedEvent] = useState({
    eventType: 'Wedding',
    teamSize: '10 Members',
  });

  const handleSelectPackage = (eventType, teamSize) => {
    setSelectedEvent({ eventType, teamSize });
  };

  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Services onSelectPackage={handleSelectPackage} />
        <Gallery />
        <BookingSection selectedEvent={selectedEvent} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

