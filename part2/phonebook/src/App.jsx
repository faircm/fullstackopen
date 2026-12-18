import { useState, useEffect } from "react";
import Phonebook from "./components/Phonebook";
import Filter from "./components/Filter";
import personService from "./services/persons";
import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    personService.getAll().then((res) => {
      setPersons(res.data);
    });
  }, []);

  const addPerson = (event) => {
    event.preventDefault();
    const personObject = {
      name: newName,
      number: newNumber,
    };
    personService
      .create(personObject, persons)
      .then((res) => {
        setPersons(persons.concat(res.data));
        setNewName("");
        setNewNumber("");
        setSuccessMessage(`${personObject.name} added`);
        setTimeout(() => {
          setSuccessMessage(null);
        }, 4000);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setTimeout(() => {
          setErrorMessage(null);
        }, 4000);
      });
  };

  const deletePerson = (event) => {
    event.preventDefault();
    const deleteId = event.target.value;
    const foundPerson = persons.find((person) => person.id == deleteId);
    if (foundPerson) {
      let confirm = window.confirm(
        `Delete ${foundPerson.name} from phonebook?`,
      );
      if (confirm) {
        personService
          .remove(deleteId, persons)
          .then((res) => {
            if (res.status == 200) {
              const updatedPersons = persons.filter(
                (person) => person.id !== deleteId,
              );
              setPersons(updatedPersons);
              setSuccessMessage(`${foundPerson.name} deleted`);
              setTimeout(() => {
                setSuccessMessage(null);
              }, 4000);
            } else {
              return new Error(res.statusText);
            }
          })
          .catch((error) => {
            setErrorMessage(error.message);
            setTimeout(() => {
              setErrorMessage(null);
            }, 4000);
          });
      } else {
        return;
      }
    } else {
      return;
    }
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
      <Notification message={errorMessage} type={"error"} />
      <Notification message={successMessage} type={"success"} />
      <form onSubmit={addPerson}>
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
        <Phonebook persons={persons} filter={filter} delete={deletePerson} />
      </ul>
    </div>
  );
};

export default App;
