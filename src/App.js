

import './App.css';
import Email from './components/Email';
import Form from './components/Form';
import Home from './components/Home';
import Informationtable from './components/Informationtable';
import { useState } from 'react';

function App() {
  const [Users, setUsers] = useState([]);
  const [about, setAbout] = useState("");

  const Handleusercase = (Newuser) => {
    setUsers([...Users, {
      ...Newuser,
      about: about
    }]);
  };

  return (
    <>
      <Home titles="event" homepage="mainpage" />
      <div className="container">
        <Form
          Exampletextarea="About yourself"
          onTextChange={setAbout}
        />
        <Email
          yourEmail="provide your personal email"
          onAdd={Handleusercase}
        />
        <Informationtable
          First="Email address"
          Last="Password"
          Handle="About yourself"
          users={Users}
        />
      </div>
    </>
  );
}

export default App;


  