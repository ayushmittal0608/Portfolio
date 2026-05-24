import React, { useState } from "react";

const Data = ({ data }) => {


  let parsedData;

  try {
    parsedData = typeof data === "string" ? JSON.parse(data) : data;
  } catch (e) {
    parsedData = [];
  }



  return (
    <div className="text-left w-full">
      <span className="text-center text-green-600">User Data</span>
      <div className="border border-green-600 w-full my-2" />


        <div className="w-full overflow-x-auto">
          <table className="w-full table-fixed border-collapse border border-green-600">
            <thead>
              <tr className="text-[10px]">
                <th className="border p-1 w-1/5">Name</th>
                <th className="border p-1 w-1/5">Email</th>
                <th className="border p-1 w-1/5">Phone No</th>
                <th className="border p-1 w-2/5">Message</th>
                <th className="border p-1 w-1/5">Time</th>
              </tr>
            </thead>

            <tbody>
              {parsedData?.map((pd, key) => (
                <tr key={key} className="text-[10px]">
                  <td className="border p-1 truncate">{pd?.name}</td>
                  <td className="border p-1 truncate">{pd?.email}</td>
                  <td className="border p-1 truncate">{pd?.phone}</td>
                  <td className="border p-1 truncate">{pd?.message}</td>
                  <td className="border p-1 truncate">{pd?.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
};

export default Data;