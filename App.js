import logo from './logo.svg';
import './App.css';
import Navbar from './componenets/Navbar';

import About from './componenets/About';
import TextFormx from './TextFormx';
import React, {useState } from 'react';
import Alert from './componenets/Alert';
import { BrowserRouter } from "react-router";






function App() {
 
 const[mode,setMode]=useState('light');
   const toggleMode=()=>{
    if (mode==='light'){
    setMode('dark');
    document.body.style.backgroundColor='#042743';
    showAlert("DARK MODE BEEN ACTIVATED","SUCCESS")

   }
   else{
    setMode('light')
    document.body.style.backgroundColor='white';
    showAlert("LIGHT MODE HAS BEEN ACTIVATED","SUCCESS")
  }
  }
  const[alert,setAlert]=useState(null);
  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(()=>{
      setAlert(null);

    },2000)
  }

    return (
      <>
     
        <Navbar title="Textutils" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="container my-3">
         
             
          
            
              
        {<TextFormx showAlert={showAlert} heading="Enter the text to analyse below" mode={mode} />}
            
        </div>
   
    </>
  );
}

export default App;


