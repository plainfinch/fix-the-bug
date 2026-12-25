<picture><source media="(prefers-color-scheme: dark)" srcset="img/banner-dark.webp"><img src="img/banner.webp" alt="Fix the Bug: a test expects 15 but gets 5"></picture>

# Fix the Bug

10 small JavaScript functions. Every one has a bug, and every one has a test that fails until you fix it.

They're for people who can write a loop and a function and want practice reading code that's nearly right. That's most of what debugging is. Every bug here is one that turns up in real projects, and none of them needs a trick to solve.

## <img src="img/start.svg" width="26" alt=""> Get Started

You need [Node.js](https://nodejs.org/) 22 or newer. There's nothing to install after that.

```bash
git clone https://github.com/plainfinch/fix-the-bug.git
cd fix-the-bug
node --test tests/01-running-score.test.js
```

The test fails and shows you two values: what the function gave back, and what it should have been. Open `exercises/01-running-score.js`, find the bug, save, and run the same line again.

To run all 10 at once, use `npm test`.

## <img src="img/list.svg" width="26" alt=""> The Exercises

| | Exercise | The Job |
|---|---|---|
| 1 | [Running Score](exercises/01-running-score.js) | Add up the points from every round of a quiz night. |
| 2 | [Lap Times](exercises/02-lap-times.js) | Put lap times in order, fastest first, and leave the original list alone. |
| 3 | [Seats Left](exercises/03-seats-left.js) | Say how many seats a screening has left, or "unknown" when nobody has counted. |
| 4 | [Due Date](exercises/04-due-date.js) | Work out when a borrowed book is due back. |
| 5 | [Find the Owner](exercises/05-find-the-owner.js) | Look up who owns a dog from its tag number. |
| 6 | [Name Tags](exercises/06-name-tags.js) | Make a printed name tag for every guest. |
| 7 | [Copy a Playlist](exercises/07-copy-a-playlist.js) | Make a copy of a playlist and add one song to the copy. |
| 8 | [Water the Plants](exercises/08-water-the-plants.js) | Water every plant, then report how many are done. |
| 9 | [Backup Weather](exercises/09-backup-weather.js) | Ask for the forecast, and use a backup message when the request fails. |
| 10 | [Split the Bill](exercises/10-split-the-bill.js) | Split a bill, in cents, so the shares add up to the total exactly. |

They get harder as you go. The last three deal with waiting for things and with money, which catch out people with years of experience.

## <img src="img/idea.svg" width="26" alt=""> How to Work Through One

1. Read the test first. It says exactly what the function should do.
2. Read the code and say out loud what each line does.
3. Guess what's wrong before you change anything.
4. Change one thing and run the test again.
5. Compare your fix with the file in `solutions`. There's usually more than one good answer.

Each exercise has a one-line hint at the top.

<details>
<summary><b>What each bug is (spoilers)</b></summary>

| | The Bug |
|---|---|
| 1 | Returning too early |
| 2 | Sorting numbers as text |
| 3 | Treating zero as missing |
| 4 | Changing the date you were given |
| 5 | Using a result that may not exist |
| 6 | An arrow function that returns nothing |
| 7 | A copy that still shares its insides |
| 8 | Not waiting inside forEach |
| 9 | A catch that never catches |
| 10 | Losing the leftover cents |

</details>

## <img src="img/teach.svg" width="26" alt=""> If You Teach

Copy these into your own class, change the names, or add your own. `npm run solutions` runs the tests against the answers, which is a quick way to check that a new exercise works. The code is MIT licensed, so you don't need to ask.

## <img src="img/more.svg" width="26" alt=""> Want More?

PlainFinch has [50 more puzzles](https://plainfinch.com/practice/) in JavaScript, HTML, CSS and SQL that run in your browser. If you're stuck on an error message in your own code, the [error list](https://plainfinch.com/errors/) explains what common ones mean.

## <img src="img/flag.svg" width="26" alt=""> Spot a Mistake?

Open an issue with the exercise number and what happened.
