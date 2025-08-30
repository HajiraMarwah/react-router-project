import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
function Github() {

const data=useLoaderData()
//   const [data, setData] = useState([]);
//   useEffect(() => {
//     fetch("https://api.github.com/users/HajiraMarwah")
//       .then((response) => response.json())
//       .then((data) => {
//         console.log("dataa", data);
//         setData(data);
//       });
//   });
  return (
    <div className="text-center text-white bg-gray-600 text-3xl p-4">
      Github Repos:{data.public_repos}
      <img src={data.avatar_url} alt="git picture" width={300} />
    </div>
  );
}

export default Github;

export const githubInfoLoader=async()=>{
  const response= await fetch("https://api.github.com/users/HajiraMarwah")
     return response.json()
}
