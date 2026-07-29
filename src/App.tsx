import './App.css';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Configurator } from './features/configurator/components/Configurator';
import { Layout } from './shared/components/layout/Layout';

const Products = () => (
  <Layout>
    <Configurator />
  </Layout>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
