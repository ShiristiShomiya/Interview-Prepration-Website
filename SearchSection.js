import "./SearchSection.css";
import { FaSearch } from "react-icons/fa";

function SearchSection() {
  return (
    <section className="search-section">
      <div className="container">

        <div className="search-container">

          <div className="search-input">

            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search HTML, React, DBMS, JavaScript..."
            />

          </div>

          <button>Search</button>

        </div>

        <div className="popular-search">

          <span>Popular:</span>

          <button>HTML</button>
          <button>CSS</button>
          <button>JavaScript</button>
          <button>React</button>
          <button>DBMS</button>
          <button>SQL</button>

        </div>

      </div>
    </section>
  );
}

export default SearchSection;