# Exercise 1: Modern JavaScript for React

You're building a user profile dashboard for a tech company that displays employee information, combines skill sets from different departments, and calculates team statistics. This exercise demonstrates essential modern JavaScript features used throughout React development.

## Requirements

- Extract employee information (`name`, `role`, `email`, `experience`, `skills`) from the `employee` object using destructuring
- Combine skills from `frontendTeam`, `backendTeam`, and employee `skills` into `allSkills` with no duplicates
- Generate `skillsList` (comma-separated string) and `skillCount` (total number) from combined skills
- Calculate team statistics: `totalExperience` (sum of all years), `averageExperience` (mean with 1 decimal), `seniorMembers` (count of 5+ years)
- Create helper arrow functions `formatExperience` (handles year pluralization) and `getExperienceLevel` (returns Junior/Mid-level/Senior based on years)
- Format `formattedExperience` using template literals to show "5 years (Senior)"
- Build a dynamic message using `teamSummaryMessage` that starts with "Team has ", concatenates the skill count, conditionally adds senior members info, then store the final result in `teamSummaryMessage`

> 💡 Modern JavaScript features like destructuring, template literals, and array methods make your code cleaner and more readable!

## Training Resources

👉 [Training Module: Chapter 1: JavaScript](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-1-java-script&part=3)

**Prep Guide Sources:**

- [MDN Web Docs > `export`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export) • [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) • [Spread syntax (…)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) • [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)
- [MDN Web Docs > Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) • [Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) • [Array instance methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#instance_methods)
- [MDN Web Docs > Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
