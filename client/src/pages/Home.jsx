import React from "react";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Home(){
  const [jobs,setJobs] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/jobs")
      .then(res=>setJobs(res.data));
  },[]);

  return (
    <div>
      <h1>Jobs</h1>
      {jobs.map(j=>(
        <div key={j._id}>
          <h3>{j.title}</h3>
          <p>{j.company}</p>
        </div>
      ))}
    </div>
  );
}
