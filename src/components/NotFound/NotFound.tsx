
import "./NotFound.css"

function NotFound() {
  return (
    <>
      {/* <!-- ERROR STATE (show when city not found) --> */}
      <div className="error-card">
        City not found. Please try another city name.
      </div>

      {/* <!-- EMPTY STATE (show before first search) --> */}
      <div className="empty-state">
        <p>Search for a city to see the weather</p>
      </div>
    </>
  );
}

export default NotFound