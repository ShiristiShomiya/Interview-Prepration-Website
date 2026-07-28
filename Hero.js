import "./Hero.css";
import { FaRegStar } from "react-icons/fa";
import { BsPersonCheck } from "react-icons/bs";
import { LuTrophy } from "react-icons/lu";

function Hero(){
    return(
        <div className="hero">
            <div className="container">  
                <div className="hero-content">
                    <div className="hero-left">
                    <h4>🚀 Interview Preparation Platform</h4>
                    <h1>Ace Your Next</h1>
                    <h1><span>Technical</span> Interview</h1>
                    <p>Master technical interviews with topic-wise questions, coding challenges, quizzes, roadmaps, and interview notes—all in one place.</p>
                    <button className="btn-1">Start Practicing</button>
                    <button className="btn-2">Explore Topics</button>

                    <div className="hero-stats">
                    <div className="stats">
                        <div className="stats-icon"><FaRegStar /></div>
                        <div className="stats-text">
                            <h3>1000+</h3>
                            <p>Questions</p>
                        </div>                  
                    </div>

                    <div className="stats">
                        <div className="stats-icon"><BsPersonCheck /></div>
                        <div className="stats-text">
                            <h3>20+</h3>
                            <p>Topics Covered</p>
                        </div>                   
                    </div>

                    <div className="stats">
                        <div className="stats-icon"><LuTrophy /></div>
                        <div className="stats-text">
                            <h3>95%</h3>
                            <p>Sucess Rate</p>
                        </div>                      
                    </div>
                </div>
                </div>

                <div className="hero-right">
                    <img src="/img/Hand coding-amico (1).png"/>
                </div>
                </div>

                





            </div>
        
        </div>

    )
}
export default Hero;