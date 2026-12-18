import axios from "axios";
const baseUrl = "http://localhost:3001/persons";

const getAll = () => {
  return axios.get(baseUrl);
};

const create = (newObject, persons) => {
  if (persons.find((person) => person.name == newObject.name)) {
    return Promise.reject(
      new Error(`Entry with name ${newObject.name} already exists.`),
    );
  } else if (persons.find((person) => person.number == newObject.number)) {
    return Promise.reject(
      Error(`Entry with name ${newObject.number} already exists.`),
    );
  } else {
    return axios.post(baseUrl, newObject);
  }
};

const update = (id, newObject) => {
  return axios.put(`${baseUrl}/${id}`, newObject);
};

const remove = (id, persons) => {
  let target = persons.find((person) => person.id == id);
  if (!target) {
    return Promise.reject(
      new Error(
        `${target.name} has already been deleted. Please refresh the page`,
      ),
    );
  } else {
    return axios.delete(`${baseUrl}/${id}`);
  }
};

export default {
  getAll: getAll,
  create: create,
  update: update,
  remove: remove,
};
