import React from "react";

import ScoreCircle from "./ScoreCircle";
import { Link } from "react-router";


const ResumeCard = ({ resume: { id, companyName, jobTitle, feedback, imagePath } }: { resume: Resume }) => {

  return (
    <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-100">
      <div className="resume-card-header">
        <div className="flex flex-col gap-2">
          <h2 className="text-black font-bold ">
            {companyName}
          </h2>
          <h3 className="text-lg  text-gray-500">
            {jobTitle}
          </h3>
        </div>

        <ScoreCircle score={feedback.overallScore} />
      </div>

      <div className="gradient-border  overflow-hidden">
        <img
          src={imagePath}
          alt="resume"
          className="w-full h-87.5 max-sm:h-50 object-cover object-top"
        />
      </div>
    </Link>
  );
};

export default ResumeCard;
