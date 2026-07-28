import "./Topics.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import { IoLogoJavascript } from "react-icons/io5";
import { SiMongodb, SiMysql } from "react-icons/si";
import { BsDatabase } from "react-icons/bs";
import { MdComputer } from "react-icons/md";
import { PiNetworkBold } from "react-icons/pi";
import { TbBrandCpp } from "react-icons/tb";

function Topics() {
  return (
    <div className="topics">

      <div className="container">

        <div className="topic-heading">

          <h1>Interview Topics</h1>

          <p>
            Choose a topic and start practicing interview questions.
          </p>

        </div>

        <div className="topic-grid">

          <div className="topic-card">
            <FaHtml5 className="icon html"/>
            <h3>HTML</h3>
            <p>150 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <FaCss3Alt className="icon css"/>
            <h3>CSS</h3>
            <p>120 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <IoLogoJavascript className="icon js"/>
            <h3>JavaScript</h3>
            <p>250 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <FaReact className="icon react"/>
            <h3>React</h3>
            <p>180 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <FaNodeJs className="icon node"/>
            <h3>Node.js</h3>
            <p>120 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <SiMongodb className="icon mongo"/>
            <h3>MongoDB</h3>
            <p>100 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <SiMysql className="icon sql"/>
            <h3>SQL</h3>
            <p>150 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <BsDatabase className="icon dbms"/>
            <h3>DBMS</h3>
            <p>140 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <MdComputer className="icon os"/>
            <h3>Operating System</h3>
            <p>120 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <PiNetworkBold className="icon cn"/>
            <h3>Computer Networks</h3>
            <p>100 Questions</p>
            <button>Explore →</button>
          </div>

          <div className="topic-card">
            <TbBrandCpp className="icon cpp"/>
            <h3>C / C++</h3>
            <p>150 Questions</p>
            <button>Explore →</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Topics;