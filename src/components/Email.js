
import React, { useState } from 'react';
export default function Email(props) {
    const [Email, setEmail] = useState("");
    
        const [Password, setPassword] = useState("");
        const handleSubmit = (e) => {
  e.preventDefault();

  props.onAdd({
    email: Email,
    password: Password
  });
};
     

    
    

  return (
    <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label for="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"value={Email}
onChange={(e) => setEmail(e.target.value)}/>
    <div id="emailHelp" className="form-text">{props.yourEmail}</div>
  </div>
  <div className="mb-3">
    <label for="exampleInputPassword1" className="form-label">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1"value={Password}
onChange={(e) => setPassword(e.target.value)}/>
  </div>
  
  <button type="submit" className="btn-solid theme-primary">Submit</button>
</form>
  )
}
