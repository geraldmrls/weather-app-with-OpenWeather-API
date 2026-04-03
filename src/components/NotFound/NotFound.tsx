import "./NotFound.css";

import type { Weather } from "../../App";

type NotFoundProps = {
  error: boolean
  data: Weather | null
};

function NotFound({data, error }: NotFoundProps) {
  if (error) {
    return (
      <div className="error-card">
        City not found. Please try another city name.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="empty-state">
        <p>Search for a city to see the weather</p>
      </div>
    );
  }

  return null
}

export default NotFound;
