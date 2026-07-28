import "./WhyChoose.css";
import { MdMenuBook } from "react-icons/md";
import {FaBullseye, FaClipboardCheck } from "react-icons/fa6";
import { FaMapSigns } from "react-icons/fa";


function WhyChoose(){
    return(
        <div className="whychoose">
            <div className="container">
                <h2>Why Choose Interview Prep ?</h2>
                <div className="whychoose-section">
                    <div className="whychoose-card">
                        <div className="icon"><MdMenuBook /></div>
                        <div className="text">
                            <h3>Curated Content</h3>
                            <p>Top quality questions and notes curated by experts</p>
                        </div>                      
                    </div>
                    <div className="whychoose-card">
                        <div className="icon"><FaBullseye /></div>
                        <div className="text">
                            <h3>Topic-wise Practics</h3>
                            <p>Top quality questions and notes curated by experts</p>
                        </div>                      
                    </div>
                    <div className="whychoose-card">
                        <div className="icon"><FaClipboardCheck  /></div>
                        <div className="text">
                            <h3>Quizzes & Mock Test</h3>
                            <p>Top quality questions and notes curated by experts</p>
                        </div>                      
                    </div>
                    <div className="whychoose-card">
                        <div className="icon"><FaMapSigns  /></div>
                        <div className="text">
                            <h3>Roadmaps</h3>
                            <p>Top quality questions and notes curated by experts</p>
                        </div>                      
                    </div>
                </div>
            </div>
        </div>
    )
}
export default WhyChoose;