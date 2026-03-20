import React, { useMemo, useState } from "react";
import "./App.css";

const donorData = [
  { id: 1, name: "venkat", bloodGroup: "A+", city: "Gwenborough", available: false },
  { id: 2, name: "rami reddy", bloodGroup: "A-", city: "Wisokyburgh", available: true },
  { id: 3, name: "poojith", bloodGroup: "B+", city: "McKenziehaven", available: true },
  { id: 4, name: "saiii", bloodGroup: "B-", city: "South Elvis", available: false },
  { id: 5, name: "gagan", bloodGroup: "AB+", city: "Roscoeview", available: true },
  { id: 6, name: "arjun", bloodGroup: "AB-", city: "South Christy", available: true },
  { id: 7, name: "saketh", bloodGroup: "O+", city: "Howemouth", available: false },
  { id: 8, name: "Nicholas Runolfsdottir V", bloodGroup: "O-", city: "Aliyaview", available: true },
  { id: 9, name: "Glenna Reichert", bloodGroup: "A+", city: "Bartholomebury", available: true },
  { id: 10, name: "Clementina DuBuque", bloodGroup: "O+", city: "Lebsackbury", available: false },
];

function App() {
  const [selectedBloodGroup, setSelectedBloodGroup] = useState("All");
  const [searchCity, setSearchCity] = useState("");
  const [sortOption, setSortOption] = useState("default");

  const filteredDonors = useMemo(() => {
    let filtered = [...donorData];

    if (selectedBloodGroup !== "All") {
      filtered = filtered.filter(
        (donor) => donor.bloodGroup === selectedBloodGroup
      );
    }

    if (searchCity.trim() !== "") {
      filtered = filtered.filter((donor) =>
        donor.city.toLowerCase().includes(searchCity.toLowerCase())
      );
    }

    if (sortOption === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "city") {
      filtered.sort((a, b) => a.city.localeCompare(b.city));
    } else if (sortOption === "available") {
      filtered.sort((a, b) => b.available - a.available);
    }

    return filtered;
  }, [selectedBloodGroup, searchCity, sortOption]);

  const totalDonors = donorData.length;
  const availableDonors = donorData.filter((donor) => donor.available).length;

  const handleRequestHelp = (name) => {
    alert(`Help request sent to ${name}`);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Blood Donor Finder</h1>
        <p className="subtitle">
          Find blood donors quickly, filter by blood group, search by city, and
          send help requests easily.
        </p>

        <div className="stats">
          <div className="stat-card">
            <h2>Total Donors</h2>
            <p>{totalDonors}</p>
          </div>

          <div className="stat-card">
            <h2>Available Donors</h2>
            <p>{availableDonors}</p>
          </div>
        </div>

        <div className="controls">
          <div>
            <label htmlFor="bloodGroup">Filter by Blood Group</label>
            <select
              id="bloodGroup"
              value={selectedBloodGroup}
              onChange={(e) => setSelectedBloodGroup(e.target.value)}
            >
              <option value="All">All</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>

          <div>
            <label htmlFor="citySearch">Search by City</label>
            <input
              id="citySearch"
              type="text"
              placeholder="Enter city name"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="sortDonors">Sort Donors</label>
            <select
              id="sortDonors"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="name">Name</option>
              <option value="city">City</option>
              <option value="available">Availability</option>
            </select>
          </div>
        </div>

        <div className="donor-grid">
          {filteredDonors.length > 0 ? (
            filteredDonors.map((donor) => (
              <div className="donor-card" key={donor.id}>
                <h3>{donor.name}</h3>
                <p>
                  <strong>Blood Group:</strong> {donor.bloodGroup}
                </p>
                <p>
                  <strong>City:</strong> {donor.city}
                </p>
                <p>
                  <strong>Availability:</strong>{" "}
                  <span
                    className={donor.available ? "available" : "not-available"}
                  >
                    {donor.available ? "Available" : "Not Available"}
                  </span>
                </p>

                <button
                  onClick={() => handleRequestHelp(donor.name)}
                  disabled={!donor.available}
                >
                  {donor.available ? "Request Help" : "Unavailable"}
                </button>
              </div>
            ))
          ) : (
            <p>No donors found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;