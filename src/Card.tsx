import React from "react";
import Button from "./Button";

// const Card = ({children} : {children: React.ReactNode}) => {
//   return (
//     <div className='card'>{children}</div>
//   )
// }

// export default Card
const Card = ({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) => {
  return (
    <div className="card">
      <section>{children}</section>
    </div>
  );
};

export default Card;
