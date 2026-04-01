import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

class Doc extends React.Component {
  componentDidMount() {
    document.title = "We Dont Waste Food";
  }
  render() {
    return <></>;  // ✅ Empty fragment instead of empty <form>
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Doc />
    <App />
  </React.StrictMode>
);

reportWebVitals();