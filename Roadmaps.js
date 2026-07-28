import "./Roadmaps.css";
import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaCode,
} from "react-icons/fa";

function Roadmaps() {
  return (
    <div className="roadmaps">

      <div className="container">

        <div className="roadmap-heading">
          <h1>Learning Roadmaps</h1>
          <p>Choose a roadmap and start your learning journey.</p>
        </div>

        <div className="roadmap-grid">

          <div className="roadmap-card">
            <FaLaptopCode className="icon" />
            <h3>Frontend</h3>
            <p>HTML, CSS, JavaScript, React</p>
            <button>View Roadmap</button>
          </div>

          <div className="roadmap-card">
            <FaServer className="icon" />
            <h3>Backend</h3>
            <p>Node.js, Express, APIs</p>
            <button>View Roadmap</button>
          </div>

          <div className="roadmap-card">
            <FaDatabase className="icon" />
            <h3>Database</h3>
            <p>SQL, MongoDB</p>
            <button>View Roadmap</button>
          </div>

          <div className="roadmap-card">
            <FaMobileAlt className="icon" />
            <h3>Android</h3>
            <p>Java, Kotlin, Firebase</p>
            <button>View Roadmap</button>
          </div>

          <div className="roadmap-card">
            <FaCloud className="icon" />
            <h3>Cloud</h3>
            <p>AWS, Azure, Docker</p>
            <button>View Roadmap</button>
          </div>

          <div className="roadmap-card">
            <FaCode className="icon" />
            <h3>DSA</h3>
            <p>Arrays, Trees, Graphs</p>
            <button>View Roadmap</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Roadmaps;