import { useState } from "react";
import { InputOtp } from "primereact/inputotp";
import { Button } from "primereact/button";


export default function BasicDemo() {
  const [token, setTokens] = useState();

  //   for otp
  const [token1, setTokens1] = useState();

// for integer only 
  const [token2, setTokens2] = useState();


   // Optional custom input style
  const customInput = (props) => {
    return (
      <input
        {...props}
        className="p-inputtext p-component text-center"
        style={{ width: "2.5rem", height: "2.5rem", margin: "0 4px" }}
      />
    );
  };

  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <InputOtp 
      value={token}
       onChange={(e) => setTokens(e.value)} 
       />



      {/* Enable the mask option to hide the values in the input fields  */}

      <h3>Mask</h3>
      <p>Enable the mask option to hide the values in the input fields.</p>

      <InputOtp 
      value={token1} 
      onChange={(e) => setTokens1(e.value)} 
      mask 
      />



      {/* integerOnly is present, only integers can be accepted as input.  */}

      <h3>Integer Only</h3>
      <p>integerOnly is present, only integers can be accepted as input.</p>
      
       <InputOtp 
       value={token2} 
       onChange={(e) => setTokens2(e.value)} 
       integerOnly/>


{/* Sample  */}
<h3>Sample</h3>

       <div className="flex flex-column align-items-center">
    <p className="font-bold text-xl mb-2">Authenticate Your Account</p>
    <p className="text-color-secondary block mb-5">Please enter the code sent to your phone.</p>
    <InputOtp value={token} onChange={(e) => setTokens(e.value)} length={6} inputTemplate={customInput} style={{gap: 0}}/>
    <div className="flex justify-content-between mt-5 align-self-stretch">
        <Button label="Resend Code" link className="p-0"></Button>
        <Button label="Submit Code"></Button>
    </div>
</div>
         
    </div>
  );
}
