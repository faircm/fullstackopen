import { useState } from "react";
import Phonebook from "./components/Phonebook";
import Filter from "./components/Filter";

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "111-222-3333" },
  ]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filter, setFilter] = useState("");

  const addItem = (event) => {
    event.preventDefault();
    const newPerson = {
      name: newName,
      number: newNumber,
    };
    if (
      persons.find(
        (person) => person.name.toLowerCase() == newName.toLowerCase(),
      )
    ) {
      alert(`Entry with name ${newName} already exists in phonebook`);
    } else if (persons.find((person) => person.number == newNumber)) {
      alert(`Entry with number ${newNumber} already exists in phonebook`);
    } else {
      setPersons(persons.concat(newPerson));
    }
    setNewName("");
    setNewNumber("");
  };

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value);
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addItem}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNumberChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <br />
      <p>Filter</p>
      <Filter filter={filter} onChange={handleFilterChange} />
      <br />
      <h2>Entries</h2>
      <ul>
        <Phonebook persons={persons} filter={filter} />
      </ul>
    </div>
  );
};

export default App;
