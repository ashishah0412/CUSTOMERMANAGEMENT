import { useEffect, useState } from "react";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from "../api/customerApi";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => setCustomers(await getCustomers());
  useEffect(() => { load(); }, []);

  const save = async (data) => {
    editing
      ? await updateCustomer(editing.customerId, data)
      : await createCustomer(data);
    setEditing(null);
    load();
  };

  return (
    <>
      <CustomerForm onSave={save} editing={editing} />
      <CustomerList
        customers={customers}
        onEdit={setEditing}
        onDelete={async id => {
          await deleteCustomer(id);
          load();
        }}
      />
    </>
  );
}
