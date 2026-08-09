import { QuestionBank } from "@/lib/types";

export const python: QuestionBank = {
  beginner: [
    {
      id: "py-b1",
      prompt: "Which of these creates a list in Python?",
      options: ["list = (1, 2, 3)", "list = [1, 2, 3]", "list = {1, 2, 3}", "list = <1, 2, 3>"],
      correctIndex: 1,
      explanation: "Square brackets define a list literal in Python. Parentheses create a tuple and curly braces a set or dict.",
    },
    {
      id: "py-b2",
      prompt: "What does len() do?",
      options: [
        "Returns the largest item in a sequence",
        "Returns the number of items in an object",
        "Converts a string to lowercase",
        "Rounds a number down",
      ],
      correctIndex: 1,
      explanation: "len() returns the number of items in a sequence or collection, such as a string, list, or dict.",
    },
    {
      id: "py-b3",
      prompt: "How do you start a comment in Python?",
      options: ["//", "#", "/* */", "--"],
      correctIndex: 1,
      explanation: "The # symbol starts a comment that runs to the end of the line.",
    },
    {
      id: "py-b4",
      prompt: "What is the output of print(type(5))?",
      options: ["<class 'float'>", "<class 'int'>", "<class 'str'>", "<class 'number'>"],
      correctIndex: 1,
      explanation: "5 is a whole number with no decimal point, so Python treats it as an int.",
    },
    {
      id: "py-b5",
      prompt: "Which keyword defines a function in Python?",
      options: ["func", "function", "def", "lambda"],
      correctIndex: 2,
      explanation: "The def keyword is used to define a named function.",
    },
    {
      id: "py-b6",
      prompt: "What does the following return? 10 % 3",
      options: ["3", "1", "3.33", "0"],
      correctIndex: 1,
      explanation: "% is the modulo operator, returning the remainder of the division — 10 divided by 3 leaves a remainder of 1.",
    },
    {
      id: "py-b7",
      prompt: "How do you create a dictionary with one key-value pair?",
      options: ["d = ['key': 'value']", "d = {'key': 'value'}", "d = ('key', 'value')", "d = <key: value>"],
      correctIndex: 1,
      explanation: "Dictionaries use curly braces with key: value pairs separated by commas.",
    },
    {
      id: "py-b8",
      prompt: "What is the correct file extension for Python files?",
      options: [".pt", ".py", ".pyt", ".python"],
      correctIndex: 1,
      explanation: "Python source files use the .py extension.",
    },
    {
      id: "py-b9",
      prompt: "Which of these is a valid way to loop from 0 to 4?",
      options: ["for i in range(5):", "for i in 0..4:", "loop i from 0 to 4:", "for (i=0; i<5; i++):"],
      correctIndex: 0,
      explanation: "range(5) generates the sequence 0, 1, 2, 3, 4 — the standard way to loop a fixed number of times.",
    },
    {
      id: "py-b10",
      prompt: "What does the input() function do?",
      options: [
        "Reads a line of user input as a string",
        "Reads a file from disk",
        "Validates a number",
        "Imports a module",
      ],
      correctIndex: 0,
      explanation: "input() pauses execution, reads a line typed by the user, and returns it as a string.",
    },
  ],
  intermediate: [
    {
      id: "py-i1",
      prompt: "What does this list comprehension produce?",
      code: "[x**2 for x in range(5) if x % 2 == 0]",
      options: ["[0, 4, 16]", "[0, 1, 4, 9, 16]", "[1, 9]", "[4, 16]"],
      correctIndex: 0,
      explanation: "It squares only the even numbers from 0 to 4 (0, 2, 4), giving [0, 4, 16].",
    },
    {
      id: "py-i2",
      prompt: "What is the difference between a list and a tuple?",
      options: [
        "Lists are immutable, tuples are mutable",
        "Tuples are mutable, lists are not",
        "Lists are mutable, tuples are immutable",
        "There is no difference",
      ],
      correctIndex: 2,
      explanation: "Lists can be changed after creation (append, remove, etc.), while tuples cannot be modified once created.",
    },
    {
      id: "py-i3",
      prompt: "What does *args allow a function to accept?",
      options: [
        "A fixed number of keyword arguments",
        "A variable number of positional arguments",
        "Only one argument",
        "A dictionary of arguments",
      ],
      correctIndex: 1,
      explanation: "*args collects any number of extra positional arguments into a tuple inside the function.",
    },
    {
      id: "py-i4",
      prompt: "What will this print?",
      code: "def f(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(f(1))\nprint(f(2))",
      options: ["[1]  [2]", "[1]  [1, 2]", "[1, 2]  [1, 2]", "Error"],
      correctIndex: 1,
      explanation:
        "Default arguments are evaluated once at function definition, so the same list object persists across calls — a classic Python pitfall.",
    },
    {
      id: "py-i5",
      prompt: "What does the with statement primarily help manage?",
      options: [
        "Loop iteration",
        "Resource setup and cleanup, like closing files automatically",
        "Type conversion",
        "Exception messages",
      ],
      correctIndex: 1,
      explanation: "with uses a context manager to guarantee cleanup (like closing a file) even if an exception occurs inside the block.",
    },
    {
      id: "py-i6",
      prompt: "What is a generator function?",
      options: [
        "A function that returns multiple values at once as a list",
        "A function using yield to produce a sequence of values lazily",
        "A function that generates random numbers",
        "A built-in decorator",
      ],
      correctIndex: 1,
      explanation: "Using yield turns a function into a generator, producing values one at a time and pausing state between calls.",
    },
    {
      id: "py-i7",
      prompt: "What does dict.get('key', 'default') do if 'key' is missing?",
      options: [
        "Raises a KeyError",
        "Returns None always",
        "Returns 'default' instead of raising an error",
        "Adds 'key' to the dictionary",
      ],
      correctIndex: 2,
      explanation: "get() returns the provided default value instead of raising a KeyError when the key isn't present.",
    },
    {
      id: "py-i8",
      prompt: "What is the purpose of __init__ in a class?",
      options: [
        "It's called to destroy an instance",
        "It's the constructor, called automatically when an instance is created",
        "It defines class-level constants only",
        "It's optional and rarely used",
      ],
      correctIndex: 1,
      explanation: "__init__ is invoked automatically after an object is created, typically used to set up instance attributes.",
    },
    {
      id: "py-i9",
      prompt: "Which module is commonly used for working with regular expressions?",
      options: ["regex", "re", "pyregex", "string"],
      correctIndex: 1,
      explanation: "Python's standard library ships regular-expression support in the re module.",
    },
    {
      id: "py-i10",
      prompt: "What does slicing lst[::-1] do to a list?",
      options: [
        "Removes every other element",
        "Returns a reversed copy of the list",
        "Sorts the list descending",
        "Raises an IndexError",
      ],
      correctIndex: 1,
      explanation: "A step of -1 walks the list backward from end to start, producing a reversed copy.",
    },
  ],
  advanced: [
    {
      id: "py-a1",
      prompt: "What does the Global Interpreter Lock (GIL) primarily restrict in CPython?",
      options: [
        "It prevents multiple processes from running",
        "It allows only one thread to execute Python bytecode at a time",
        "It restricts imports to standard library modules",
        "It disables recursion beyond a set depth",
      ],
      correctIndex: 1,
      explanation:
        "The GIL is a mutex that ensures only one thread executes Python bytecode at once in CPython, which limits CPU-bound multithreading (though not multiprocessing).",
    },
    {
      id: "py-a2",
      prompt: "What is the output?",
      code: "class A:\n    x = []\n\na1 = A()\na2 = A()\na1.x.append(1)\nprint(a2.x)",
      options: ["[]", "[1]", "Error", "None"],
      correctIndex: 1,
      explanation:
        "x is a class attribute shared by all instances, so mutating it through a1 is visible through a2 as well.",
    },
    {
      id: "py-a3",
      prompt: "What does the @staticmethod decorator do?",
      options: [
        "Marks a method that receives the class as its first argument",
        "Marks a method that doesn't receive an implicit self or cls argument",
        "Caches the method's return value forever",
        "Makes the method run before __init__",
      ],
      correctIndex: 1,
      explanation:
        "A staticmethod behaves like a plain function grouped inside a class namespace — it gets no automatic self or cls parameter.",
    },
    {
      id: "py-a4",
      prompt: "What is the difference between deepcopy and a shallow copy?",
      options: [
        "There is no difference in Python",
        "Shallow copy duplicates nested objects too; deepcopy does not",
        "deepcopy recursively duplicates nested objects; shallow copy only copies the top level, sharing references to nested objects",
        "deepcopy only works on integers",
      ],
      correctIndex: 2,
      explanation:
        "copy.deepcopy() recursively clones every nested object, while a shallow copy (like list(x) or copy.copy()) duplicates only the outer container.",
    },
    {
      id: "py-a5",
      prompt: "What does the yield from statement do inside a generator?",
      options: [
        "Delegates iteration to a sub-generator or iterable",
        "Ends the generator immediately",
        "Converts the generator into a coroutine",
        "Imports another generator's namespace",
      ],
      correctIndex: 0,
      explanation:
        "yield from delegates to another iterable, yielding all of its values as if they came from the outer generator directly.",
    },
    {
      id: "py-a6",
      prompt: "What is method resolution order (MRO) used for?",
      options: [
        "Determining variable scope",
        "Deciding the order in which base classes are searched during multiple inheritance",
        "Sorting dictionary keys",
        "Ordering module imports",
      ],
      correctIndex: 1,
      explanation:
        "MRO (computed via the C3 linearization algorithm) defines the precise order Python searches parent classes for attributes and methods.",
    },
    {
      id: "py-a7",
      prompt: "What does functools.lru_cache do?",
      options: [
        "Logs function calls to a file",
        "Caches a function's return values based on its arguments, up to a size limit",
        "Runs a function in a separate thread",
        "Converts a function into a class",
      ],
      correctIndex: 1,
      explanation:
        "lru_cache memoizes results, returning cached output for repeated calls with the same arguments instead of recomputing.",
    },
    {
      id: "py-a8",
      prompt: "What will this print?",
      code: "try:\n    print('a')\n    raise ValueError\nfinally:\n    print('b')",
      options: ["a", "a then b, then the ValueError propagates", "b then a", "Nothing, silently swallowed"],
      correctIndex: 1,
      explanation:
        "finally always runs before the exception propagates, so 'a' then 'b' print, and then the uncaught ValueError is raised.",
    },
    {
      id: "py-a9",
      prompt: "What distinguishes a Python metaclass?",
      options: [
        "It's a class whose instances are themselves classes",
        "It's a synonym for abstract base class",
        "It's used only for type hints",
        "It replaces __init__ entirely",
      ],
      correctIndex: 0,
      explanation:
        "A metaclass (like type) controls how classes themselves are constructed — classes are instances of their metaclass.",
    },
    {
      id: "py-a10",
      prompt: "Why are dictionaries in modern Python (3.7+) guaranteed to preserve insertion order?",
      options: [
        "Because of a language specification change to the built-in dict implementation",
        "They aren't — order is still random",
        "Only OrderedDict guarantees this",
        "Because keys are always sorted alphabetically",
      ],
      correctIndex: 0,
      explanation:
        "As of Python 3.7, insertion-order preservation for dict became an official part of the language specification, not just a CPython implementation detail.",
    },
  ],
};
