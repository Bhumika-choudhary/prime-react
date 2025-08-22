import { useState } from "react";
import { InputTextarea } from "primereact/inputtextarea";

export default function BasicDemo() {
  const [value, setValue] = useState("");

//   for Auto Resize 
  const [value1, setValue1] = useState("");


  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <InputTextarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={5}
        cols={30}
      />

      {/* Auto Resize  */}

      <h3>Auto Resize</h3>
      <InputTextarea
        autoResize
        value={value1}
        onChange={(e) => setValue1(e.target.value)}
        rows={5}
        cols={30}
      />

      {/* Key Filter  */}
      <h3>Key Filter</h3>
      <InputTextarea keyfilter="int" placeholder="Integers" rows={5} cols={30} />
         
    </div>
  );
}
