import React from "react";
import "../App.css";

function SearchBar({ pincode, setPincode, fetchData }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter 6-digit Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        className="search-input"
      />
      <button onClick={fetchData} className="search-button">
        Search
      </button>
    </div>
  );
}

export default SearchBar;
