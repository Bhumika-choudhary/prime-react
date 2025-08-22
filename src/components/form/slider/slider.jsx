import { useState } from "react";
import { Slider } from "primereact/slider";
import { SelectButton } from "primereact/selectbutton";
import { InputText } from "primereact/inputtext";

export default function FilterDemo() {

    // for basic 
      const [value, setValue] = useState("");


  // for input
  const [value1, setValue1] = useState("");

  // Selected filter type
  const [filter, setFilter] = useState("blur");

  // Filter values for different effects
  const [filterValues, setFilterValues] = useState({
    blur: 0,
    brightness: 100,
    contrast: 100,
  });

  // Options for SelectButton
  const filterOptions = [
    { label: "Blur", value: "blur" },
    { label: "Brightness", value: "brightness" },
    { label: "Contrast", value: "contrast" },
  ];

  // Generate CSS filter style
  const filterStyle = () => {
    return {
      filter: `
                blur(${filterValues.blur}px) 
                brightness(${filterValues.brightness}%)
                contrast(${filterValues.contrast}%)
            `,
    };
  };

  return (
    <div className="card flex justify-content-center">
    

    {/* basic  */}
     
     <h3>Basic</h3>
     <Slider value={value} onChange={(e) => setValue(e.value)} />
         

      {/* input  */}

      <h3>Input</h3>
      <InputText value={value1} onChange={(e) => setValue1(e.target.value)} />
      <Slider value={value1} onChange={(e) => setValue1(e.value)} />


      {/* for filter  */}
      <h3>Filter</h3>

      <p>
        Slider is used as a controlled input with value and onChange properties.
      </p>
      <div className="flex flex-column align-items-center">
        <img
          alt="user header"
          className="w-full md:w-20rem border-round mb-4"
          src="https://primefaces.org/cdn/primevue/images/card-vue.jpg"
          style={filterStyle()}
        />

        {/* Select filter type */}
        <SelectButton
          value={filter}
          onChange={(e) => setFilter(e.value)}
          options={filterOptions}
          className="mb-3"
        />

        {/* Slider for selected filter */}
        <Slider
          value={filterValues[filter]}
          onChange={(e) => {
            setFilterValues((prev) => ({
              ...prev,
              [filter]: e.value,
            }));
          }}
          className="w-14rem"
          min={filter === "blur" ? 0 : 50} // px for blur, % for others
          max={filter === "blur" ? 20 : 200}
        />
      </div>
    </div>
  );
}





