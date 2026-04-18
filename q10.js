function gradeScore(score) {
  if (score >= 70 && score <= 100) {
    return 'A';
  } else if (score >= 60 && score < 70) {
    return 'B';
  } else if (score >= 50 && score < 60) {
    return 'C';
  } else if (score >= 40 && score < 50) {
    return 'D';
  } else {
    return 'F';
  }
}

function summarizeStudent(students) {
  return students.map(student => {
    const grade = gradeScore(student.score);
    return `${student.name} scored ${student.score} — Grade: ${grade}`;
  });
}

const students = [
  { name: 'Amara', score: 88 },
  { name: 'obi', score: 74 },
  { name: 'Oma', score: 59 }
];

console.log(summarizeStudent(students));
