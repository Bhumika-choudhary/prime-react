import { useState } from "react";
import { TriStateCheckbox } from "primereact/tristatecheckbox";

export default function BasicDemo() {
  const [value, setValue] = useState(null);
  const [value1, setValue1] = useState(null);

  return (
    <div className="card flex flex-column align-items-center gap-3">
      <h3>Basic</h3>
      <TriStateCheckbox value={value} onChange={(e) => setValue(e.value)} />
      <label>{String(value)}</label>

      <h3>Filled</h3>
      <TriStateCheckbox
        variant="filled"
        value={value1}
        onChange={(e) => setValue1(e.value)}
      />
    </div>
  );
}
