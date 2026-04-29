import React, { useState } from "react";
import Map from "./Map";
import Filters from "./Filters";
import data from "./data/talentData.json";

export default function App() {
  const [filters, setFilters] = useState({
    role: "All",
    seniority: "All",
    location: ""
  });

  const filteredData = data.filter((item) => {
    return (
      (filters.role === "All" || item.role === filters.role) &&
      (filters.seniority === "All" || item.seniority === filters.seniority) &&
      (filters.location === "" ||
        item.city.toLowerCase().includes(filters.location.toLowerCase()))
    );
  });

  return (
    <div>
      <Filters filters={filters} setFilters={setFilters} data={data} />
      <Map data={filteredData} />
    </div>
  );
}
