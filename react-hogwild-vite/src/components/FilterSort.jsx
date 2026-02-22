
export default function FilterSort({showGreasedOnly, setShowGreasedOnly, setSortBy}){

  return (
    <div className="ui container">
      <div className="ui checkbox">
        <input type="checkbox" id="greasedFilter" checked={showGreasedOnly} onChange={() => setShowGreasedOnly(!showGreasedOnly)}/>
        <label htmlFor="greasedFilter">Show Greased Only</label>
      </div>

      <div className="ui form">
        <label htmlFor="sort">Sort By:</label>
        <select id="sort" onChange={(e) => setSortBy(e.target.value)}>
          <option value="">None</option>
          <option value="name">Name</option>
          <option value="weight">Weight</option>
        </select>
      </div>
    </div>
  )
}
