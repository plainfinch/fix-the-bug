// Once an arrow function has braces, it only returns what you tell it to.
// Without braces, the text is returned for you.
export function nameTags(guests) {
  return guests.map((guest) => `Hello, my name is ${guest}`);
}
