import Entry from "./Entry";

const Phonebook = (props) => {
  return props.persons
    .filter((person) =>
      person.name.toLowerCase().includes(props.filter.toLowerCase()),
    )
    .map((person) => (
      <li key={person.name}>
        <Entry name={person.name} number={person.number} />
      </li>
    ));
};

export default Phonebook;
