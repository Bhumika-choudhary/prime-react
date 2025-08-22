import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { RadioButton } from "primereact/radiobutton";

// ✅ Required CSS
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

export default function BasicDemo() {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);
  const [radioValue, setRadioValue] = useState("");
  const [price, setPrice] = useState(null);

  return (
    <div className="p-4">
      <h3>Basic</h3>
      <div className="p-inputgroup flex-1">
        <span className="p-inputgroup-addon">
          <i className="pi pi-user"></i>
        </span>
        <InputText placeholder="Username" />
      </div>

      <div className="p-inputgroup flex-1 mt-3">
        <span className="p-inputgroup-addon">$</span>
        <InputNumber
          value={price}
          onValueChange={(e) => setPrice(e.value)}
          placeholder="Price"
        />
        <span className="p-inputgroup-addon">.00</span>
      </div>

      <div className="p-inputgroup flex-1 mt-3">
        <span className="p-inputgroup-addon">www</span>
        <InputText placeholder="Website" />
      </div>

      {/* Multiple  */}
      <h3 className="mt-4">Multiple</h3>
      <p>Multiple add-ons can be placed inside the same group.</p>

      <div className="p-inputgroup w-full md:w-30rem">
        <span className="p-inputgroup-addon">
          <i className="pi pi-clock"></i>
        </span>
        <span className="p-inputgroup-addon">
          <i className="pi pi-star-fill"></i>
        </span>
        <InputNumber
          value={price}
          onValueChange={(e) => setPrice(e.value)}
          placeholder="Price"
        />
        <span className="p-inputgroup-addon">$</span>
        <span className="p-inputgroup-addon">.00</span>
      </div>

      {/* Button */}
      <h3 className="mt-4">Button</h3>

      <div className="card flex flex-column md:flex-row gap-3">
        <div className="p-inputgroup flex-1">
          <Button label="Search" />
          <InputText placeholder="Keyword" />
        </div>

        <div className="p-inputgroup flex-1">
          <InputText placeholder="Keyword" />
          <Button icon="pi pi-search" className="p-button-warning" />
        </div>

        <div className="p-inputgroup flex-1">
          <Button icon="pi pi-check" className="p-button-success" />
          <InputText placeholder="Vote" />
          <Button icon="pi pi-times" className="p-button-danger" />
        </div>
      </div>

      {/* Checkbox & RadioButton */}
      <h3 className="mt-4">Checkbox & RadioButton</h3>

      <div className="card flex flex-column md:flex-row gap-3">
        <div className="p-inputgroup flex-1">
          <InputText placeholder="Price" />
          <span className="p-inputgroup-addon">
            <RadioButton
              name="rb1"
              value="rb1"
              checked={radioValue === "rb1"}
              onChange={(e) => setRadioValue(e.value)}
            />
          </span>
        </div>

        <div className="p-inputgroup flex-1">
          <span className="p-inputgroup-addon">
            <Checkbox
              checked={checked1}
              onChange={(e) => setChecked1(e.checked)}
            />
          </span>
          <InputText placeholder="Username" />
        </div>

        <div className="p-inputgroup flex-1">
          <span className="p-inputgroup-addon">
            <Checkbox
              checked={checked2}
              onChange={(e) => setChecked2(e.checked)}
            />
          </span>
          <InputText placeholder="Website" />
          <span className="p-inputgroup-addon">
            <RadioButton
              name="rb2"
              value="rb2"
              checked={radioValue === "rb2"}
              onChange={(e) => setRadioValue(e.value)}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
