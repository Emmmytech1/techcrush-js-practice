const myProfile = {
  name: "Emmanuel",
  age: 27,
  country: "Nigeria",
  hobby: "coding"
};

function displayProfile(person) {
  console.log(`My name is ${person.name}, I'm ${person.age} years old, I live in ${person.country}, and I enjoy ${person.hobby}.`);
}

displayProfile(myProfile);
