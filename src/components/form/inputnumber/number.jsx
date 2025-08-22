import { useState } from "react";
import { InputNumber } from "primereact/inputnumber";

export default function NumeralsDemo() {
  const [value1, setValue1] = useState(42723);
  const [value2, setValue2] = useState(58151);
  const [value3, setValue3] = useState(2351.35);
  const [value4, setValue4] = useState(50);

  // for button

  const [valueb1, setValueb1] = useState(null);
  const [valueb2, setValueb2] = useState(null);
  const [valueb3, setValueb3] = useState(null);
  

//   for vertical 

  const [valuec1, setValuec1] = useState(0);



  return (
    <div className="card flex flex-wrap gap-3 p-fluid">
      <h3>Numerals</h3>
      <div className="flex-auto">
        <label htmlFor="integeronly" className="font-bold block mb-2">
          Integer Only
        </label>
        <InputNumber
          inputId="integeronly"
          value={value1}
          onValueChange={(e) => setValue1(e.value)}
        />
      </div>
      <div className="flex-auto">
        <label htmlFor="withoutgrouping" className="font-bold block mb-2">
          Without Grouping
        </label>
        <InputNumber
          inputId="withoutgrouping"
          value={value2}
          onValueChange={(e) => setValue2(e.value)}
          useGrouping={false}
        />
      </div>
      <div className="flex-auto">
        <label htmlFor="minmaxfraction" className="font-bold block mb-2">
          Min-Max Fraction Digits
        </label>
        <InputNumber
          inputId="minmaxfraction"
          value={value3}
          onValueChange={(e) => setValue3(e.value)}
          minFractionDigits={2}
          maxFractionDigits={5}
        />
      </div>
      <div className="flex-auto">
        <label htmlFor="minmax" className="font-bold block mb-2">
          Min-Max Boundaries
        </label>
        <InputNumber
          inputId="minmax"
          value={value4}
          onValueChange={(e) => setValue4(e.value)}
          min={0}
          max={100}
        />
      </div>

      {/* Locale  */}

      <h3>Locale</h3>

      <h5>User Locale</h5>
      <InputNumber
        value={value1}
        onValueChange={(e) => setValue1(e.value)}
        minFractionDigits={2}
      />
      <h5>United States Locale</h5>
      <InputNumber
        value={value2}
        onValueChange={(e) => setValue2(e.value)}
        locale="en-US"
        minFractionDigits={2}
      />

      <h5>German Locale</h5>
      <InputNumber
        value={value3}
        onValueChange={(e) => setValue3(e.value)}
        locale="de-DE"
        minFractionDigits={2}
      />

      <h5>Indian Locale</h5>
      <InputNumber
        value={value4}
        onValueChange={(e) => setValue4(e.value)}
        locale="en-IN"
        minFractionDigits={2}
      />

      {/* Currency  */}

      <h3>Currency</h3>
      <h5>United States</h5>
      <InputNumber
        inputId="currency-us"
        value={value1}
        onValueChange={(e) => setValue1(e.value)}
        mode="currency"
        currency="USD"
        locale="en-US"
      />
      <h5>Germany</h5>
      <InputNumber
        inputId="currency-germany"
        value={value2}
        onValueChange={(e) => setValue2(e.value)}
        mode="currency"
        currency="EUR"
        locale="de-DE"
      />
      <h5>India</h5>
      <InputNumber
        inputId="currency-india"
        value={value3}
        onValueChange={(e) => setValue3(e.value)}
        mode="currency"
        currency="INR"
        currencyDisplay="code"
        locale="en-IN"
      />
      <h5>Japan</h5>
      <InputNumber
        inputId="currency-japan"
        value={value4}
        onValueChange={(e) => setValue4(e.value)}
        mode="currency"
        currency="JPY"
        locale="jp-JP"
      />

      {/* Prefix & Suffix  */}

      <h3>Prefix & Suffix</h3>

      <h5>Mile</h5>
      <InputNumber
        value={value1}
        onValueChange={(e) => setValue1(e.value)}
        suffix=" mi"
      />

      <h5>Percent</h5>
      <InputNumber
        value={value2}
        onValueChange={(e) => setValue2(e.value)}
        prefix="%"
      />

      <h5>Expiry</h5>
      <InputNumber
        value={value3}
        onValueChange={(e) => setValue3(e.value)}
        prefix="Expires in "
        suffix=" days"
      />

      <h5>Temperature</h5>
      <InputNumber
        value={value4}
        onValueChange={(e) => setValue4(e.value)}
        prefix="&uarr; "
        suffix="℃"
        min={0}
        max={40}
      />

      {/* Buttons  */}

      <h3>Buttons</h3>

      <h5>Stacked</h5>
      <InputNumber
        value={valueb1}
        onValueChange={(e) => setValueb1(e.value)}
        showButtons
        mode="currency"
        currency="USD"
      />

      <h5>Min-Max Boundaries</h5>
      <InputNumber
        value={valueb2}
        onValueChange={(e) => setValueb2(e.value)}
        mode="decimal"
        showButtons
        min={0}
        max={100}
      />

      <h5>Horizontal with Step</h5>
      <InputNumber
        value={valueb3}
        onValueChange={(e) => setValueb3(e.value)}
        showButtons
        buttonLayout="horizontal"
        step={0.25}
        decrementButtonClassName="p-button-danger"
        incrementButtonClassName="p-button-success"
        incrementButtonIcon="pi pi-plus"
        decrementButtonIcon="pi pi-minus"
        mode="currency"
        currency="EUR"
      />

      {/* Vertical  */}

      <h3>Vertical</h3>

      <InputNumber
        value={valuec1}
        onValueChange={(e) => setValuec1(e.value)}
        showButtons
        buttonLayout="vertical"
        style={{ width: "4rem" }}
        decrementButtonClassName="p-button-secondary"
        incrementButtonClassName="p-button-secondary"
        incrementButtonIcon="pi pi-plus"
        decrementButtonIcon="pi pi-minus"
      />
    </div>
  );
}
