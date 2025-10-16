import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './hw4/HomePage';
import AboutPage from './hw4/AboutPage';

function App() {
  return (
    <div className="App">
      <>
        <BrowserRouter>
          <Routes>
              <Route exact path='/' element={<HomePage />}/>
              <Route path='/about' element={<AboutPage />}/>
          </Routes>
        </BrowserRouter>
      </>
    </div>
  );
}

export default App;
