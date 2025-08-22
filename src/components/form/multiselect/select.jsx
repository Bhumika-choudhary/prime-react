import { useState } from "react";
import { MultiSelect } from "primereact/multiselect";

export default function BasicDemo() {
  const [selectedCities, setSelectedCities] = useState(null);
  const cities = [
    { name: "Amsterdam", code: "AMS" },
    { name: "Athens", code: "ATH" },

    { name: "Berlin", code: "BER" },
    { name: "Brussels", code: "BRU" },

    { name: "Cairo", code: "CAI" },
    { name: "Chicago", code: "CHI" },
    { name: "Copenhagen", code: "CPH" },

    { name: "Dubai", code: "DXB" },
    { name: "Delhi", code: "DEL" },
    { name: "Dublin", code: "DUB" },

    { name: "Edinburgh", code: "EDI" },
    { name: "Edmonton", code: "YEG" },

    { name: "Florence", code: "FLR" },
    { name: "Frankfurt", code: "FRA" },

    { name: "Geneva", code: "GVA" },
    { name: "Glasgow", code: "GLA" },

    { name: "Hamburg", code: "HAM" },
    { name: "Helsinki", code: "HEL" },
    { name: "Hong Kong", code: "HKG" },

    { name: "Istanbul", code: "IST" },
    { name: "Izmir", code: "IZM" },

    { name: "Jakarta", code: "JKT" },
    { name: "Jerusalem", code: "JRS" },

    { name: "Kolkata", code: "CCU" },
    { name: "Kyoto", code: "KYO" },
    { name: "Kuala Lumpur", code: "KUL" },

    { name: "London", code: "LDN" },
    { name: "Lisbon", code: "LIS" },
    { name: "Los Angeles", code: "LAX" },

    { name: "Madrid", code: "MAD" },
    { name: "Milan", code: "MIL" },
    { name: "Montreal", code: "YUL" },

    { name: "New York", code: "NYC" },
    { name: "Naples", code: "NAP" },

    { name: "Oslo", code: "OSL" },
    { name: "Ottawa", code: "YOW" },

    { name: "Paris", code: "PAR" },
    { name: "Prague", code: "PRG" },
    { name: "Perth", code: "PER" },

    { name: "Quebec City", code: "YQB" },
    { name: "Quito", code: "UIO" },

    { name: "Rome", code: "ROM" },
    { name: "Riyadh", code: "RUH" },
    { name: "Rotterdam", code: "RTM" },

    { name: "Seoul", code: "SEL" },
    { name: "Sydney", code: "SYD" },
    { name: "Singapore", code: "SIN" },

    { name: "Tokyo", code: "TYO" },
    { name: "Toronto", code: "YYZ" },
    { name: "Tallinn", code: "TLL" },

    { name: "Utrecht", code: "UTR" },
    { name: "Udaipur", code: "UDR" },

    { name: "Venice", code: "VCE" },
    { name: "Vienna", code: "VIE" },
    { name: "Valencia", code: "VLC" },

    { name: "Warsaw", code: "WAW" },
    { name: "Washington DC", code: "WDC" },
    { name: "Wellington", code: "WLG" },

    { name: "Xiamen", code: "XMN" },
    { name: "Xian", code: "SIA" },

    { name: "Yokohama", code: "YOK" },
    { name: "Yerevan", code: "EVN" },

    { name: "Zurich", code: "ZRH" },
    { name: "Zagreb", code: "ZAG" },
  ];

  // for chips
  const [selectedCities1, setSelectedCities1] = useState(null);

  // Multiple selection

  const [selectedCities2, setSelectedCities2] = useState(null);
  const groupedCities = [
    {
      label: "Argentina",
      code: "AR",
      items: [
        { label: "Buenos Aires", value: "Buenos Aires" },
        { label: "Cordoba", value: "Cordoba" },
      ],
    },
    {
      label: "Brazil",
      code: "BR",
      items: [
        { label: "Brasilia", value: "Brasilia" },
        { label: "Rio de Janeiro", value: "Rio de Janeiro" },
        { label: "Sao Paulo", value: "Sao Paulo" },
      ],
    },
    {
      label: "Canada",
      code: "CA",
      items: [
        { label: "Calgary", value: "Calgary" },
        { label: "Montreal", value: "Montreal" },
        { label: "Toronto", value: "Toronto" },
      ],
    },
    {
      label: "Denmark",
      code: "DK",
      items: [
        { label: "Copenhagen", value: "Copenhagen" },
        { label: "Aarhus", value: "Aarhus" },
      ],
    },
    {
      label: "Egypt",
      code: "EG",
      items: [
        { label: "Cairo", value: "Cairo" },
        { label: "Alexandria", value: "Alexandria" },
      ],
    },
    {
      label: "France",
      code: "FR",
      items: [
        { label: "Paris", value: "Paris" },
        { label: "Lyon", value: "Lyon" },
        { label: "Marseille", value: "Marseille" },
      ],
    },
    {
      label: "Germany",
      code: "DE",
      items: [
        { label: "Berlin", value: "Berlin" },
        { label: "Frankfurt", value: "Frankfurt" },
        { label: "Munich", value: "Munich" },
      ],
    },
    {
      label: "Hungary",
      code: "HU",
      items: [
        { label: "Budapest", value: "Budapest" },
        { label: "Debrecen", value: "Debrecen" },
      ],
    },
    {
      label: "India",
      code: "IN",
      items: [
        { label: "Delhi", value: "Delhi" },
        { label: "Mumbai", value: "Mumbai" },
        { label: "Kolkata", value: "Kolkata" },
      ],
    },
    {
      label: "Japan",
      code: "JP",
      items: [
        { label: "Tokyo", value: "Tokyo" },
        { label: "Osaka", value: "Osaka" },
        { label: "Kyoto", value: "Kyoto" },
      ],
    },
    {
      label: "Kenya",
      code: "KE",
      items: [
        { label: "Nairobi", value: "Nairobi" },
        { label: "Mombasa", value: "Mombasa" },
      ],
    },
    {
      label: "Luxembourg",
      code: "LU",
      items: [{ label: "Luxembourg City", value: "Luxembourg City" }],
    },
    {
      label: "Mexico",
      code: "MX",
      items: [
        { label: "Mexico City", value: "Mexico City" },
        { label: "Guadalajara", value: "Guadalajara" },
        { label: "Monterrey", value: "Monterrey" },
      ],
    },
    {
      label: "Netherlands",
      code: "NL",
      items: [
        { label: "Amsterdam", value: "Amsterdam" },
        { label: "Rotterdam", value: "Rotterdam" },
      ],
    },
    {
      label: "Oman",
      code: "OM",
      items: [{ label: "Muscat", value: "Muscat" }],
    },
    {
      label: "Poland",
      code: "PL",
      items: [
        { label: "Warsaw", value: "Warsaw" },
        { label: "Krakow", value: "Krakow" },
      ],
    },
    {
      label: "Qatar",
      code: "QA",
      items: [{ label: "Doha", value: "Doha" }],
    },
    {
      label: "Russia",
      code: "RU",
      items: [
        { label: "Moscow", value: "Moscow" },
        { label: "Saint Petersburg", value: "Saint Petersburg" },
      ],
    },
    {
      label: "Spain",
      code: "ES",
      items: [
        { label: "Madrid", value: "Madrid" },
        { label: "Barcelona", value: "Barcelona" },
        { label: "Valencia", value: "Valencia" },
      ],
    },
    {
      label: "Turkey",
      code: "TR",
      items: [
        { label: "Istanbul", value: "Istanbul" },
        { label: "Ankara", value: "Ankara" },
      ],
    },
    {
      label: "United Kingdom",
      code: "UK",
      items: [
        { label: "London", value: "London" },
        { label: "Manchester", value: "Manchester" },
        { label: "Birmingham", value: "Birmingham" },
      ],
    },
    {
      label: "USA",
      code: "US",
      items: [
        { label: "New York", value: "New York" },
        { label: "Los Angeles", value: "Los Angeles" },
        { label: "Chicago", value: "Chicago" },
        { label: "San Francisco", value: "San Francisco" },
      ],
    },
    {
      label: "Vietnam",
      code: "VN",
      items: [
        { label: "Hanoi", value: "Hanoi" },
        { label: "Ho Chi Minh City", value: "Ho Chi Minh City" },
      ],
    },
    {
      label: "Wales",
      code: "WL",
      items: [
        { label: "Cardiff", value: "Cardiff" },
        { label: "Swansea", value: "Swansea" },
      ],
    },
    {
      label: "Xiamen Region (China)",
      code: "CN",
      items: [
        { label: "Xiamen", value: "Xiamen" },
        { label: "Xian", value: "Xian" },
      ],
    },
    {
      label: "Yemen",
      code: "YE",
      items: [
        { label: "Sana'a", value: "Sana'a" },
        { label: "Aden", value: "Aden" },
      ],
    },
    {
      label: "Zimbabwe",
      code: "ZW",
      items: [
        { label: "Harare", value: "Harare" },
        { label: "Bulawayo", value: "Bulawayo" },
      ],
    },
  ];

  const groupedItemTemplate = (option) => {
    return (
      <div className="flex align-items-center">
        <img
          alt={option.label}
          src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
          className={`mr-2 flag flag-${option.code.toLowerCase()}`}
          style={{ width: "18px" }}
        />
        <div>{option.label}</div>
      </div>
    );
  };

  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <MultiSelect
        value={selectedCities}
        onChange={(e) => setSelectedCities(e.value)}
        options={cities}
        optionLabel="name"
        placeholder="Select Cities"
        maxSelectedLabels={3}
        className="w-full md:w-20rem"
      />

      {/* Chips  */}
      <h3>Chips</h3>

      <MultiSelect
        value={selectedCities1}
        onChange={(e) => setSelectedCities1(e.value)}
        options={cities}
        optionLabel="name"
        display="chip"
        placeholder="Select Cities"
        maxSelectedLabels={3}
        className="w-full md:w-20rem"
      />

      {/* multiple section */}

      <h3>Multiple selection</h3>

      <MultiSelect
        value={selectedCities2}
        options={groupedCities}
        onChange={(e) => setSelectedCities2(e.value)}
        optionLabel="label"
        optionGroupLabel="label"
        optionGroupChildren="items"
        optionGroupTemplate={groupedItemTemplate}
        placeholder="Select Cities"
        display="chip"
        className="w-full md:w-20rem"
      />
    </div>
  );
}
