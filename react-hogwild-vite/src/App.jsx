import React, { useState } from "react"
import Nav from "./components/Nav"
import HogList from "./components/HogList"
import HogForm from "./components/HogForm"
import FilterSort from "./components/FilterSort"
import porkersData from "./components/Porkers_data"

export default function App() {

  const [hogs, setHogs] = useState(porkersData)
  const [showGreasedOnly, setShowGreasedOnly] = useState(false)
  const [sortBy, setSortBy] = useState("")

  function handleHide(name) {
    const updated = hogs.filter(hog => hog.name !== name)
    setHogs(updated)
  }

  function handleAddHog(newHog) {
    setHogs([...hogs, newHog])
  }

  let displayHogs = showGreasedOnly
    ? hogs.filter(hog => hog.greased)
    : hogs

  if (sortBy === "name") {
    displayHogs = [...displayHogs].sort((a, b) =>
      a.name.localeCompare(b.name)
    )
  }

  if (sortBy === "weight") {
    displayHogs = [...displayHogs].sort((a, b) =>
      a.weight - b.weight
    )
  }

  return (
    <div>

      <Nav />

      <FilterSort
        showGreasedOnly={showGreasedOnly}
        setShowGreasedOnly={setShowGreasedOnly}
        setSortBy={setSortBy}
      />

      <HogForm onAddHog={handleAddHog} />

      <HogList
        hogs={displayHogs}
        onHide={handleHide}
      />

    </div>
  )
}