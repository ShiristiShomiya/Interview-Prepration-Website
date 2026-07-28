import "./CategoryCard.css";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiMongodb, SiMysql } from "react-icons/si";
import { BsDatabase } from "react-icons/bs";

function CategoryCard() {
  return (  
    <div className="category-section">

      <div className="category-card">
        <FaHtml5 className="cardicon html" />
        <h3>HTML</h3>
        <p>250 Questions</p>
      </div>

      <div className="category-card">
        <FaCss3Alt className="cardicon css" />
        <h3>CSS</h3>
        <p>200 Questions</p>
      </div>

      <div className="category-card">
        <IoLogoJavascript className="cardicon js" />
        <h3>JavaScript</h3>
        <p>500 Questions</p>
      </div>

      <div className="category-card">
        <FaReact className="cardicon react" />
        <h3>React</h3>
        <p>300 Questions</p>
      </div>

      <div className="category-card">
        <FaNodeJs className="cardicon node" />
        <h3>Node.js</h3>
        <p>220 Questions</p>
      </div>

      <div className="category-card">
        <SiMongodb className="cardicon mongo" />
        <h3>MongoDB</h3>
        <p>150 Questions</p>
      </div>

      <div className="category-card">
        <SiMysql className="cardicon sql" />
        <h3>SQL</h3>
        <p>280 Questions</p>
      </div>

      <div className="category-card">
        <BsDatabase className="cardicon dbms" />
        <h3>DBMS</h3>
        <p>180 Questions</p>
      </div>

    </div>
  );
}

export default CategoryCard;