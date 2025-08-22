import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { Calendar } from "primereact/calendar";

export default function Calender() {
  const [datetime12h, setDateTime12h] = useState(null);
  const [datetime24h, setDateTime24h] = useState(null);
  const [time, setTime] = useState(null);
  const [date, setDate] = useState(null);
  const [dates, setDates] = useState(null);

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
      }}
    >

      
      {/* ✅ Calendar with 12-hour format */}
      <Calendar
        value={datetime12h}
        onChange={(e) => setDateTime12h(e.value)}
        showTime
        hourFormat="12"
        placeholder="Pick date & time (12h)"
      />
      {/* ✅ Calendar with 24-hour format */}
      <Calendar
        value={datetime24h}
        onChange={(e) => setDateTime24h(e.value)}
        showTime
        hourFormat="24"
        placeholder="Pick date & time (24h)"
      />
      {/* ✅ Time picker only */}
      <Calendar
        value={time}
        onChange={(e) => setTime(e.value)}
        timeOnly
        placeholder="Pick time"
      />
      {/* Month Picker */}
      <Calendar
        value={date}
        onChange={(e) => setDate(e.value)}
        view="month"
        dateFormat="mm/yy"
        placeholder="month picker"
      />
      {/* Button Bar  */}
      <Calendar
        value={date}
        onChange={(e) => setDate(e.value)}
        showButtonBar
        placeholder="button bar"
      />
      {/* range */}
      <Calendar
        value={dates}
        onChange={(e) => setDates(e.value)}
        selectionMode="range"
        readOnlyInput
        hideOnRangeSelection
        placeholder="range"
      />
      {/* Year Picker */}
      <Calendar
        value={date}
        onChange={(e) => setDate(e.value)}
        view="year"
        dateFormat="yy"
        placeholder="year picker"
      />

      {/* Multiple Months */}

      <Calendar
        value={date}
        onChange={(e) => setDate(e.value)}
        numberOfMonths={3}
        placeholder="multiple year"
      />
    </div>
  );
}
