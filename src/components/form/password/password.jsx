import { useState } from "react";
import { Password } from "primereact/password";

export default function BasicDemo() {
  const [value, setValue] = useState("");

  // for meter
  const [value1, setValue1] = useState("");

  // for local
  const [value2, setValue2] = useState("");

  // for toggle mask
  const [value3, setValue3] = useState("");

  // for template
  const [value4, setValue4] = useState("");

  const header = <h6>Pick a password</h6>;
  const footer = (
    <ul className="mt-2 pl-2" style={{ fontSize: "0.9rem" }}>
      <li>At least one lowercase</li>
      <li>At least one uppercase</li>
      <li>At least one numeric</li>
      <li>Minimum 8 characters</li>
    </ul>
  );

  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <Password
        value={value}
        onChange={(e) => setValue(e.target.value)}
        feedback={false}
        tabIndex={1}
      />

      {/* meter  */}

      <h3>Meter</h3>
      <p>
        Strength meter is displayed as a popup while a value is being entered.
      </p>
      <Password 
      value={value1} 
      onChange={(e) => setValue1(e.target.value)} 
      />

      {/* Locale */}

      <h3>Locale</h3>
      <p>
        translated at component level by promptLabel, weakLabel, mediumLabel and
        strongLabel properties.
      </p>
      <Password
        value={value2}
        onChange={(e) => setValue2(e.target.value)}
        promptLabel="Choose a password"
        weakLabel="Too simple"
        mediumLabel="Average complexity"
        strongLabel="Complex password"
      />

      {/* Toggle Mask */}

      <h3>Toggle Mask</h3>
      <p>
        {" "}
        toggleMask is present, an icon is displayed to show the value as plain
        text.
      </p>
      <Password
        value={value3}
        onChange={(e) => setValue3(e.target.value)}
        toggleMask
      />

      {/* Template  */}

      <h3>Template</h3>
      <p>
        Custom content is placed inside the popup using header and footer
        properties.
      </p>
      <Password
        value={value4}
        onChange={(e) => setValue4(e.target.value)}
        header={header}
        footer={footer}
      />
    </div>
  );
}
