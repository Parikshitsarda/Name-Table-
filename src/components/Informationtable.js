import React from 'react'

export default function Informationtable(props) {
  return (
    <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">{props.First}</th>
      <th scope="col">{props.Last}</th>
      <th scope="col">{props.Handle}</th>
    </tr>
  </thead>
  <tbody>
   {props.users.map((user, index) => (
  <tr key={index}>
    <th scope="row">{index + 1}</th>
    <td>{user.email}</td>
    <td>••••••••</td>
    <td>{user.about}</td>
  </tr>
))}
  </tbody>
</table>
  )
}

