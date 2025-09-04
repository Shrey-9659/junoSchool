import { useState } from 'react';
import './FeedbackForm.css';

function FeedbackForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPass, setConfirmPass] = useState('')
    const [feedback, setFeedback] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault();
        if(name && email && password && confirmPass && feedback){
            if(password == confirmPass){
                if(feedback.length > 10){
                    alert("Feedback Submitted Successfully")
                }else{
                    alert("Feedback should be greater than 10 characters")
                }
            }else{
                alert("Confirm Password doesn't match")
            }
        }
    }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Feedback Form</h2>

      <label>Name:</label>
      <input
        type="text"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {(name == false) && <span className='error'>Name is required</span>}

      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        {(!email) && <span className='error'>Email is required</span>}

      <label>Password:</label>
      <input
        type="password"
        name="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        {(!password) && <span className='error'>Password is required</span>}

      <label>Confirm Password:</label>
      <input
        type="password"
        name="confirmPassword"
        value={confirmPass}
        onChange={(e) => setConfirmPass(e.target.value)}
        />
        {(!confirmPass) && <span className='error'>Password is required</span>}

      <label>Feedback:</label>
      <textarea
        name="feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        />
        {(!feedback) && <span className='error'>Feedback is required</span>}

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;


//   {errors.name && <span className="error">{errors.name}</span>}


// controlled components 
// error handling