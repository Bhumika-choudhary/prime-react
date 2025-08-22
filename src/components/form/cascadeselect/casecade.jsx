import { useState } from "react";
import { CascadeSelect } from "primereact/cascadeselect";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { FloatLabel } from "primereact/floatlabel";

export default function Casecade() {
  const [selectedCity, setSelectedCity] = useState(null);

  // ✅ Sample data
  const countries = [
    {
      name: "Australia",
      states: [
        {
          name: "New South Wales",
          cities: [
            { cname: "Sydney" },
            { cname: "Newcastle" },
            { cname: "Wollongong" },
          ],
        },
        {
          name: "Victoria",
          cities: [
            { cname: "Melbourne" },
            { cname: "Geelong" },
            { cname: "Ballarat" },
          ],
        },
      ],
    },
    {
      name: "Canada",
      states: [
        {
          name: "Ontario",
          cities: [
            { cname: "Toronto" },
            { cname: "Ottawa" },
            { cname: "Hamilton" },
          ],
        },
        {
          name: "Quebec",
          cities: [
            { cname: "Montreal" },
            { cname: "Quebec City" },
            { cname: "Laval" },
          ],
        },
      ],
    },
  ];

  // ✅ Custom template for options
  const countryOptionTemplate = (option) => {
    if (option.cname) {
      // For cities
      return (
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>{option.cname}</span>
        </div>
      );
    }
    // For states / countries
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <span>{option.name}</span>
      </div>
    );
  };

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        maxWidth: "300px",
      }}
    >
      {/* ✅ Normal CascadeSelect */}
      <CascadeSelect
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={countries}
        optionLabel="cname"
        optionGroupLabel="name"
        optionGroupChildren={["states", "cities"]}
        placeholder="Select a City"
      />

      <p>
        Selected City: <b>{selectedCity ? selectedCity.cname : "None"}</b>
      </p>

      {/* ✅ Loading state */}
      <CascadeSelect loading placeholder="Loading..." />

      {/* ✅ With custom template */}
      <CascadeSelect
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={countries}
        optionLabel="cname"
        optionGroupLabel="name"
        optionGroupChildren={["states", "cities"]}
        placeholder="Select a City"
        itemTemplate={countryOptionTemplate}
      />

      {/* ✅ With Clear button */}
      <CascadeSelect
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={countries}
        optionLabel="cname"
        optionGroupLabel="name"
        optionGroupChildren={["states", "cities"]}
        placeholder="Select a City"
        showClear
      />

      {/* Float Label */}

      <FloatLabel>
        <CascadeSelect
          inputId="cs-city"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.value)}
          options={countries}
          optionLabel="cname"
          optionGroupLabel="name"
          optionGroupChildren={["states", "cities"]}
          className="w-full md:w-14rem"
          breakpoint="767px"
          style={{ minWidth: "14rem" }}
        />
        <label htmlFor="cs-city">City</label>
      </FloatLabel>
    </div>
  );
}
