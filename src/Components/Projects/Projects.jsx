import React from "react";
import ProjectCard from "./ProjectCard";
import img1 from "../../assets/img.png";
import img2 from "../../assets/iot_1.jpg";

function Projects() {
  return (
    <div id="projects" className=" text-center p-10 md:p-24 text-white">
      <h1 className=" text-2xl md:text-4xl text-white font-bold ">  Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          title="Tax Administration System"
          main=" A comprehensive web-based application that calculates taxes under both old and new regimes, manages user registration, and provides detailed tax reports for individuals and small businesses. The system streamlines tax computation, saving time and reducing errors"
          image={img1} 
        ></ProjectCard>
        <ProjectCard
          title="Fire Alarm System (Arduino)"
          main=" Potential fire hazards with instant alerts A real-time fire detection system built using Arduino and various sensors. The system detects smoke or high temperatures and immediately triggers an alarm to alert users, helping prevent potential fire hazards. It demonstrates practical embedded system skills and basic IoT integration."
          image={img2} 
        ></ProjectCard>
      </div>
    </div>
  );
}

export default Projects;
