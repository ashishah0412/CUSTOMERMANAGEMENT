import { useState } from "react";

export default function CustomerForm({ onSave, editing }) {
  const [form, setForm] = useState(editing || {});

  return (
    <form onSubmit={e => {
      e.preventDefault();
      onSave(form);
      setForm({});
    }}>
      <input placeholder="Name"
        value={form.name || ""}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email"
        value={form.email || ""}
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input placeholder="Phone"
        value={form.phone || ""}
        onChange={e => setForm({ ...form, phone: e.target.value })} />

      <button type="submit">
        {editing ? "Update" : "Create"}
      </button>
    </form>
  );
}
