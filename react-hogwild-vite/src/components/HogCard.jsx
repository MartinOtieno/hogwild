import React, { useState } from "react"

export default function HogCard({ hog, onHide }) {

  const [showDetails, setShowDetails] = useState(false)

  function toggleDetails() {
    setShowDetails(!showDetails)
  }

  function handleHideClick(e) {
    e.stopPropagation()
    onHide(hog.name)
  }

  return (
    <div aria-label="hog card" className="ui card" onClick={toggleDetails}>
      <div className="content">
        <h3>{hog.name}</h3>
        {showDetails && (
          <div>
            <p>Specialty: {hog.specialty}</p>
            <p>Weight: {hog.weight}</p>
            <p>Greased: {hog.greased ? "Yes" : "No"}</p>
            <p>Highest Medal: {hog.highestMedalAchieved}</p>
          </div>
        )}
      </div>
      <div className="extra content">
        <button className="ui red button" onClick={handleHideClick}>Hide Me</button>
      </div>
    </div>
  )
}