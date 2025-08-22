import { useState } from "react";
import { SelectButton } from "primereact/selectbutton";

export default function BasicDemo() {
  const options = ["Off", "On"];
  const [value, setValue] = useState(options[0]);


  // for multiple 

  const [value1, setValue1] = useState([]);

// for template 
  const [value2, setValue2] = useState([]);

  const items = [
    { name: "Red", value: "red" },
    { name: "Blue", value: "blue" },
    { name: "Green", value: "green" },
    { name: "Yellow", value: "yellow" },
  ];


  const justifyOptions = [
  { icon: "pi pi-align-left" },
  { icon: "pi pi-align-right"},
  { icon: "pi pi-align-center" },
  { icon: "pi pi-align-justify"}
];

const justifyTemplate = (option) => {
  return (
    <div className="flex align-items-center gap-2">
      <i className={option.icon}></i>
      <span>{option.value}</span>
    </div>
  );
};


  return (
    <div className="card flex flex-column gap-4 justify-content-center">
      <h3>Basic</h3>
      <SelectButton
        value={value}
        onChange={(e) => setValue(e.value)}
        options={options}
      />

      {/* multiple selection  */}
      <h3>Multiple</h3>
      <SelectButton
        value={value1}
        onChange={(e) => setValue1(e.value)}
        optionLabel="name"
        options={items}
        multiple
      />

      {/* template  */}

      <h3>Template</h3>

      <SelectButton
        value={value2}
        onChange={(e) => setValue2(e.value)}
        itemTemplate={justifyTemplate}
        optionLabel="value"
        options={justifyOptions}
      />
    </div>
  );
}
