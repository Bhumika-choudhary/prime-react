import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import 'primeicons/primeicons.css';
 import { Dropdown } from "primereact/dropdown";

export default function DropdownDemo() {
  const [selectedCity, setSelectedCity] = useState(null);
  const cities = [
    { name: "New York", code: "NY" },
    { name: "Rome", code: "RM" },
    { name: "London", code: "LDN" },
    { name: "Istanbul", code: "IST" },
    { name: "Paris", code: "PRS" },
  ];

 const groupedCities = [
  {
    label: 'Germany',
    items: [
      { label: 'Berlin', value: 'Berlin' },
      { label: 'Frankfurt', value: 'Frankfurt' },
      { label: 'Munich', value: 'Munich' }
    ]
  },
  {
    label: 'USA',
    items: [
      { label: 'Chicago', value: 'Chicago' },
      { label: 'New York', value: 'New York' },
      { label: 'Los Angeles', value: 'Los Angeles' }
    ]
  },
  {
    label: 'India',
    items: [
      { label: 'Delhi', value: 'Delhi' },
      { label: 'Mumbai', value: 'Mumbai' },
      { label: 'Bangalore', value: 'Bangalore' }
    ]
  },
  {
    label: 'United Kingdom',
    items: [
      { label: 'London', value: 'London' },
      { label: 'Manchester', value: 'Manchester' },
      { label: 'Birmingham', value: 'Birmingham' }
    ]
  },
  {
    label: 'Australia',
    items: [
      { label: 'Sydney', value: 'Sydney' },
      { label: 'Melbourne', value: 'Melbourne' },
      { label: 'Brisbane', value: 'Brisbane' }
    ]
  }
];

  const groupedItemTemplate = (option) => {
    return (
      <div className="flex align-items-center">
        <span className="font-bold">{option.label}</span>
      </div>
    );
  };

  return (
    <div>
      <h3>Normal Dropdown</h3>
      <Dropdown
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={cities}
        optionLabel="name"
        placeholder="Select a City"
        className="w-full md:w-14rem"
      />

      <h3> Show Checkmark on selected cities</h3>
      <Dropdown
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={cities}
        optionLabel="name"
        placeholder="Select a City"
        className="w-full md:w-14rem"
        checkmark={true}
        highlightOnSelect={false}
      />

      <h3>Editable cities name</h3>
      <Dropdown
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={cities}
        optionLabel="name"
        editable
        placeholder="Select a City"
        className="w-full md:w-14rem"
      />

      <h3>Group</h3>

      <Dropdown
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={groupedCities}
        optionLabel="label"
        optionGroupLabel="label"
        optionGroupChildren="items"
        optionGroupTemplate={groupedItemTemplate}
        className="w-full md:w-14rem"
        placeholder="Select a City"
      />
    </div>
  );
}
