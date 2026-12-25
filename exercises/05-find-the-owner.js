// 5. Find the Owner
// The job: Look up who owns a dog from its tag number.
// Hint: What does find() give back when nothing matches?

export function ownerOf(dogs, tag) {
  return dogs.find((dog) => dog.tag === tag).owner;
}
