function gradeScore(scoreInput) {
  const score = parseInt(scoreInput.toString().trim());
  let grade;
  
  if (score >= 70 && score <= 100) {
    grade = 'A';
  } else if (score >= 60 && score < 69) {
    grade = 'B';
  } else if (score >= 50 && score < 59) {
    grade = 'C';
  } else if (score >= 40 && score < 49) {
    grade = 'D';
  } else {
    grade = 'F';
  }
  
  const message = `Your score is ${score}. Your grade is ${grade.toUpperCase()}.`;
  return message;
}

console.log(gradeScore('  85  '));
console.log(gradeScore('  62  '));
console.log(gradeScore('  45  '));
console.log(gradeScore('  30  '));
