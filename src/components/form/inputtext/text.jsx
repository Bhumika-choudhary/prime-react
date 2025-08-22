import { useState } from "react";
import { InputText } from "primereact/inputtext";

export default function BasicDemo() {
  const [value, setValue] = useState("");

  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <InputText value={value} onChange={(e) => setValue(e.target.value)} />

      <h3>Key Filter</h3>
      <InputText keyfilter="int" placeholder="Integers" />


{/* size  */}
      <h3>Sizes</h3>
      <h5>small</h5>
      <InputText type="text" className="p-inputtext-sm" placeholder="Small" />
      <h5>normal</h5>
      <InputText type="text" placeholder="Normal" />
      <h5>large</h5>
      <InputText type="text" className="p-inputtext-lg" placeholder="Large" />


      {/* Help Text  */}
      <h5>Help Text</h5>
      <p>text can be defined with the semantic small tag</p>
      <div className="flex flex-column gap-2">
    <label htmlFor="username">Username</label><br />
    <InputText id="username" aria-describedby="username-help" /><br />
    <small id="username-help">
        Enter your username to reset your password.
    </small>
</div>

    </div>
  );
}
