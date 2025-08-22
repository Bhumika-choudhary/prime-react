import { useState } from "react";
import { InputSwitch } from "primereact/inputswitch";

export default function BasicDemo() {
  const [checked, setChecked] = useState(false);
      const [checked1, setChecked1] = useState(true);


  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <InputSwitch checked={checked} onChange={(e) => setChecked(e.value)} />

      {/* Preselection  */}

      <h3>Preselection</h3>
      <InputSwitch 
      checked={checked1} 
      onChange={(e) => setChecked1(e.value)} 
      />
        
    </div>
  );
}
