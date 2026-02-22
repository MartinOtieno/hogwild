import React, { useState } from "react"

export default function HogForm({ onAddHog }) {
  const [formData, setFormData] = useState({ name: "", specialty: "", weight: "", greased: false, highestMedalAchieved: "",})

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value
    })
  }

  function handleSubmit(e) {e.preventDefault() 
    onAddHog({
      ...formData,
      weight: Number(formData.weight)
    })

    setFormData({ name: "", specialty: "", weight: "", greased: false, highestMedalAchieved: "" })
  }

  return (
    <form className="ui form container" onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={formData.name} onChange={handleChange}/>

      <label htmlFor="specialty"> Specialty</label>
      <input id="specialty" name="specialty" value={formData.specialty} onChange={handleChange}/>

      <label htmlFor="weight">Weight</label>
      <input id="weight" name="weight" value={formData.weight} onChange={handleChange}/>

      <label htmlFor="greased">Greased</label>
      <input ype="checkbox" id="greased" name="greased" checked={formData.greased} onChange={handleChange}/>

      <label htmlFor="highestMedalAchieved">Highest Medal Achieved</label>
      <input id="highestMedalAchieved" name="highestMedalAchieved" value={formData.highestMedalAchieved} onChange={handleChange}/>

      <button className="ui green button">Add Hog</button>
    </form>

  )

}