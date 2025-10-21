import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Form />
  </React.StrictMode>
);

function Cricket() {
  return <h2>I am a soon-to-be Olympic sport!</h2>;
}

function ILoveMen() {
  return (
    <>
      <h1>I love men so much</h1>
      <Cricket />
    </>
  );
}

function Form() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleAgeChange = (event) => {
    setAge(event.target.value);
  };

  const handleGenderChange = (event) => {
    setGender(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData({ age, gender }); // Pass both age and gender to AgeCheck
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Enter age:</label>
        <input
          type="number"
          id="age"
          value={age}
          onChange={handleAgeChange}
        ></input>
        <br />
        <label >Select gender:</label>
        <select id="gender" value={gender} onChange={handleGenderChange}>
          <option value="">--Select--</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <br />
        <button type="submit">Submit</button>
      </form>
      {submittedData && <AgeCheck age={submittedData.age} gender={submittedData.gender} />}
    </>
  );
}

function AgeCheck({ age, gender }) {
  let message;

  if (!gender) {
    message = 'Please select a gender.';
  } else if (age < 0) {
    message = 'Fuck off, don\'t play with me, put your REAL age'
  }
   else if (!(gender == 'male') && age < 13) {
    message = "good age, but I only like penis"
  } else if (!(gender == 'male') && age >=13) {
    message = "oh hell nah, you not even a man and an old head, hell nahh!"
  } 
  else if (age < 13) {
    message = 'Perfect age, give me a call, I will give your wee wee a spec test'
  } else {
    message = 'Too old, old head, get out'
  }

  return <h2>{message}</h2>;
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
