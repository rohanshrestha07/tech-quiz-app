import { QuestionBank } from "@/lib/types";

export const javascript: QuestionBank = {
  beginner: [
    {
      id: "js-b1",
      prompt: "Which keyword declares a variable that cannot be reassigned?",
      options: ["var", "let", "const", "static"],
      correctIndex: 2,
      explanation:
        "const creates a binding that can't be reassigned. Note that objects and arrays declared with const can still be mutated.",
    },
    {
      id: "js-b2",
      prompt: "What does typeof null return?",
      options: ["'null'", "'undefined'", "'object'", "'boolean'"],
      correctIndex: 2,
      explanation:
        "This is a long-standing quirk in JavaScript — typeof null returns 'object' due to a bug preserved for backwards compatibility.",
    },
    {
      id: "js-b3",
      prompt: "Which method adds an element to the end of an array?",
      options: ["array.push()", "array.pop()", "array.shift()", "array.append()"],
      correctIndex: 0,
      explanation:
        "push() adds one or more elements to the end of an array and returns the new length.",
    },
    {
      id: "js-b4",
      prompt: "What is the result of '5' + 3 in JavaScript?",
      options: ["8", "'53'", "NaN", "Error"],
      correctIndex: 1,
      explanation:
        "The + operator triggers string concatenation when either operand is a string, so '5' + 3 becomes '53'.",
    },
    {
      id: "js-b5",
      prompt: "Which of these is used to write a single-line comment?",
      options: ["<!-- -->", "/* */", "//", "#"],
      correctIndex: 2,
      explanation: "Two forward slashes // start a comment that runs to the end of the line.",
    },
    {
      id: "js-b6",
      prompt: "What does the === operator check that == does not?",
      options: [
        "Only value, ignoring type",
        "Value and type, without coercion",
        "Only reference equality for objects",
        "Nothing, they're identical",
      ],
      correctIndex: 1,
      explanation:
        "=== is the strict equality operator: it compares both value and type without converting either operand.",
    },
    {
      id: "js-b7",
      prompt: "Which function converts a string to an integer?",
      options: ["Number.toInt()", "parseInt()", "Integer.parse()", "str.toInt()"],
      correctIndex: 1,
      explanation: "parseInt() parses a string and returns an integer, stopping at the first non-numeric character.",
    },
    {
      id: "js-b8",
      prompt: "How do you write an arrow function that returns the square of x?",
      options: ["x => x ^ 2", "x -> x * x", "x => x * x", "function x => x * x"],
      correctIndex: 2,
      explanation: "Arrow functions use =>, and for a single expression body the value is returned implicitly.",
    },
    {
      id: "js-b9",
      prompt: "What is the correct way to check if a variable 'x' is an array?",
      options: ["typeof x === 'array'", "x instanceof Array", "Array.isArray(x)", "x.isArray()"],
      correctIndex: 2,
      explanation:
        "Array.isArray() is the reliable way to check for an array, and it works correctly even across different execution contexts (unlike instanceof in some edge cases).",
    },
    {
      id: "js-b10",
      prompt: "What value does an empty array's .length property hold?",
      options: ["undefined", "null", "0", "-1"],
      correctIndex: 2,
      explanation: "An array with no elements has a .length of 0.",
    },
  ],
  intermediate: [
    {
      id: "js-i1",
      prompt: "What will this log?",
      code: "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}",
      options: ["0 1 2", "3 3 3", "0 0 0", "undefined x3"],
      correctIndex: 1,
      explanation:
        "var is function-scoped, so all three closures share the same i, which is 3 by the time the callbacks run. Using let instead would print 0 1 2.",
    },
    {
      id: "js-i2",
      prompt: "What is a closure?",
      options: [
        "A function that has no parameters",
        "A function bundled with references to its surrounding scope",
        "A method that closes a database connection",
        "A block of code wrapped in curly braces",
      ],
      correctIndex: 1,
      explanation:
        "A closure is formed when a function retains access to variables from the scope it was defined in, even after that outer scope has finished executing.",
    },
    {
      id: "js-i3",
      prompt: "What does Array.prototype.map() return?",
      options: [
        "The original array, mutated",
        "A single accumulated value",
        "A new array with transformed elements",
        "A boolean",
      ],
      correctIndex: 2,
      explanation:
        "map() creates a new array by applying the callback to every element, leaving the original array untouched.",
    },
    {
      id: "js-i4",
      prompt: "What does 'this' refer to inside a regular (non-arrow) object method?",
      options: [
        "The global object, always",
        "The object the method was called on",
        "undefined, always",
        "The function itself",
      ],
      correctIndex: 1,
      explanation:
        "In a regular function used as a method, 'this' is determined by how the function is called — typically the object before the dot.",
    },
    {
      id: "js-i5",
      prompt: "What is the output?",
      code: "console.log([1, 2, 3] + [4, 5, 6]);",
      options: ["[1,2,3,4,5,6]", "'1,2,34,5,6'", "NaN", "Error"],
      correctIndex: 1,
      explanation:
        "Both arrays are converted to strings ('1,2,3' and '4,5,6') and then concatenated, producing '1,2,34,5,6'.",
    },
    {
      id: "js-i6",
      prompt: "What does the spread operator do in `const b = [...a]`?",
      options: [
        "Creates a reference to a",
        "Copies a's elements into a new array",
        "Deletes a",
        "Reverses a",
      ],
      correctIndex: 1,
      explanation:
        "The spread operator expands a's elements into a new array literal, producing a shallow copy rather than a reference.",
    },
    {
      id: "js-i7",
      prompt: "Which statement about Promises is correct?",
      options: [
        "A Promise can resolve more than once",
        "async functions always return a Promise",
        "await can be used outside of an async function",
        "Promises execute lazily and only start when .then() is called",
      ],
      correctIndex: 1,
      explanation:
        "Functions declared with async implicitly wrap their return value in a Promise, even if you return a plain value.",
    },
    {
      id: "js-i8",
      prompt: "What is event bubbling?",
      options: [
        "An event firing on the target element only",
        "An event propagating from the target up through its ancestors",
        "A way to cancel default browser behavior",
        "A method for batching multiple events",
      ],
      correctIndex: 1,
      explanation:
        "In bubbling, an event fires first on the deepest target and then propagates upward through each ancestor in the DOM tree.",
    },
    {
      id: "js-i9",
      prompt: "What does Object.freeze() do?",
      options: [
        "Deep-clones an object",
        "Prevents adding, removing, or changing properties on that object",
        "Converts the object to JSON",
        "Locks the object's prototype chain only",
      ],
      correctIndex: 1,
      explanation:
        "Object.freeze() makes an object immutable at the top level — existing properties can't be changed, and new ones can't be added.",
    },
    {
      id: "js-i10",
      prompt: "What's the difference between null and undefined?",
      options: [
        "There is no difference",
        "null is a primitive; undefined is an object",
        "undefined means a variable was declared but not assigned; null is an intentional absence of value",
        "null only applies to arrays",
      ],
      correctIndex: 2,
      explanation:
        "undefined is JavaScript's default for unassigned variables or missing properties, while null is typically set explicitly to represent 'no value'.",
    },
  ],
  advanced: [
    {
      id: "js-a1",
      prompt: "What will this print?",
      code: "console.log(0.1 + 0.2 === 0.3);",
      options: ["true", "false", "NaN", "TypeError"],
      correctIndex: 1,
      explanation:
        "Floating-point numbers are stored in binary, so 0.1 + 0.2 actually equals 0.30000000000000004, not exactly 0.3.",
    },
    {
      id: "js-a2",
      prompt: "Which best describes the JavaScript event loop's microtask queue?",
      options: [
        "It runs after every macrotask (like setTimeout) completes but before the next macrotask begins",
        "It has lower priority than macrotasks",
        "It only handles DOM events",
        "It runs once at program start",
      ],
      correctIndex: 0,
      explanation:
        "Microtasks (Promise callbacks, queueMicrotask) are drained completely after the current call stack empties and before the event loop picks up the next macrotask.",
    },
    {
      id: "js-a3",
      prompt: "What does this output?",
      code: "console.log([] + []);\nconsole.log([] + {});\nconsole.log({} + []);",
      options: [
        "'' , '[object Object]' , '[object Object]'",
        "0, NaN, 0",
        "Error on all three",
        "'[]', '{}', '[object Object][]'",
      ],
      correctIndex: 0,
      explanation:
        "Both operands coerce to strings: [] becomes '', {} becomes '[object Object]'. The third case in a statement context can also be parsed as an empty block plus [], but as an expression it stringifies the same way.",
    },
    {
      id: "js-a4",
      prompt: "What is 'temporal dead zone' in relation to let and const?",
      options: [
        "The time before a script loads",
        "The period between entering scope and the actual declaration, where accessing the variable throws a ReferenceError",
        "A deprecated ES5 feature",
        "The delay caused by async/await",
      ],
      correctIndex: 1,
      explanation:
        "let and const are hoisted to the top of their block but not initialized, so referencing them before the declaration line throws instead of returning undefined.",
    },
    {
      id: "js-a5",
      prompt: "What does Function.prototype.bind() return?",
      options: [
        "The result of calling the function immediately",
        "A new function with 'this' permanently set to the given value",
        "undefined",
        "A Promise",
      ],
      correctIndex: 1,
      explanation:
        "bind() returns a new function whose 'this' is fixed to the provided value, regardless of how that new function is later called.",
    },
    {
      id: "js-a6",
      prompt: "In JavaScript's prototype chain, what happens when you access a property that doesn't exist on an object?",
      options: [
        "It throws an error immediately",
        "The engine walks up __proto__ links until it finds the property or reaches null",
        "It returns 0",
        "It creates the property automatically",
      ],
      correctIndex: 1,
      explanation:
        "Property lookup traverses the prototype chain via internal [[Prototype]] links, returning undefined only once it reaches the end without a match.",
    },
    {
      id: "js-a7",
      prompt: "What is a WeakMap primarily used for?",
      options: [
        "Storing large numeric datasets efficiently",
        "Associating data with objects without preventing garbage collection of those objects",
        "Replacing JSON.stringify",
        "Sorting keys automatically",
      ],
      correctIndex: 1,
      explanation:
        "WeakMap keys must be objects and are held weakly, meaning the entry is removed automatically once there are no other references to the key object.",
    },
    {
      id: "js-a8",
      prompt: "What does this code output?",
      code: "let x = 10;\nfunction outer() {\n  console.log(x);\n  let x = 20;\n}\nouter();",
      options: ["10", "20", "undefined", "ReferenceError"],
      correctIndex: 3,
      explanation:
        "The local `let x` creates a temporal dead zone for x throughout the entire outer() function, so the console.log before its declaration throws a ReferenceError rather than reading the outer x.",
    },
    {
      id: "js-a9",
      prompt: "Which statement about generators is true?",
      options: [
        "A generator function runs to completion the moment it's called",
        "yield pauses execution and can send a value out, resuming later on .next()",
        "Generators cannot be iterated with for...of",
        "Generators are a synonym for Promises",
      ],
      correctIndex: 1,
      explanation:
        "Calling a generator function returns an iterator without running the body; each .next() call resumes execution until the next yield.",
    },
    {
      id: "js-a10",
      prompt: "Why might using `delete` on an array element be discouraged?",
      options: [
        "It's not valid syntax",
        "It removes the element but leaves a hole, keeping the original length",
        "It automatically re-indexes the array",
        "It only works on the last element",
      ],
      correctIndex: 1,
      explanation:
        "delete removes the value at that index but doesn't shift subsequent elements or update .length, leaving a sparse array — splice() is usually the better tool.",
    },
  ],
};
