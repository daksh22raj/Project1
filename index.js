// Initial employees array
let employees = [
  { name: "Alice", role: "Developer" },
  { name: "Bob", role: "Admin" },
  { name: "Charlie", role: "Developer" },
  { name: "David", role: "Manager" },
];

// -------------------------------
// Part 1: Print Developer by .map()
// -------------------------------
console.log("Part 1: Developers using .map()");
employees.map(emp => {
  if (emp.role === "Developer") {
    console.log(emp);
  }
});

// -------------------------------
// Part 2: Print Developer by .forEach()
// -------------------------------
console.log("Part 2: Developers using .forEach()");
employees.forEach(emp => {
  if (emp.role === "Developer") {
    console.log(emp);
  }
});

// -------------------------------
// Part 3: Add Data
// -------------------------------
console.log("Part 3: After Adding New Employee");
let newEmployee = { name: "Eve", role: "Designer" };
employees.push(newEmployee);
console.log(employees);

// -------------------------------
// Part 4: Remove Admin
// -------------------------------
console.log("Part 4: After Removing Admins");
let nonAdmins = employees.filter(emp => emp.role !== "Admin");
console.log(nonAdmins);

// -------------------------------
// Part 5: Concatenate Array
// -------------------------------
console.log("Part 5: Concatenate with New Array");
let newArr = [
  { name: "Frank", role: "Tester" },
  { name: "Grace", role: "HR" },
  { name: "Helen", role: "Developer" }
];

let merged = employees.concat(newArr);
console.log(merged);
