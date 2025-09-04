import React, { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const handleSubmit = () => {
    console.log(`name : ${name}`)
    console.log(`feedback : ${feedback}`)
    setName("")
    setFeedback("")
  };
  return (
    <>
      <input
        style={{ padding: "0.5rem 1rem" }}
        type="text"
        name=""
        id=""
        placeholder="Enter your name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <textarea
        style={{ padding: "0.5rem 1rem" }}
        name=""
        id=""
        cols="30"
        rows="10"
        placeholder="Give feedback"
        value={feedback}
        onChange={e => setFeedback(e.target.value)}
      ></textarea>
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
};

export default Form;

// useState || prior classes
// calculator
// first component : sign up page - email name password
// second component : user button - display -> "welcome name"