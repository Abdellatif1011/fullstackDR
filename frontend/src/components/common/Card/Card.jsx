import React from "react";

const Card = ({ title, children }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-6 shadow-md bg-white">
      {title && <h2 className="text-xl font-bold mb-4">{title}</h2>}
      {children}
    </div>
  );
};

export default Card;
