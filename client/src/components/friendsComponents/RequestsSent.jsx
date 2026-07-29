import React from "react";

const RequestsSent = ({ userdata }) => {
  return (
    <div>
      <div className="flex items-center bg-white w-full max-w-2xl border border-slate-200 h-24 rounded-2xl mt-4 px-4 shadow-sm hover:shadow-md transition-shadow duration-300">
        {/* Profile Image Container */}
        <div className="w-13 h-11 rounded-full mr-3 text-sm font-bold text-center pt-2.5 bg-gray-300">
          {userdata?.Name.split(" ")
            .map((word) => word[0])
            .join("")}
        </div>

        {/* Content Container */}
        <div className="flex flex-row w-full justify-between items-center ml-4">
          <div>
            <h3 className="font-semibold text-slate-800 text-lg">
              {userdata?.Name}
            </h3>
            <p className="text-xs text-slate-500">
              You sent the friend Request
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestsSent;
