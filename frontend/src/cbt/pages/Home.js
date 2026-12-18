import { Link, useNavigate } from "react-router-dom";
import "./style.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="hero-wrapper">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Edu Pro Solution</h1>

        <p className="hero-text">
          Edu Pro Solution provides the best way to prepare for your exam with
          materials you need readily available
        </p>

        <Link to="/cbt/practice" className="hero-button">
          Next
        </Link>

        <button
          type="button"
          className="skip-text skip-btn"
          onClick={() => navigate("/cbt/login")}
        >
          Skip this step
        </button>
      </div>
    </main>
  );
};

export default Home;