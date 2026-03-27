import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";

import Layout from './components/layout'
import { BrowserRouter } from 'react-router-dom';

function App() {

  return (
    <>
      <BrowserRouter>

        <Layout />

      </BrowserRouter>

    </>
  )
}

export default App

