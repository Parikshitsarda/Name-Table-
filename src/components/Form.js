
import React, { useState } from 'react';

export default function Form(props) {

  const [Text, setText] = useState("tell me about yourself");

  const handleUppercase = () => {
    let newtext = Text.toUpperCase();
    setText(newtext);
  };

  return (
    <div className="container mt-4">

      <div className="form-field mb-3">
        <label
          htmlFor="exampleFormControlTextarea1"
          className="form-label"
        >
          {props.Exampletextarea}
        </label>

        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          value={Text}
onChange={(e) => {
  setText(e.target.value);
  props.onTextChange(e.target.value);
}}
        />

        <button
          className="btn btn-primary mt-3"
          onClick={handleUppercase}
        >
          Convert to Uppercase
        </button>

      </div>
    </div>
  );
}






