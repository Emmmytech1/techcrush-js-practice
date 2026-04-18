function formatName(firstName, lastName) {
  const cleanFirstName = firstName.trim();
  const cleanLastName = lastName.trim();
  
  const titleCaseFirst = cleanFirstName.charAt(0).toUpperCase() + cleanFirstName.slice(1).toLowerCase();
  const uppercaseLast = cleanLastName.toUpperCase();
  
  return `${uppercaseLast}, ${titleCaseFirst}`;
}

console.log(formatName('  Emmanuel ', '  Mbah  '));
