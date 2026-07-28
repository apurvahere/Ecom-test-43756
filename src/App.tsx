import './App.css';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Configurator } from './components/Configurator';

const Products = () => (
  <div className="w-full min-h-screen">
    <Configurator />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen w-full">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Products />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
