import { useState } from "react";
import { Chips } from "primereact/chips";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

export default function ChipsDemo() {
  const [value, setValue] = useState([]);

  // ✅ custom template for each chip
  const customChip = (item) => {
    return (
      <div className="flex items-center gap-2">
        <span>{item} - (active)</span>
        <i className="pi pi-user-plus text-green-600"></i>
      </div>
    );
  };

  return (
    <>
      <h3>Values separated by Enter</h3>
      <div className="card p-fluid">
        <Chips
          value={value}
          onChange={(e) => setValue(e.value)}
          placeholder="Type and press Enter"
        />
      </div>

      <h3>Values separated by Comma</h3>
      <div className="card p-fluid">
        <Chips
          value={value}
          onChange={(e) => setValue(e.value)}
          separator=","
          placeholder="Enter values separated by comma"
        />
      </div>

      <h3>Custom Template with activeness</h3>
      <div className="card p-fluid">
        <Chips
          value={value}
          onChange={(e) => setValue(e.value)}
          itemTemplate={customChip}
          placeholder="Type something..."
        />
      </div>

      {/* Key Filter  */}

      <h3> use only integer value in this filter you do not apply aplhabet</h3>
      <div className="card p-fluid">
        <Chips
          value={value}
          onChange={(e) => setValue(e.value)}
          keyfilter="int"
          placeholder="use only int value"
        />
      </div>
    </>
  );
}
