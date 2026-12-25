// 6. Name Tags
// The job: Make a printed name tag for every guest.
// Hint: Log the result. What is in each slot?

export function nameTags(guests) {
  return guests.map((guest) => {
    `Hello, my name is ${guest}`;
  });
}
