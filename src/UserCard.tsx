import React from 'react'
// type UserCardProps = {
//   name: string,
//   role: string,
//   verified: boolean
// }
const UserCard = ({ name, role, verified }: {name: string, role: string, verified: boolean}) => {
  const greetUser = () => {
    alert(`Hello, ${name}!`);
  }
  return (
    <div style={{
      display:'flex',
      gap: '8px',
      alignItems: 'baseline',
    }}>
    <h2>{name}</h2>
    <h2>{role}</h2>
    <h3>{verified ? "Verified" : "Not Verified"}</h3>
    <button onClick={greetUser}>Click me</button>

    </div>
  )
}
export default UserCard
 