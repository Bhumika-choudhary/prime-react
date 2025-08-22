import { useState } from "react";
import { InputMask } from "primereact/inputmask";

export default function BasicDemo() {
  const [value, setValue] = useState();

  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <InputMask
        value={value}
        onChange={(e) => setValue(e.target.value)}
        mask="99-9999999999"
        placeholder="99-999999999"
      />

      {/* Mask  */}
      <h3>Mask</h3>
      <label htmlFor="ssn" className="font-bold block mb-2">
        SSN
      </label>
      <InputMask
        id="ssn"
        mask="999-99-9999"
        placeholder="999-99-9999"
      ></InputMask>

      <label htmlFor="phone" className="font-bold block mb-2">
        Phone
      </label>
      <InputMask
        id="phone"
        mask="(999) 999-9999"
        placeholder="(999) 999-9999"
      ></InputMask>

      <label htmlFor="serial" className="font-bold block mb-2">
        Serial
      </label>
      <InputMask
        id="serial"
        mask="a*-999-a999"
        placeholder="a*-999-a999"
      ></InputMask>

      {/* Optional  */}
      <h3>Optional</h3>
      <InputMask
        value={value}
        onChange={(e) => setValue(e.target.value)}
        mask="(999) 999-9999? x99999"
        placeholder="(999) 999-9999? x99999"
      />

      {/* Slot Char  */}
      <h3>Slot Char</h3>

      <InputMask
        value={value}
        onChange={(e) => setValue(e.target.value)}
        mask="99/99/9999"
        placeholder="99/99/9999"
        slotChar="mm/dd/yyyy"
      />
    </div>
  );
}
