import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link to="/add-food">
        <button>Add Food</button>
      </Link>
    </div>
  );
}

export default Dashboard;
