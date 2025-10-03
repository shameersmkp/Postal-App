import React, { useState } from "react";

import "./App.css"; // import custom CSS
import SearchBar from "./Components/SearchBar";
import ResultTable from "./Components/ResultTable";

function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!/^\d{6}$/.test(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      setData([]);
      return;
    }

    setLoading(true);
    setError("");
    setData([]);

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const result = await response.json();

      if (result[0].Status === "Error" || result[0].PostOffice === null) {
        setError("No results found for this pincode.");
      } else {
        setData(result[0].PostOffice);
      }
    } catch (err) {
      setError("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Postal Details Search</h1>

      
      <SearchBar
        pincode={pincode}
        setPincode={setPincode}
        fetchData={fetchData}
      />

      
      {loading && <p className="loading">Loading…</p>}

    
      {error && <p className="error">{error}</p>}

      
      <ResultTable data={data} />
    </div>
  );
}

export default App;


