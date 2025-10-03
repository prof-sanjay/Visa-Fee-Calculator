import React, { useState } from "react";

function VisaFeeTracker() {
  const baseCost = 3000;

  const countries = ["Thailand", "Dubai", "USA", "Japan", "Russia"];

  const [passengerId, setPassengerId] = useState("");
  const [name, setName] = useState("");
  const [filingDate, setFilingDate] = useState("");
  const [country, setCountry] = useState("Thailand");
  const [visaCost, setVisaCost] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const countryOrder = countries.indexOf(country) + 1;
    const cost = baseCost + 4 * countryOrder;
    setVisaCost(cost);
  };

  return(
    <div className="box">
      <h2>Visa Fee Tracker</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Passenger ID: </label>
          <input
            type="text"
            value={passengerId}
            onChange={(e) => setPassengerId(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Filing Date: </label>
          <input
            type="date"
            value={filingDate}
            onChange={(e) => setFilingDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Country: </label>
          <select
            value={country}
            onChange={(e)=>setCountry(e.target.value)}
          >
            {countries.map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <button type="submit">Calculate Visa Fee</button>
      </form>
      {visaCost!==null&&(
        <div>
          <h3>Passenger Details</h3>
          <p><b>ID:</b> {passengerId}</p>
          <p><b>Name:</b> {name}</p>
          <p><b>Filing Date:</b> {filingDate}</p>
          <p><b>Country:</b> {country}</p>
          <h3>Total Visa Cost: {visaCost}</h3>
        </div>
      )}
    </div>
  );
}
export default VisaFeeTracker;