import React from "react";
import "../App.css";

function ResultTable({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <table className="result-table">
      <thead>
        <tr>
          <th>Post Office Name</th>
          <th>Branch Type</th>
          <th>District</th>
          <th>State</th>
        </tr>
      </thead>
      <tbody>
        {data.map((office, index) => (
          <tr key={index}>
            <td>{office.Name}</td>
            <td>{office.BranchType}</td>
            <td>{office.District}</td>
            <td>{office.State}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ResultTable;
