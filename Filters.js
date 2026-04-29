import React from "react";

export default function Filters({ filters, setFilters, data }) {
  const roles = ["All", ...new Set(data.map((d) => d.role))];
  const seniorities = ["All", ...new Set(data.map((d) => d.seniority))];

  return (
    <div className="filters">
      <select onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
        {roles.map((role) => <option key={role}>{role}</option>)}
      </select>

      <select onChange={(e) => setFilters({ ...filters, seniority: e.target.value })}>
        {seniorities.map((s) => <option key={s}>{s}</option>)}
      </select>

      <input placeholder="Search location..."
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      />
    </div>
  );
}
