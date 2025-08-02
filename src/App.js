import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="app">
      <ProfileCard
        name="Monideepa Das"
        role="Frontend Developer"
        about="Passionate about building clean UI with React and CSS. Loves open source and community work."
        image="https://i.pravatar.cc/150?img=32"
      />
    </div>
  );
}

export default App;

