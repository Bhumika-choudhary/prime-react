import { useState } from "react";
import { Knob } from "primereact/knob";
import { Button } from "primereact/button";

export default function BasicDemo() {
  const [value0, setValue0] = useState(0);

  // for Min/Max
  const [value1, setValue1] = useState(0);

  // for Step
  const [value2, setValue2] = useState(0);

  //   for Template
  const [value3, setValue3] = useState(0);

// for reactive 
  const [value, setValue] = useState(0);



  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <Knob value={value0} onChange={(e) => setValue0(e.value)} />

      {/* Min/Max  */}
      <h3>Min/Max</h3>

      <p>
        Boundaries are configured with the min and max properties whose defaults
        are 0 and 100 respectively.
      </p>
      <Knob
        value={value1}
        onChange={(e) => setValue1(e.value)}
        min={-50}
        max={50}
      />

      {/* Step  */}

      <h3>Step</h3>
      <p>Size of each movement is defined with the step property</p>
      <Knob value={value2} step={10} onChange={(e) => setValue2(e.value)} />

      {/* Template*/}
      <h3>Template</h3>
      <p>
        {" "}
        that can be customized with the valueTemplate property having 60 as the
        placeholder .
      </p>

      <Knob
        value={value3}
        onChange={(e) => setValue3(e.value)}
        valueTemplate={"{value}%"}
      />

      {/* Reactive  */}

      <h3>Reactive</h3>
      <p>Knob can be controlled with custom controls as well.</p>
      <Knob value={value} size={150} />
      <Button
        icon="pi pi-plus"
        onClick={() => setValue(value + 1)}
        disabled={value === 100}
      />
      <Button
        icon="pi pi-minus"
        onClick={() => setValue(value - 1)}
        disabled={value === 0}
      />
    </div>
  );
}
