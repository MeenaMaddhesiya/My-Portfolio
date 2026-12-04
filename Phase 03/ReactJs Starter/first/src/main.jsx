import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./style.css";
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import { Footer } from  './Footer.jsx'
import UseStateExample from './UseStateExample.jsx'
import {Event} from "./Event.jsx";
import { Conditionals } from './Conditionals.jsx'
import Form  from './Form.jsx'
import FetchAPI from './FetchAPI.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar/>
    <div className="container">
      <Conditionals />
      <App title="Iphone" desc="phone iphonne16" price="100000"/>
      <App title="Samsung" desc="phone Samsung Ultra" price="50000"/>
      <App title="Oppo" desc="phone oppo cam" />
      <UseStateExample/>
      <Event/>
      <Form/>
      <FetchAPI/>
    </div>
    <Footer/>
  </StrictMode>,
);
