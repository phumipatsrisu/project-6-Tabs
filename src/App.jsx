import React, { useEffect, useState } from "react";
import data from "../data";
import { FaAngleDoubleRight } from "react-icons/fa";

const App = () => {
  const [jobs, setJobs] = useState(data);
  const [value, setValue] = useState(0);
  const { company, dates, duties, title } = jobs[value];

  return (
    <main className="flex flex-col items-center">
      {/* header start */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold border-b-4 border-blue-500 inline-block pb-1">
          Experience
        </h2>
      </div>
      {/* header end */}

      {/* job start */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {jobs.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setValue(index)}
            className={`px-4 py-2 rounded-md font-medium
              ${
                index === value
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-blue-100"
              }`}
          >
            {item.company}
          </button>
        ))}
      </div>
      {/* job end */}

      {/* detail start */}
      <article className="bg-white shadow-md rounded-xl p-6 w-full max-w-2xl">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <h4 className="bg-blue-100 text-blue-600 inline-block mt-2 px-2 py-1 rounded">
          {company}
        </h4>
        <p className="text-gray-400 text-sm my-3">{dates}</p>

        <ul className="space-y-3">
          {duties.map((duty, id) => (
            <li key={id} className="flex gap-3">
              <FaAngleDoubleRight className="text-blue-400 mt-1" />
              <p className="text-gray-700">{duty}</p>
            </li>
          ))}
        </ul>
      </article>
      {/* detail end */}
    </main>
  );
};

export default App;
