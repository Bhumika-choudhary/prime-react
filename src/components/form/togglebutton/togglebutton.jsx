import { useState } from "react";
import { ToggleButton } from "primereact/togglebutton";

export default function BasicDemo() {
  const [checked, setChecked] = useState(false);
  const [checked1, setChecked1] = useState(false);

  return (
    <div className="card flex justify-content-center">

        <h3>Basic</h3>
      <ToggleButton
        checked={checked}
        onChange={(e) => setChecked(e.value)}
        className="w-8rem"
      />

      {/* customized  */}

      <h3>Customized</h3>
      <ToggleButton
        onLabel="I confirm"
        offLabel="I reject"
        onIcon="pi pi-check"
        offIcon="pi pi-times"
        checked={checked1}
        onChange={(e) => setChecked1(e.value)}
      />
    </div>
  );
}
