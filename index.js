const express = require("express");
const app = express();
const PORT = 3001;

("ships");
[
  {
    id: 401,
    name: "MSC Meraviglia",
    type: "Cruise Ship",
    gross_tonnage: "171598",
    year_built: "2017",
    operator: "MSC Cruises",
    home_port: " Valletta",
  },
  {
    id: 402,
    name: "Ever Given",
    type: "Container Ship",
    gross_tonnage: "220940",
    year_built: "2018",
    operator: "Evergreen Marine",
    home_port: " Pamana City",
  },
  {
    id: 403,
    name: "Queen Mary 2",
    type: "Ocean Liner",
    gross_tonnage: "148528",
    year_built: "2003",
    operator: "Cunard Line",
    home_port: " Southampton",
  },
  {
    id: 404,
    name: "USS Gerald R. Ford",
    type: "Aircraft Carrier",
    gross_tonnage: "100000",
    year_built: "2017",
    operator: "United States Navy",
    home_port: " Norfolk",
  },
  {
    id: 405,
    name: "Harmony of the Seas",
    type: "Cruise Ship",
    gross_tonnage: "226963",
    year_built: "2016",
    operator: "Royal Caribbean International",
    home_port: " Nassau",
  },
  {
    id: 406,
    name: "Oasis of the Seas",
    type: "Cruise Ship",
    gross_tonnage: "226838",
    year_built: "2009",
    operator: "Royal Caribbean International",
    home_port: " Port Canaveral",
  },
  {
    id: 407,
    name: "HSC Benchijigua",
    type: "High-Speed Ferry",
    gross_tonnage: "15545",
    year_built: "2005",
    operator: "Fred Olsen Express",
    home_port: " San Sebaatian de La Gomera",
  },
  {
    id: 408,
    name: "TI Europe",
    type: "Oil Tanker",
    gross_tonnage: "234006",
    year_built: "2002",
    operator: "Euronav",
    home_port: " Antwerp",
  },
  {
    id: 409,
    name: "Symphony of the Seas",
    type: "Cruise Ship",
    gross_tonnage: "228081",
    year_built: "2018",
    operator: "Royal Caribbean International",
    home_port: "Miami",
  },
];

// 1. GET – Get the name of the API author
app.get("/api/developer", (req, res) => {
  res.json({ developer: "JOLINA EMPON" });
});

// 2. GET – Get the list of all ships
app.get("/api/ships", (req, res) => {
  res.json(ships);
});

// 3. GET – Get ships with gross tonnage less than 150000
app.get("/api/ship/tonnage/below/:tonnage", (req, res) => {
  const limit = parseInt(req.params.tonnage);
  const result = ships.filter((ship) => ship.gross_tonnage < limit);
  res.json(result);
});

// 4. GET – Get a specific ship by ID
app.get("/api/ships/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const ship = ships.find((s) => s.id === id);
  if (ship) {
    res.json(ship);
  } else {
    res.status(404).json({ error: "Ship not found" });
  }
});

// 5. POST – Add a new ship
app.post("/api/ships/add", (req, res) => {
  const newShip = req.body;
  ships.push(newShip);
  res.status(201).json(newShip);
});

// 6. PUT – Update a ship by ID
app.put("/api/ships/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = ships.findIndex((s) => s.id === id);

  if (index !== -1) {
    ships[index] = { ...ships[index], ...req.body };
    res.json(ships[index]);
  } else {
    res.status(404).json({ error: "Ship not found" });
  }
});

// 7. DELETE – Delete a ship by ID
app.delete("/api/ships/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = ships.findIndex((s) => s.id === id);

  if (index !== -1) {
    const deleted = ships.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ error: "Ship not found" });
  }
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:${PORT}");
});
