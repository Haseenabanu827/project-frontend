
import { Link } from "react-router-dom";

function AddFood() {
  return (
    <div>
      <h1>Add Food Page</h1>
      <Link to="/">
        <button>Back to Dashboard</button>
      </Link>
    </div>
  );
}

export default AddFood;
