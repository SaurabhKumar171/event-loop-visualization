import { useEffect } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import EventLoopVisualizer from '@/pages/EventLoopVisualizer';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <div className="App min-h-screen">
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EventLoopVisualizer />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;