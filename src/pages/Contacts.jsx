import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Contacts() {

  const [contacts, setContacts] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");

  // Load contacts
  const loadContacts = async () => {

    try {

      const res = await api.get("/contacts");

      setContacts(res.data);

    } catch (error) {

      console.log("Error loading contacts");

    }

  };

  useEffect(() => {

    loadContacts();

  }, []);

  // CREATE
  const createContact = async () => {

    if (!name) {
      alert("Name is required");
      return;
    }

    try {

      await api.post("/contacts", {
        name,
        email,
        phone,
        company
      });

      setName("");
      setEmail("");
      setPhone("");
      setCompany("");

      loadContacts();

    } catch (error) {

      alert("Failed to create contact");

    }

  };

  // DELETE
  const deleteContact = async (id) => {

    try {

      await api.delete(`/contacts/${id}`);

      loadContacts();

    } catch (error) {

      alert("Delete failed");

    }

  };

  // UPDATE
  const updateContact = async (id) => {

    const newName = prompt("Enter new name");

    if (!newName) return;

    try {

      await api.put(`/contacts/${id}`, {
        name: newName
      });

      loadContacts();

    } catch (error) {

      alert("Update failed");

    }

  };

  return (

    <div>

      <Navbar />

      <h2>Contacts</h2>

      <h3>Add Contact</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <button onClick={createContact}>
        Add Contact
      </button>

      <hr />

      <h3>Contact List</h3>

      {contacts.map((c) => (

        <div key={c.id}>

          <p><b>{c.name}</b></p>
          <p>{c.email}</p>
          <p>{c.phone}</p>
          <p>{c.company}</p>

          <button onClick={() => updateContact(c.id)}>
            Edit
          </button>

          <button onClick={() => deleteContact(c.id)}>
            Delete
          </button>

          <hr />

        </div>

      ))}

    </div>

  );

}