// find() returns undefined when nothing matches, and undefined has no owner.
// ?. stops safely, and ?? supplies the message.
export function ownerOf(dogs, tag) {
  return dogs.find((dog) => dog.tag === tag)?.owner ?? "No owner found";
}
