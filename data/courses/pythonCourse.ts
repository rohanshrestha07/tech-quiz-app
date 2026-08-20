import { CourseDetail } from "./courses";

export const pythonCourse: CourseDetail = {
  id: "python",
  title: "Python Developer Mastery",
  slug: "python",
  tagline: "From syntax & data structures to OOP and exception architecture.",
  description:
    "A structured, topic-by-topic learning path designed for software engineers and Python developers. Explore 6 comprehensive modules, subtopic explanations with working code examples, and 15-question module quizzes.",
  accent: "#2E7D32",
  level: "All Levels",
  estimatedHours: "12 Hours",
  totalSubtopics: 57,
  totalQuestions: 90,
  isAvailable: true,
  badgeText: "Active Course",
  modules: [
    // -------------------------------------------------------------
    // MODULE 1: PYTHON FUNDAMENTALS
    // -------------------------------------------------------------
    {
      id: "fundamentals",
      number: 1,
      title: "Python Fundamentals",
      description:
        "Master environment setup, core syntax, variable bindings, primitive types, operators, and PEP 8 conventions.",
      subtopics: [
        {
          title: "Python Installation & Environment",
          explanation:
            "Python is an interpreted, high-level language. Virtual environments (venv) isolate package dependencies per project.",
          code: "# Check Python version\n$ python3 --version\n\n# Create & activate a virtual environment\n$ python3 -m venv venv\n$ source venv/bin/activate  # On Linux/macOS\n$ venv\\Scripts\\activate      # On Windows",
        },
        {
          title: "Syntax & Indentation",
          explanation:
            "Python uses indentation (4 spaces) rather than curly braces {} to define code blocks. Incorrect indentation triggers IndentationError.",
          code: "if True:\n    print('Indentation defines block scope')\n    x = 10\n    if x > 5:\n        print('Nested block')",
        },
        {
          title: "Variables & Constants",
          explanation:
            "Variables are created upon assignment. Python uses snake_case for variables and ALL_CAPS for constants (by convention).",
          code: "user_name = 'Alice'  # Variable\nAGE = 30             # Variable\nMAX_CONNECTIONS = 100 # Constant by convention",
        },
        {
          title: "Data Types",
          explanation:
            "Core built-in primitive types include int, float, str, bool, and NoneType.",
          code: "age = 25          # int\nprice = 19.99     # float\nname = 'Python'   # str\nis_active = True  # bool\ndata = None       # NoneType",
        },
        {
          title: "Type Conversion",
          explanation:
            "Explicit type casting functions (int(), float(), str(), bool()) convert values between types.",
          code: "num_str = '42'\nnum_int = int(num_str)    # 42\nnum_float = float('3.14') # 3.14\nval_bool = bool(1)        # True\nval_str = str(100)        # '100'",
        },
        {
          title: "Operators",
          explanation:
            "Arithmetic (+, -, *, /, //, %, **), Comparison (==, !=, >, <, >=, <=), and Logical (and, or, not) operators.",
          code: "x = 10 // 3   # Integer division -> 3\ny = 10 % 3    # Modulo -> 1\npow_val = 2 ** 4 # Exponentiation -> 16\nis_valid = (x > 1) and not (y == 0) # True",
        },
        {
          title: "Input & Output",
          explanation:
            "input() reads user input as a string; print() formats output with sep and end arguments.",
          code: "name = input('Enter name: ')\nprint(f'Hello, {name}!', sep=' ', end='\\n')",
        },
        {
          title: "Comments & Documentation",
          explanation:
            "Single-line comments use #. Docstrings (\"\"\"...\"\"\") document modules, classes, and functions.",
          code: "def add(a: int, b: int) -> int:\n    \"\"\"Return the sum of two integers.\"\"\"\n    return a + b",
        },
        {
          title: "Python Coding Conventions (PEP 8)",
          explanation:
            "PEP 8 specifies naming conventions (snake_case), 4-space indentation, max line length (79-88 chars), and import ordering.",
          code: "# PEP 8 compliant style\nimport os\nimport sys\n\nMAX_RETRIES = 3\n\ndef calculate_total(subtotal, tax_rate=0.05):\n    return subtotal * (1 + tax_rate)",
        },
      ],
      questions: [
        {
          id: "py-f1",
          prompt: "What does Python use to define code blocks instead of curly braces?",
          options: ["Parentheses ()", "Indentation (whitespace)", "Semicolons ;", "Square brackets []"],
          correctIndex: 1,
          explanation: "Python relies on 4-space indentation levels to delineate execution blocks.",
        },
        {
          id: "py-f2",
          prompt: "What is the result of integer division 15 // 4 in Python?",
          options: ["3.75", "3", "4", "3.0"],
          correctIndex: 1,
          explanation: "The // operator performs floor division, rounding down to the nearest integer (3).",
        },
        {
          id: "py-f3",
          prompt: "What type does the built-in input() function always return?",
          options: ["int", "str", "object", "dynamic based on entry"],
          correctIndex: 1,
          explanation: "input() reads input from stdin as a string.",
        },
        {
          id: "py-f4",
          prompt: "Which PEP standard defines Python's official style guide for code formatting?",
          options: ["PEP 8", "PEP 20", "PEP 484", "PEP 508"],
          correctIndex: 0,
          explanation: "PEP 8 is the official Style Guide for Python Code.",
        },
        {
          id: "py-f5",
          prompt: "What is the result of bool('') in Python?",
          options: ["True", "False", "None", "TypeError"],
          correctIndex: 1,
          explanation: "An empty string '' is falsy in Python, so bool('') returns False.",
        },
        {
          id: "py-f6",
          prompt: "How do you define a docstring for a function?",
          options: ["// comment", "# comment", "Triple quotes \"\"\"Docstring\"\"\"", "/* comment */"],
          correctIndex: 2,
          explanation: "Triple-quoted strings \"\"\"...\"\"\" placed as the first statement of a function serve as docstrings.",
        },
        {
          id: "py-f7",
          prompt: "Which command creates a virtual environment named 'env' in Python 3?",
          options: ["python3 -m venv env", "pip install env", "python3 create env", "venv make env"],
          correctIndex: 0,
          explanation: "python3 -m venv <directory_name> creates a standalone virtual environment.",
        },
        {
          id: "py-f8",
          prompt: "What exponentiation operator calculates 2 raised to the power of 5?",
          options: ["2 ^ 5", "2 ** 5", "pow(2, 5) only", "Both B and C"],
          correctIndex: 3,
          explanation: "Both 2 ** 5 and pow(2, 5) evaluate to 32.",
        },
        {
          id: "py-f9",
          prompt: "What naming convention is recommended by PEP 8 for variable names?",
          options: ["camelCase", "snake_case", "PascalCase", "kebab-case"],
          correctIndex: 1,
          explanation: "PEP 8 prescribes lower_case_with_underscores (snake_case) for variable names.",
        },
        {
          id: "py-f10",
          prompt: "What will type(None) return?",
          options: ["<class 'None'>", "<class 'NoneType'>", "<class 'null'>", "<class 'void'>"],
          correctIndex: 1,
          explanation: "The singleton None object has the type <class 'NoneType'>.",
        },
        {
          id: "py-f11",
          prompt: "What is the output of 10 % 3?",
          options: ["1", "3", "3.33", "0"],
          correctIndex: 0,
          explanation: "The modulo operator % returns the remainder of division: 10 = (3 * 3) + 1.",
        },
        {
          id: "py-f12",
          prompt: "What does the expression `not (5 > 2 and 3 == 3)` evaluate to?",
          options: ["True", "False", "None", "Error"],
          correctIndex: 1,
          explanation: "5 > 2 is True and 3 == 3 is True -> True. `not True` yields False.",
        },
        {
          id: "py-f13",
          prompt: "How do you specify a custom separator in print() function?",
          options: ["print('a', 'b', delimiter=',')", "print('a', 'b', sep=',')", "print('a', 'b', split=',')", "print('a', 'b', join=',')"],
          correctIndex: 1,
          explanation: "The sep parameter specifies the string inserted between items in print().",
        },
        {
          id: "py-f14",
          prompt: "What is the type of 3.0 in Python?",
          options: ["int", "float", "double", "decimal"],
          correctIndex: 1,
          explanation: "Numbers with decimal points are float type in Python.",
        },
        {
          id: "py-f15",
          prompt: "Which keyword is used to import standard modules in Python?",
          options: ["using", "require", "import", "include"],
          correctIndex: 2,
          explanation: "The `import` statement loads external or standard modules.",
        },
      ],
    },

    // -------------------------------------------------------------
    // MODULE 2: CONTROL FLOW
    // -------------------------------------------------------------
    {
      id: "control-flow",
      number: 2,
      title: "Control Flow",
      description:
        "Master conditional statements, for/while loops, break/continue/pass, nested loops, ternary syntax, and Python 3.10 match/case.",
      subtopics: [
        {
          title: "if, elif, else",
          explanation:
            "Branching logic executes code blocks conditionally based on boolean evaluations.",
          code: "score = 85\nif score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelse:\n    grade = 'C'",
        },
        {
          title: "for Loops",
          explanation:
            "Iterates over sequences (lists, tuples, strings, ranges, dictionaries).",
          code: "# Iterate over a range\nfor i in range(3):\n    print(i)  # 0, 1, 2\n\n# Iterate over items\nfor fruit in ['apple', 'banana']:\n    print(fruit)",
        },
        {
          title: "while Loops",
          explanation:
            "Executes repeatedly as long as a condition evaluates to True.",
          code: "count = 3\nwhile count > 0:\n    print(count)\n    count -= 1",
        },
        {
          title: "break, continue, pass",
          explanation:
            "break exits loop immediately; continue skips to next iteration; pass is a no-op placeholder.",
          code: "for n in range(10):\n    if n % 2 == 0:\n        continue  # Skip evens\n    if n > 7:\n        break     # Exit loop\n    print(n)      # Prints 1, 3, 5, 7\n\ndef todo_function():\n    pass          # Placeholder",
        },
        {
          title: "Nested Loops",
          explanation:
            "Loops within loops for multi-dimensional data iteration.",
          code: "for x in range(1, 3):\n    for y in range(1, 3):\n        print(f'({x}, {y})')",
        },
        {
          title: "Conditional Expressions (Ternary Operator)",
          explanation:
            "Single-line conditional evaluation syntax: value_if_true if condition else value_if_false.",
          code: "age = 20\nstatus = 'Adult' if age >= 18 else 'Minor'",
        },
        {
          title: "Pattern Matching (match/case)",
          explanation:
            "Structural pattern matching introduced in Python 3.10, replacing complex elif chains.",
          code: "command = 'start'\nmatch command:\n    case 'start':\n        print('Starting service...')\n    case 'stop':\n        print('Stopping service...')\n    case _:\n        print('Unknown command')",
        },
      ],
      questions: [
        {
          id: "py-c1",
          prompt: "What keyword is used for 'else if' in Python?",
          options: ["else if", "elseif", "elif", "case"],
          correctIndex: 2,
          explanation: "Python uses `elif` for conditional branching after `if`.",
        },
        {
          id: "py-c2",
          prompt: "What does the `pass` statement do in Python?",
          options: ["Exits the current loop", "Skips to the next loop iteration", "Does nothing (no-op placeholder)", "Returns True"],
          correctIndex: 2,
          explanation: "`pass` is a null statement used when syntax requires a block but no action is needed.",
        },
        {
          id: "py-c3",
          prompt: "What will `range(2, 8, 2)` generate when iterated?",
          options: ["[2, 3, 4, 5, 6, 7, 8]", "[2, 4, 6]", "[2, 4, 6, 8]", "[4, 6, 8]"],
          correctIndex: 1,
          explanation: "range(start, stop, step) goes from 2 up to 8 (exclusive) stepping by 2: 2, 4, 6.",
        },
        {
          id: "py-c4",
          prompt: "What happens when a `break` statement executes inside a nested loop?",
          options: [
            "Terminates all outer and inner loops",
            "Terminates only the innermost loop containing the break",
            "Restarts the outer loop from beginning",
            "Throws a StopIteration exception",
          ],
          correctIndex: 1,
          explanation: "`break` terminates execution of the innermost enclosing loop.",
        },
        {
          id: "py-c5",
          prompt: "Which Python version introduced structural pattern matching (`match/case`)?",
          options: ["Python 3.8", "Python 3.9", "Python 3.10", "Python 3.12"],
          correctIndex: 2,
          explanation: "Structural pattern matching (`match / case`) was added in Python 3.10.",
        },
        {
          id: "py-c6",
          prompt: "What is the correct syntax for a ternary conditional expression?",
          options: [
            "condition ? val1 : val2",
            "val1 if condition else val2",
            "if condition (val1) else (val2)",
            "switch(condition) { val1, val2 }",
          ],
          correctIndex: 1,
          explanation: "Python's ternary expression syntax is `x if condition else y`.",
        },
        {
          id: "py-c7",
          prompt: "What does `continue` do in a loop?",
          options: [
            "Exits the loop completely",
            "Skips the rest of the current iteration and moves to the next iteration",
            "Pauses loop execution for 1 second",
            "Restarts the entire loop from index 0",
          ],
          correctIndex: 1,
          explanation: "`continue` immediately skips remaining statements in the current iteration.",
        },
        {
          id: "py-c8",
          prompt: "What will `list(range(3))` return?",
          options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "[1, 2]"],
          correctIndex: 1,
          explanation: "range(3) produces integers 0, 1, 2.",
        },
        {
          id: "py-c9",
          prompt: "When does a `while` loop's optional `else` block execute?",
          options: [
            "Whenever the while loop condition becomes False naturally (without hitting a break)",
            "Only when a break statement executes",
            "Before the loop starts",
            "On every loop iteration",
          ],
          correctIndex: 0,
          explanation: "The `else` clause of a loop executes when the loop finishes normally without encountering a `break`.",
        },
        {
          id: "py-c10",
          prompt: "What is the wildcard pattern in Python 3.10 `match/case` statement?",
          options: ["*", "default:", "case _:", "case else:"],
          correctIndex: 2,
          explanation: "`case _:` matches any value as the fallback wildcard pattern.",
        },
        {
          id: "py-c11",
          prompt: "What is the result of `10 if True else 20`?",
          options: ["10", "20", "True", "SyntaxError"],
          correctIndex: 0,
          explanation: "Since the condition is True, the ternary evaluates to 10.",
        },
        {
          id: "py-c12",
          prompt: "How many times will `for x in range(0): print(x)` run?",
          options: ["0 times", "1 time", "Infinite times", "Throws ValueError"],
          correctIndex: 0,
          explanation: "range(0) is empty, so the loop body never executes.",
        },
        {
          id: "py-c13",
          prompt: "What will `for i in 'cat':` iterate over?",
          options: ["'cat' as a single string", "Characters 'c', 'a', 't'", "Indices 0, 1, 2", "Error"],
          correctIndex: 1,
          explanation: "Strings are iterable sequences of characters in Python.",
        },
        {
          id: "py-c14",
          prompt: "Which loop construct is best when the number of iterations is unknown in advance?",
          options: ["for loop", "while loop", "do-while loop", "foreach loop"],
          correctIndex: 1,
          explanation: "`while` loops execute until a condition changes, making them ideal when iteration count isn't fixed.",
        },
        {
          id: "py-c15",
          prompt: "Can a `for` loop have an `else` block in Python?",
          options: ["No, only while loops can", "Yes, it executes after normal loop completion", "Only if it contains a try block", "SyntaxError"],
          correctIndex: 1,
          explanation: "Both `for` and `while` loops support an optional `else` block.",
        },
      ],
    },

    // -------------------------------------------------------------
    // MODULE 3: DATA STRUCTURES
    // -------------------------------------------------------------
    {
      id: "data-structures",
      number: 3,
      title: "Data Structures",
      description:
        "Deep dive into Strings, Lists, Tuples, Sets, Dictionaries, Comprehensions, Slicing, Unpacking, and Mutability mechanics.",
      subtopics: [
        {
          title: "Strings",
          explanation:
            "Immutable sequences of unicode characters. Support methods like upper(), lower(), split(), join(), replace(), and f-string formatting.",
          code: "text = ' Python Programming '\nclean = text.strip().upper()  # 'PYTHON PROGRAMMING'\nwords = clean.split(' ')     # ['PYTHON', 'PROGRAMMING']\njoined = '-'.join(words)      # 'PYTHON-PROGRAMMING'",
        },
        {
          title: "Lists",
          explanation:
            "Ordered, mutable collections of elements. Support append(), extend(), pop(), insert(), and sort().",
          code: "nums = [3, 1, 4]\nnums.append(2)     # [3, 1, 4, 2]\nnums.sort()        # [1, 2, 3, 4]\nlast = nums.pop()  # returns 4, nums is [1, 2, 3]",
        },
        {
          title: "Tuples",
          explanation:
            "Ordered, immutable collections. Defined with parentheses () or comma-separated values.",
          code: "point = (10, 20)\n# point[0] = 15 -> TypeError! Tuples are immutable.\nx, y = point  # Tuple unpacking",
        },
        {
          title: "Sets",
          explanation:
            "Unordered collections of unique elements. Fast O(1) membership testing and set mathematical operations (union, intersection, difference).",
          code: "a = {1, 2, 3}\nb = {3, 4, 5}\nunion = a | b         # {1, 2, 3, 4, 5}\nintersect = a & b     # {3}\nmembership = 2 in a   # True",
        },
        {
          title: "Dictionaries",
          explanation:
            "Key-value mappings (hash tables). Keys must be immutable (hashable). Fast O(1) average lookup.",
          code: "user = {'id': 1, 'name': 'Alice'}\nuser['role'] = 'Admin'    # Add key\nname = user.get('name')   # 'Alice'\nage = user.get('age', 0)  # Safe get with default -> 0",
        },
        {
          title: "List/Set/Dictionary Comprehensions",
          explanation:
            "Concise syntax for constructing new collections from existing iterables.",
          code: "# List comprehension\nsquares = [x**2 for x in range(5)]       # [0, 1, 4, 9, 16]\n\n# Set comprehension\nevens = {x for x in range(10) if x % 2 == 0}\n\n# Dict comprehension\nsquare_map = {x: x**2 for x in range(3)} # {0: 0, 1: 1, 2: 4}",
        },
        {
          title: "Slicing",
          explanation:
            "Extracting sub-sequences using sequence[start:stop:step].",
          code: "nums = [0, 1, 2, 3, 4, 5]\nsub = nums[1:4]      # [1, 2, 3]\nrev = nums[::-1]     # [5, 4, 3, 2, 1, 0] (Reversed)\neven_idx = nums[::2] # [0, 2, 4]",
        },
        {
          title: "Unpacking",
          explanation:
            "Extracting elements from iterables into variables using extended unpacking (*rest).",
          code: "first, *middle, last = [1, 2, 3, 4, 5]\n# first = 1, middle = [2, 3, 4], last = 5\n\nd1 = {'a': 1}\nd2 = {'b': 2}\nmerged = {**d1, **d2}  # {'a': 1, 'b': 2}",
        },
        {
          title: "Mutable vs Immutable Objects",
          explanation:
            "Mutable objects (lists, dicts, sets) can be modified in place. Immutable objects (strings, tuples, ints, frozen sets) create new objects on mutation.",
          code: "# Mutability in action\na = [1, 2]\nb = a\nb.append(3)\nprint(a)  # [1, 2, 3] (both references updated!)\n\nx = 'hello'\ny = x\ny += ' world'\nprint(x)  # 'hello' (strings are immutable)",
        },
      ],
      questions: [
        {
          id: "py-d1",
          prompt: "Which data structure is immutable in Python?",
          options: ["List", "Dictionary", "Tuple", "Set"],
          correctIndex: 2,
          explanation: "Tuples cannot be modified after creation.",
        },
        {
          id: "py-d2",
          prompt: "What does `nums[::-1]` do when applied to a list `nums = [1, 2, 3]`?",
          options: ["Sorts in ascending order", "Reverses the list to `[3, 2, 1]`", "Returns empty list", "Throws IndexError"],
          correctIndex: 1,
          explanation: "A negative step -1 slices the sequence in reverse order.",
        },
        {
          id: "py-d3",
          prompt: "What is the average time complexity for checking membership (`item in container`) in a set vs list?",
          options: ["Set: O(1), List: O(N)", "Set: O(N), List: O(1)", "Both O(1)", "Both O(N)"],
          correctIndex: 0,
          explanation: "Sets use hash tables offering average O(1) lookups, whereas lists scan elements linearly O(N).",
        },
        {
          id: "py-d4",
          prompt: "What is the result of `dict.get('missing_key', 'default')` if 'missing_key' isn't present?",
          options: ["Raises KeyError", "Returns None", "Returns 'default'", "Inserts 'missing_key' into dictionary"],
          correctIndex: 2,
          explanation: "`get()` returns the specified default fallback value if the key does not exist.",
        },
        {
          id: "py-d5",
          prompt: "What will `set([1, 2, 2, 3, 3, 3])` output?",
          options: ["{1, 2, 2, 3, 3, 3}", "{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)"],
          correctIndex: 1,
          explanation: "Sets contain only unique elements, discarding duplicate values.",
        },
        {
          id: "py-d6",
          prompt: "What does `[x**2 for x in range(3)]` produce?",
          options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 2]", "[1, 2, 3]"],
          correctIndex: 1,
          explanation: "range(3) is 0, 1, 2. Squaring each gives [0, 1, 4].",
        },
        {
          id: "py-d7",
          prompt: "Can a Python list be used as a key in a dictionary?",
          options: ["Yes, always", "No, because lists are mutable and unhashable", "Only if the list contains integers", "Only in Python 3.10+"],
          correctIndex: 1,
          explanation: "Dictionary keys must be hashable (immutable). Lists are mutable, so accessing dict[list] raises TypeError.",
        },
        {
          id: "py-d8",
          prompt: "What is the result of `'hello'.split('e')`?",
          options: ["['h', 'llo']", "['hello']", "['h', 'e', 'llo']", "('h', 'llo')"],
          correctIndex: 0,
          explanation: "split('e') splits the string at 'e', yielding ['h', 'llo'].",
        },
        {
          id: "py-d9",
          prompt: "What does `first, *rest = [10, 20, 30, 40]` assign to `rest`?",
          options: ["20", "[20, 30, 40]", "40", "(20, 30, 40)"],
          correctIndex: 1,
          explanation: "Extended unpacking with `*rest` captures remaining elements into a list `[20, 30, 40]`.",
        },
        {
          id: "py-d10",
          prompt: "What method adds all elements of one list to another list?",
          options: ["list.append()", "list.extend()", "list.add()", "list.push()"],
          correctIndex: 1,
          explanation: "`extend()` iterates over an iterable and appends each element to the target list.",
        },
        {
          id: "py-d11",
          prompt: "What does `' '.join(['a', 'b', 'c'])` return?",
          options: ["'abc'", "'a b c'", "['a', 'b', 'c']", "'a, b, c'"],
          correctIndex: 1,
          explanation: "`join()` concatenates elements of an iterable using the separator string `' '`.",
        },
        {
          id: "py-d12",
          prompt: "What is the output of `bool({})`?",
          options: ["True", "False", "None", "TypeError"],
          correctIndex: 1,
          explanation: "An empty dictionary `{}` is falsy in Python.",
        },
        {
          id: "py-d13",
          prompt: "What happens when you modify a list passed into a function?",
          options: [
            "The change is lost when function returns",
            "The original list outside the function is modified (pass-by-object-reference)",
            "Python raises MutabilityError",
            "A copy of the list is automatically created",
          ],
          correctIndex: 1,
          explanation: "Lists are mutable objects passed by object reference, so modifications in functions mutate the original instance.",
        },
        {
          id: "py-d14",
          prompt: "What operator merges two dictionaries in Python 3.9+?",
          code: "d3 = d1 | d2",
          options: ["d1 + d2", "d1 | d2", "d1 & d2", "d1.merge(d2)"],
          correctIndex: 1,
          explanation: "Python 3.9 added the union operator `|` for dictionary merging.",
        },
        {
          id: "py-d15",
          prompt: "What is the length of `len({'a': 1, 'b': 2, 'a': 3})`?",
          options: ["3", "2", "1", "KeyError"],
          correctIndex: 1,
          explanation: "Duplicate key 'a' overwrites previous value 1 with 3, resulting in 2 keys.",
        },
      ],
    },

    // -------------------------------------------------------------
    // MODULE 4: FUNCTIONS
    // -------------------------------------------------------------
    {
      id: "functions",
      number: 4,
      title: "Functions",
      description:
        "Master function signatures, positional/keyword parameters, *args, **kwargs, LEGB scope, lambdas, closures, recursion, and decorators.",
      subtopics: [
        {
          title: "Defining Functions",
          explanation:
            "Functions are defined using def keyword. Functions return None by default if no return statement is specified.",
          code: "def greet(name):\n    return f'Hello, {name}!'\n\nmessage = greet('Alice')",
        },
        {
          title: "Parameters & Arguments",
          explanation:
            "Positional arguments match parameters by order; keyword arguments match by parameter name.",
          code: "def power(base, exponent):\n    return base ** exponent\n\nval1 = power(2, 3)          # Positional -> 8\nval2 = power(exponent=3, base=2) # Keyword -> 8",
        },
        {
          title: "Default Arguments",
          explanation:
            "Default parameter values are evaluated ONCE at function definition time (avoid mutable defaults like lists/dicts!).",
          code: "# Good practice with mutable defaults:\ndef append_item(item, target_list=None):\n    if target_list is None:\n        target_list = []\n    target_list.append(item)\n    return target_list",
        },
        {
          title: "*args & **kwargs",
          explanation:
            "*args packs arbitrary positional arguments into a tuple; **kwargs packs arbitrary keyword arguments into a dictionary.",
          code: "def summarize(*args, **kwargs):\n    total = sum(args)\n    prefix = kwargs.get('prefix', 'Total')\n    return f'{prefix}: {total}'\n\nres = summarize(1, 2, 3, prefix='Sum') # 'Sum: 6'",
        },
        {
          title: "Return Values",
          explanation:
            "Functions can return single values or multiple values (which Python packs as a tuple).",
          code: "def min_max(numbers):\n    return min(numbers), max(numbers) # Returns tuple\n\nlow, high = min_max([10, 5, 20])  # Unpacking tuple",
        },
        {
          title: "Scope & LEGB Rule",
          explanation:
            "Python resolves variables in LEGB order: Local -> Enclosing -> Global -> Built-in. Use global or nonlocal to modify outer bindings.",
          code: "x = 'Global'\n\ndef outer():\n    x = 'Enclosing'\n    def inner():\n        nonlocal x\n        x = 'Modified Enclosing'\n    inner()\n    print(x) # 'Modified Enclosing'",
        },
        {
          title: "Lambda Functions",
          explanation:
            "Anonymous single-expression inline functions: lambda args: expression.",
          code: "square = lambda x: x ** 2\nprint(square(5)) # 25\n\npairs = [(1, 'one'), (2, 'two')]\npairs.sort(key=lambda item: item[1])",
        },
        {
          title: "Higher-Order Functions",
          explanation:
            "Functions that accept other functions as arguments or return functions (map(), filter(), sorted()).",
          code: "nums = [1, 2, 3, 4, 5]\nevens = list(filter(lambda x: x % 2 == 0, nums)) # [2, 4]\nsquares = list(map(lambda x: x**2, nums))         # [1, 4, 9, 16, 25]",
        },
        {
          title: "Closures",
          explanation:
            "A nested function that retains access to variables from its enclosing scope even after outer execution finishes.",
          code: "def make_multiplier(n):\n    def multiplier(x):\n        return x * n  # Remembers n\n    return multiplier\n\ndouble = make_multiplier(2)\nprint(double(5)) # 10",
        },
        {
          title: "Recursion",
          explanation:
            "Functions that call themselves. Must include a base case to prevent infinite recursion and RecursionError.",
          code: "def factorial(n):\n    if n <= 1:  # Base case\n        return 1\n    return n * factorial(n - 1)",
        },
        {
          title: "Decorators",
          explanation:
            "Higher-order functions that wrap another function to extend its behavior using @decorator syntax.",
          code: "import functools\n\ndef logger(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f'Calling {func.__name__}')\n        return func(*args, **kwargs)\n    return wrapper\n\n@logger\ndef multiply(a, b):\n    return a * b",
        },
      ],
      questions: [
        {
          id: "py-fn1",
          prompt: "What is dangerous about using a mutable default argument like `def func(lst=[])`?",
          options: [
            "Causes a SyntaxError at compile time",
            "The list is created ONCE when function is defined, sharing state across all calls",
            "The list is automatically cleared after every call",
            "It runs 50% slower",
          ],
          correctIndex: 1,
          explanation: "Default arguments are evaluated once at definition time, so mutable defaults persist state across invocations.",
        },
        {
          id: "py-fn2",
          prompt: "What type is `args` inside a function defined with `def func(*args)`?",
          options: ["List", "Tuple", "Set", "Dictionary"],
          correctIndex: 1,
          explanation: "`*args` collects positional arguments into a Tuple.",
        },
        {
          id: "py-fn3",
          prompt: "What type is `kwargs` inside a function defined with `def func(**kwargs)`?",
          options: ["List", "Tuple", "Set", "Dictionary"],
          correctIndex: 3,
          explanation: "`**kwargs` collects keyword arguments into a Dictionary.",
        },
        {
          id: "py-fn4",
          prompt: "What order does Python follow to resolve variable scopes (LEGB rule)?",
          options: [
            "Local -> Enclosing -> Global -> Built-in",
            "Global -> Local -> Enclosing -> Built-in",
            "Built-in -> Global -> Enclosing -> Local",
            "Local -> Global -> Enclosing -> Built-in",
          ],
          correctIndex: 0,
          explanation: "LEGB stands for Local, Enclosing, Global, Built-in.",
        },
        {
          id: "py-fn5",
          prompt: "What keyword allows a nested function to modify a variable in its outer enclosing scope?",
          options: ["global", "nonlocal", "outer", "super"],
          correctIndex: 1,
          explanation: "The `nonlocal` keyword binds variables in outer enclosing function scopes.",
        },
        {
          id: "py-fn6",
          prompt: "What does `@functools.wraps(func)` do inside a custom decorator?",
          options: [
            "Encrypts the wrapped function",
            "Preserves the original function's name, docstring, and metadata",
            "Caches function output results",
            "Prevents recursion errors",
          ],
          correctIndex: 1,
          explanation: "`@functools.wraps` copies original function attributes (`__name__`, `__doc__`) to the wrapper.",
        },
        {
          id: "py-fn7",
          prompt: "What is a Lambda function in Python?",
          options: [
            "A function running in an AWS Cloud container",
            "An anonymous inline function restricted to a single expression",
            "A function without return statement",
            "A recursive class constructor",
          ],
          correctIndex: 1,
          explanation: "Lambda functions are small anonymous single-expression functions: `lambda x: x + 1`.",
        },
        {
          id: "py-fn8",
          prompt: "What default value does a function return if no `return` statement is executed?",
          options: ["0", "False", "None", "Empty string"],
          correctIndex: 2,
          explanation: "Functions without explicit return statements implicitly return `None`.",
        },
        {
          id: "py-fn9",
          prompt: "What is a Closure in Python?",
          options: [
            "A function that closes file handles automatically",
            "An inner function that retains access to variables from its outer enclosing scope even after outer has returned",
            "A method that privatizes class attributes",
            "A database transaction commit hook",
          ],
          correctIndex: 1,
          explanation: "A closure captures environment variables from its enclosing lexical scope.",
        },
        {
          id: "py-fn10",
          prompt: "What happens if a recursive function lacks a base case?",
          options: [
            "Loops endlessly without stopping",
            "Raises `RecursionError` when call stack depth limit is exceeded",
            "Returns None automatically",
            "Memory is auto-cleared",
          ],
          correctIndex: 1,
          explanation: "Python raises `RecursionError: maximum recursion depth exceeded` when call stack limit is hit.",
        },
        {
          id: "py-fn11",
          prompt: "What does `map(lambda x: x * 2, [1, 2, 3])` return in Python 3?",
          options: ["List `[2, 4, 6]`", "A map iterator object", "Tuple `(2, 4, 6)`", "Integer 12"],
          correctIndex: 1,
          explanation: "In Python 3, `map()` returns a lazy map iterator object.",
        },
        {
          id: "py-fn12",
          prompt: "How do you unpack a dictionary of options into keyword arguments when calling a function?",
          code: "opts = {'a': 1, 'b': 2}\nfunc(...) ",
          options: ["func(*opts)", "func(**opts)", "func(&opts)", "func(opts...)"],
          correctIndex: 1,
          explanation: "Unpacking keyword arguments from a dictionary uses `**opts` syntax.",
        },
        {
          id: "py-fn13",
          prompt: "What syntax specifies keyword-only arguments in Python functions?",
          code: "def f(a, *, b): pass",
          options: [
            "Placing parameters after a bare asterisk `*` in parameter list",
            "Using kwonly keyword",
            "Declaring parameters with double quotes",
            "Placing parameters inside brackets",
          ],
          correctIndex: 0,
          explanation: "Parameters listed after `*` can only be passed as keyword arguments.",
        },
        {
          id: "py-fn14",
          prompt: "What is the return type of `filter(None, [0, 1, False, 2])` when converted to list?",
          options: ["[0, False]", "[1, 2]", "[0, 1, False, 2]", "[]"],
          correctIndex: 1,
          explanation: "`filter(None, iterable)` removes falsy values (0, False), leaving `[1, 2]`.",
        },
        {
          id: "py-fn15",
          prompt: "Can a function return another function in Python?",
          options: [
            "Yes, because functions are first-class objects in Python",
            "No, functions can only return primitive data types",
            "Only if decorated with @classmethod",
            "Only inside class definitions",
          ],
          correctIndex: 0,
          explanation: "Functions are first-class citizens in Python, meaning they can be passed as arguments, assigned to variables, and returned from functions.",
        },
      ],
    },

    // -------------------------------------------------------------
    // MODULE 5: OBJECT-ORIENTED PROGRAMMING (OOP)
    // -------------------------------------------------------------
    {
      id: "oop",
      number: 5,
      title: "Object-Oriented Programming",
      description:
        "Master Classes, Objects, Constructors (__init__), Encapsulation, Inheritance, Polymorphism, Abstraction, Dunder methods, @property, Dataclasses, and Composition.",
      subtopics: [
        {
          title: "Classes & Objects",
          explanation:
            "Classes are blueprints for creating objects (instances). Objects bundle attributes (data) and methods (behavior).",
          code: "class User:\n    pass\n\nu1 = User()  # Instantiate object u1",
        },
        {
          title: "Constructors (__init__)",
          explanation:
            "The __init__ method initializes new object instances upon creation. The self parameter points to the active instance.",
          code: "class User:\n    def __init__(self, username, email):\n        self.username = username  # Instance variable\n        self.email = email\n\nuser = User('alice', 'alice@example.com')",
        },
        {
          title: "Instance / Class / Static Methods",
          explanation:
            "Instance methods accept self; @classmethod accepts cls; @staticmethod accepts no implicit first parameter.",
          code: "class Counter:\n    count = 0  # Class variable\n\n    def __init__(self):\n        Counter.count += 1\n\n    @classmethod\n    def get_count(cls):\n        return cls.count\n\n    @staticmethod\n    def is_valid(val):\n        return val > 0",
        },
        {
          title: "Instance vs Class Variables",
          explanation:
            "Instance variables are unique per instance (self.x). Class variables are shared across all instances of the class.",
          code: "class Dog:\n    species = 'Canis familiaris'  # Class variable\n\n    def __init__(self, name):\n        self.name = name          # Instance variable",
        },
        {
          title: "Encapsulation",
          explanation:
            "Restricting access to internal state using convention: single underscore _protected, double underscore __private (name mangling).",
          code: "class Account:\n    def __init__(self, balance):\n        self._protected = 'Internal'\n        self.__balance = balance  # Private\n\n    def get_balance(self):\n        return self.__balance",
        },
        {
          title: "Inheritance",
          explanation:
            "Child classes inherit attributes and methods from parent classes. Built-in super() accesses parent methods.",
          code: "class Animal:\n    def speak(self):\n        return 'Generic Sound'\n\nclass Dog(Animal):\n    def speak(self):\n        return 'Woof!'  # Overriding parent method",
        },
        {
          title: "Polymorphism",
          explanation:
            "Objects of different classes responding to identical method calls (duck typing: 'If it walks like a duck...').",
          code: "def make_it_speak(entity):\n    print(entity.speak())\n\nmake_it_speak(Dog())  # Woof!\nmake_it_speak(Cat())  # Meow!",
        },
        {
          title: "Abstraction",
          explanation:
            "Hiding complex implementation details behind simple interfaces using the abc module (ABC, @abstractmethod).",
          code: "from abc import ABC, abstractmethod\n\nclass Database(ABC):\n    @abstractmethod\n    def connect(self):\n        pass",
        },
        {
          title: "Method Overriding",
          explanation:
            "A subclass providing a specific implementation of a method already defined in its superclass.",
          code: "class Base:\n    def render(self):\n        return 'Base UI'\n\nclass Custom(Base):\n    def render(self):\n        parent = super().render()\n        return f'{parent} + Custom Styles'",
        },
        {
          title: "Dunder / Magic Methods",
          explanation:
            "Special double-underscore methods (__repr__, __str__, __len__, __eq__, __getitem__) overriding default language operators.",
          code: "class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __repr__(self):\n        return f'Vector({self.x}, {self.y})'\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)",
        },
        {
          title: "Properties (@property)",
          explanation:
            "Using decorators to define getter, setter, and deleter methods for controlled attribute access.",
          code: "class Circle:\n    def __init__(self, radius):\n        self._radius = radius\n\n    @property\n    def radius(self):\n        return self._radius\n\n    @radius.setter\n    def radius(self, value):\n        if value < 0:\n            raise ValueError('Radius cannot be negative')\n        self._radius = value",
        },
        {
          title: "Dataclasses",
          explanation:
            "Introduced in Python 3.7, @dataclass decorator automatically generates __init__, __repr__, __eq__.",
          code: "from dataclasses import dataclass\n\n@dataclass\nclass Product:\n    id: int\n    name: string\n    price: float = 0.0",
        },
        {
          title: "Composition vs Inheritance",
          explanation:
            "'Has-a' relationship (composition) is often preferred over 'Is-a' relationship (inheritance) for flexibility.",
          code: "class Engine:\n    def start(self):\n        return 'Vroom'\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()  # Composition\n\n    def drive(self):\n        return self.engine.start()",
        },
      ],
      questions: [
        {
          id: "py-op1",
          prompt: "What does the `self` parameter represent in Python instance methods?",
          options: [
            "A pointer to the parent class",
            "The specific instance of the class calling the method",
            "A global context object",
            "A built-in module reference",
          ],
          correctIndex: 1,
          explanation: "`self` represents the instance of the class currently executing the method.",
        },
        {
          id: "py-op2",
          prompt: "How does Python perform name mangling for private attributes?",
          code: "class A:\n    def __init__(self):\n        self.__secret = 42",
          options: [
            "Prefixes attribute with `_ClassName` -> `_A__secret`",
            "Encrypts attribute in memory",
            "Prevents attribute reading completely",
            "Deletes attribute after init",
          ],
          correctIndex: 0,
          explanation: "Attributes starting with double underscores `__secret` are mangled to `_ClassName__attribute` (`_A__secret`).",
        },
        {
          id: "py-op3",
          prompt: "Which decorator marks a method as operating on the class itself rather than instances?",
          options: ["@staticmethod", "@classmethod", "@property", "@dataclass"],
          correctIndex: 1,
          explanation: "`@classmethod` receives `cls` as first argument, bound to the class type.",
        },
        {
          id: "py-op4",
          prompt: "What module in Python standard library provides Abstract Base Classes?",
          options: ["abc", "oop", "types", "abstract"],
          correctIndex: 0,
          explanation: "The `abc` module provides `ABC` and `@abstractmethod`.",
        },
        {
          id: "py-op5",
          prompt: "What dunder method is invoked when `str(obj)` or `print(obj)` is called?",
          options: ["__repr__", "__str__", "__init__", "__format__"],
          correctIndex: 1,
          explanation: "`__str__` is intended to return a readable string representation for end users.",
        },
        {
          id: "py-op6",
          prompt: "What dunder method is invoked when `a + b` operator is executed on objects?",
          options: ["__plus__", "__add__", "__sum__", "__append__"],
          correctIndex: 1,
          explanation: "The `__add__` magic method overloads the `+` operator.",
        },
        {
          id: "py-op7",
          prompt: "What decorator automatically auto-generates `__init__`, `__repr__`, and `__eq__` methods?",
          options: ["@property", "@dataclass", "@autoclass", "@struct"],
          correctIndex: 1,
          explanation: "`@dataclass` from `dataclasses` auto-generates boilerplates.",
        },
        {
          id: "py-op8",
          prompt: "What function is used to invoke a parent class's method inside a child class?",
          options: ["parent()", "super()", "base()", "this()"],
          correctIndex: 1,
          explanation: "`super()` delegates method calls to a parent or sibling class in the MRO.",
        },
        {
          id: "py-op9",
          prompt: "What is Duck Typing in Python?",
          options: [
            "Compiling Python code into C code",
            "A typing philosophy where an object's suitability is determined by the presence of methods/attributes, not inheritance ('If it walks like a duck...')",
            "Using typing.Any for all parameters",
            "A unit testing framework",
          ],
          correctIndex: 1,
          explanation: "Duck typing focuses on what an object can do (its interface) rather than its explicit class hierarchy.",
        },
        {
          id: "py-op10",
          prompt: "What happens if a child class inherits from an Abstract Base Class but fails to implement an `@abstractmethod`?",
          options: [
            "Child class compiles fine and ignores the method",
            "TypeError is raised when trying to instantiate the child class",
            "Python auto-generates pass body",
            "Runtime warning printed",
          ],
          correctIndex: 1,
          explanation: "Instantiating a subclass that has not overridden all abstract methods raises `TypeError`.",
        },
        {
          id: "py-op11",
          prompt: "What does the `@property` decorator allow you to do?",
          options: [
            "Access a method like a readable attribute (getter)",
            "Make a class read-only",
            "Encrypt class instance variables",
            "Serialize object to JSON",
          ],
          correctIndex: 0,
          explanation: "`@property` turns a method into a getter attribute (`obj.radius` instead of `obj.radius()`).",
        },
        {
          id: "py-op12",
          prompt: "What is Method Resolution Order (MRO)?",
          options: [
            "The order in which methods are written in source code",
            "The deterministic order Python uses to search for methods/attributes in multiple inheritance hierarchies",
            "A tool that sorts class methods alphabetically",
            "The execution stack of recursive functions",
          ],
          correctIndex: 1,
          explanation: "MRO (viewable via `Class.mro()`) dictates how Python resolves attributes in multiple inheritance using the C3 linearization algorithm.",
        },
        {
          id: "py-op13",
          prompt: "What is the difference between `@staticmethod` and `@classmethod`?",
          options: [
            "`@staticmethod` takes `self`; `@classmethod` takes `cls`",
            "`@staticmethod` takes no implicit first parameter; `@classmethod` receives the class (`cls`) as first parameter",
            "They are exact aliases",
            "`@classmethod` can only be called from outside the class",
          ],
          correctIndex: 1,
          explanation: "Static methods act like plain functions inside class namespace; class methods receive the class object as first argument.",
        },
        {
          id: "py-op14",
          prompt: "What is Composition in OOP design?",
          options: [
            "Inheriting from multiple parent classes",
            "Building complex objects by combining simpler objects ('has-a' relationship)",
            "Writing class definitions inside functions",
            "Converting classes to data dictionaries",
          ],
          correctIndex: 1,
          explanation: "Composition models 'has-a' relationships by referencing other class instances as attributes.",
        },
        {
          id: "py-op15",
          prompt: "What magic method controls object deletion or garbage collection cleanup?",
          options: ["__exit__", "__del__", "__destroy__", "__close__"],
          correctIndex: 1,
          explanation: "`__del__` is the destructor method called when an instance is about to be destroyed.",
        },
      ],
    },

    // -------------------------------------------------------------
    // MODULE 6: ERROR & EXCEPTION HANDLING
    // -------------------------------------------------------------
    {
      id: "exceptions",
      number: 6,
      title: "Error & Exception Handling",
      description:
        "Master Syntax Errors vs Runtime Exceptions, try/except/else/finally blocks, raising exceptions, custom exception classes, and exception hierarchy.",
      subtopics: [
        {
          title: "Syntax Errors vs Exceptions",
          explanation:
            "Syntax errors are parsing errors caught before code execution. Exceptions occur during runtime when valid syntax hits unexpected conditions.",
          code: "# Syntax Error (parsing phase):\n# if True print('missing colon')\n\n# Exception (runtime phase):\nresult = 10 / 0  # ZeroDivisionError",
        },
        {
          title: "try / except",
          explanation:
            "Catches and handles runtime exceptions to prevent program crash.",
          code: "try:\n    val = int('invalid')\nexcept ValueError as e:\n    print(f'Handled error: {e}')",
        },
        {
          title: "else & finally",
          explanation:
            "else executes IF no exception occurred in try; finally ALWAYS executes (ideal for cleanup tasks like closing files/db connections).",
          code: "file = None\ntry:\n    file = open('data.txt', 'r')\n    data = file.read()\nexcept FileNotFoundError:\n    print('File missing')\nelse:\n    print('Read successful')\nfinally:\n    if file:\n        file.close()\n    print('Cleanup executed')",
        },
        {
          title: "Raising Exceptions",
          explanation:
            "Use raise statement to trigger built-in or custom exceptions manually.",
          code: "def set_age(age):\n    if age < 0:\n        raise ValueError('Age cannot be negative')\n    return age",
        },
        {
          title: "Custom Exception Classes",
          explanation:
            "Create custom exception types by subclassing Exception (or specific built-in exception classes).",
          code: "class PaymentFailedError(Exception):\n    def __init__(self, amount, reason):\n        super().__init__(f'Payment of ${amount} failed: {reason}')\n        self.amount = amount\n\n# Usage:\nraise PaymentFailedError(100, 'Insufficient funds')",
        },
        {
          title: "Exception Hierarchy",
          explanation:
            "All built-in non-system exceptions inherit from Exception (which inherits from BaseException). Catch specific exceptions first before general ones.",
          code: "try:\n    data = 10 / 0\nexcept ZeroDivisionError:  # Specific first!\n    print('Cannot divide by zero')\nexcept Exception as e:     # Catch-all second\n    print(f'General error: {e}')",
        },
        {
          title: "Context Managers (with statement)",
          explanation:
            "The `with` statement ensures resources are cleaned up automatically using __enter__ and __exit__ dunder methods.",
          code: "# File handling with 'with' guarantees auto-closing\nwith open('output.txt', 'w') as f:\n    f.write('Hello World!')",
        },
        {
          title: "Exception Handling Best Practices",
          explanation:
            "Avoid bare `except:` statements. Keep `try` blocks minimal. Log error tracebacks. Don't swallow exceptions silently without action.",
          code: "import logging\n\n# Recommended pattern\ntry:\n    result = process_data()\nexcept (KeyError, ValueError) as err:\n    logging.error('Processing failed: %s', err)\n    raise",
        },
      ],
      questions: [
        {
          id: "py-ex1",
          prompt: "What is the difference between Syntax Errors and Exceptions?",
          options: [
            "Syntax errors occur at runtime; exceptions occur during parsing",
            "Syntax errors are caught by parser before execution; exceptions occur during program execution",
            "They are identical concepts",
            "Exceptions can never be caught",
          ],
          correctIndex: 1,
          explanation: "Syntax errors prevent code parsing, while exceptions are runtime events during execution.",
        },
        {
          id: "py-ex2",
          prompt: "When does the `else` block execute in a `try/except/else/finally` construct?",
          options: [
            "When an exception occurs in the try block",
            "When NO exception occurs in the try block",
            "Always, regardless of errors",
            "Only if finally block fails",
          ],
          correctIndex: 1,
          explanation: "The `else` block runs only if the `try` block executes without raising any exception.",
        },
        {
          id: "py-ex3",
          prompt: "When does the `finally` block execute?",
          options: [
            "Only when no exception is raised",
            "Only when an unhandled exception occurs",
            "ALWAYS, regardless of whether an exception occurred or was handled",
            "Only if else block runs",
          ],
          correctIndex: 2,
          explanation: "`finally` guarantees execution for resource cleanup under all circumstances.",
        },
        {
          id: "py-ex4",
          prompt: "What base class should user-defined custom exceptions inherit from?",
          options: ["BaseException", "Exception", "Error", "Object"],
          correctIndex: 1,
          explanation: "User-defined custom exceptions should inherit from `Exception`.",
        },
        {
          id: "py-ex5",
          prompt: "Why are bare `except:` statements discouraged in Python?",
          options: [
            "They cause compilation errors",
            "They catch SystemExit and KeyboardInterrupt (Ctrl+C), making programs hard to terminate",
            "They run 10x slower",
            "They delete log files",
          ],
          correctIndex: 1,
          explanation: "Bare `except:` catches BaseException, swallowing control signals like KeyboardInterrupt.",
        },
        {
          id: "py-ex6",
          prompt: "What statement is used to trigger an exception manually in Python?",
          options: ["throw", "raise", "trigger", "emit"],
          correctIndex: 1,
          explanation: "Python uses `raise ExceptionType('message')`.",
        },
        {
          id: "py-ex7",
          prompt: "What dunder methods must an object implement to work with the `with` statement (Context Manager)?",
          options: ["__open__ and __close__", "__enter__ and __exit__", "__start__ and __stop__", "__init__ and __del__"],
          correctIndex: 1,
          explanation: "Context managers require `__enter__` and `__exit__` dunder methods.",
        },
        {
          id: "py-ex8",
          prompt: "What error is raised when trying to divide a number by zero?",
          options: ["DivisionError", "ZeroDivisionError", "ArithmeticError", "MathError"],
          correctIndex: 1,
          explanation: "Python raises `ZeroDivisionError` on division or modulo by zero.",
        },
        {
          id: "py-ex9",
          prompt: "What exception occurs when attempting to access a key that doesn't exist in a dictionary?",
          options: ["IndexError", "KeyError", "AttributeError", "ValueError"],
          correctIndex: 1,
          explanation: "Accessing non-existent dict keys via `dict[key]` raises `KeyError`.",
        },
        {
          id: "py-ex10",
          prompt: "What exception occurs when trying to convert string `'abc'` to integer via `int('abc')`?",
          options: ["TypeError", "ValueError", "ConversionError", "CastError"],
          correctIndex: 1,
          explanation: "`int('abc')` raises `ValueError: invalid literal for int() with base 10`.",
        },
        {
          id: "py-ex11",
          prompt: "What error occurs when accessing an index out of range on a list `[1, 2][5]`?",
          options: ["KeyError", "IndexError", "BoundsError", "OverflowError"],
          correctIndex: 1,
          explanation: "Sequence index out of range raises `IndexError`.",
        },
        {
          id: "py-ex12",
          prompt: "How can you re-raise the currently active exception inside an `except` block?",
          code: "except ValueError:\n    # re-raise error\n    ___",
          options: ["raise", "raise err", "throw", "rethrow"],
          correctIndex: 0,
          explanation: "A bare `raise` statement inside an exception handler re-raises the active exception.",
        },
        {
          id: "py-ex13",
          prompt: "What is Exception Chaining in Python (`raise NewError from original_error`)?",
          options: [
            "Linking multiple try blocks together",
            "Preserving the original exception cause context using the `from` clause",
            "Catching 5 exceptions simultaneously",
            "Creating an exception loop",
          ],
          correctIndex: 1,
          explanation: "`raise NewException() from old_exception` explicitly sets the `__cause__` attribute for debugging.",
        },
        {
          id: "py-ex14",
          prompt: "What built-in exception is raised when an imported module cannot be found?",
          options: ["ModuleError", "ImportError / ModuleNotFoundError", "NotFoundError", "PackageError"],
          correctIndex: 1,
          explanation: "Python raises `ModuleNotFoundError` (subclass of `ImportError`).",
        },
        {
          id: "py-ex15",
          prompt: "What is the primary benefit of using `with open('file.txt') as f:` over manually calling `f.close()`?",
          options: [
            "It reads the file 2x faster",
            "It guarantees file stream closure even if exceptions occur while reading/writing",
            "It auto-compresses the file",
            "It converts text to JSON",
          ],
          correctIndex: 1,
          explanation: "The context manager automatically invokes `__exit__`, closing the file stream reliably.",
        },
      ],
    },
  ],
};
