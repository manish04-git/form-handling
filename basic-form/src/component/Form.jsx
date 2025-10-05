import React, { useState } from "react";
import FormChild from "./FormChild";

const Form = () => {

  const[data,setData]=useState();

  function handleForm(e){
 setData({...data,[e.target.name]:e.target.value})
  }
  return (
    <div className="container">
      <h3>SUBMIT YOUR DETAILS</h3>
      <form>
        <div className="form-input">
          <input type="text" placeholder="Enter your name *" name="name" onChange={handleForm} required />
        </div>
        <div className="form-input">
          <input type="email" placeholder="Enter Email address *" name="email" onChange={handleForm} required />
        </div>
        <div className="form-input">
          <input type="password" placeholder="password" />
        </div>
        <div className="form-input">
          <input type="tel" placeholder="Enter number" name="number" onChange={handleForm} />
        </div>
        <div className="checkbox">
        <input type="checkbox" required/>
        I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
      </div>
      <button type="submit" class="btn" onClick={handleForm}>SIGN UP </button>
      </form>

      {
        data && <FormChild user={data}/>
      }
    </div>
  );
};

export default Form;
