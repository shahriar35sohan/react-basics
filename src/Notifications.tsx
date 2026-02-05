// import React from "react";

// const Notifications = ({ count }) => {
//   const [count, setCount] = React.useState(count);

//   return (
//     <div>
//       <button onClick={() => setCount(count + 1)}>+</button>
//       <span>{count} notifications</span>
//     </div>
//   );
// };

// export default Notifications;
import React from 'react'

const Notifications = ({ count } :{ count: number }) => {
  return (
    <div>{count > 0 && (<span>you have {count} new message!</span>)}</div>
  )
}

export default Notifications