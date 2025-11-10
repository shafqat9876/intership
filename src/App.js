import React from 'react';
import AppRoutes from './routes/AppRoutes';
import NavBar from './components/NavBar';

function App() {
  return (
    <div className="App">
      <NavBar />
      <div className="container my-4">
        <AppRoutes />
      </div>
    </div>
  );
}

export default App;
