import React from "react";

const Welcome = ({ name }: { name: string }) => {
  return (
    <div>
      <h2>Welcome, {name}!</h2>
    </div>
  );
};

export default Welcome;
