export default function CustomerList({ customers, onEdit, onDelete }) {
  return (
    <ul>
      {customers.map(c => (
        <li key={c.customerId}>
          {c.name} ({c.email})
          <button onClick={() => onEdit(c)}>Edit</button>
          <button onClick={() => onDelete(c.customerId)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
