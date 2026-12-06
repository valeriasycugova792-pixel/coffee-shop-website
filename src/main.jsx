import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// общие стили подключаются ПЕРВЫМИ, чтобы стили отдельных блоков могли их уточнять
import './styles/global.css';
import App from './App.jsx';
// единые отступы между блоками: подключаются ПОСЛЕДНИМИ, чтобы переопределить отступы отдельных блоков
import './styles/rhythm.css';
import './styles/typography.css';
import './styles/fixes.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
