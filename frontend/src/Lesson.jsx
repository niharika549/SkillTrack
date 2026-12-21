
import { useParams, Link, useNavigate } from 'react-router-dom'
import './Lesson.css'

const lessonContent = {

  // ================= PYTHON BEGINNER =================

  'Introduction to Python': {
    description: 'Python is a beginner-friendly, high-level programming language used in web development, automation, Data Science and Artificial Intelligence.',
    sections: [
      {
        heading: '1. What is Python?',
        content: 'Python is an interpreted, high-level programming language. Its readable syntax makes it easy to learn and use.'
      },
      {
        heading: '2. Features of Python',
        points: [
          'Simple and readable syntax.',
          'Interpreted programming language.',
          'Supports object-oriented programming.',
          'Large collection of libraries.',
          'Cross-platform support.',
          'Used in Data Science, AI and web development.'
        ]
      },
      {
        heading: '3. First Python program',
        code: 'print("Hello, World!")',
        output: 'Hello, World!'
      },
      {
        heading: '4. Python applications',
        points: [
          'Web development using Django and Flask.',
          'Data analysis using Pandas.',
          'Machine Learning using Scikit-learn.',
          'Task automation.',
          'Backend application development.'
        ]
      }
    ]
  },

  'Variables and Data Types': {
    description: 'Variables store data, while data types identify the kind of value stored.',
    sections: [
      {
        heading: '1. Variables',
        content: 'A variable is a named reference to a value. Python creates a variable when you assign a value to it.',
        code: 'name = "Niharika"\nage = 20\nprint(name)\nprint(age)',
        output: 'Niharika\n20'
      },
      {
        heading: '2. Variable naming rules',
        points: [
          'Names can contain letters, digits and underscores.',
          'A name cannot start with a digit.',
          'Spaces are not allowed.',
          'Names are case-sensitive.',
          'Use meaningful variable names.'
        ]
      },
      {
        heading: '3. Python data types',
        points: [
          'int – Whole numbers, such as 10.',
          'float – Decimal numbers, such as 10.5.',
          'str – Text, such as "Hello".',
          'bool – True or False.',
          'list – Ordered, mutable collection.',
          'tuple – Ordered, immutable collection.',
          'set – Collection of unique values.',
          'dict – Key-value pairs.'
        ]
      },
      {
        heading: '4. Checking data types',
        code: 'age = 20\nprice = 99.5\nname = "Niharika"\nactive = True\n\nprint(type(age))\nprint(type(price))\nprint(type(name))\nprint(type(active))',
        output: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>"
      },
      {
        heading: '5. Type conversion',
        code: 'number = "25"\nconverted = int(number)\nprint(converted + 5)',
        output: '30'
      }
    ]
  },

  'Operators': {
    description: 'Operators perform calculations, comparisons and logical operations.',
    sections: [
      {
        heading: '1. Arithmetic operators',
        content: 'Arithmetic operators perform mathematical calculations.',
        code: 'a = 10\nb = 3\n\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a % b)\nprint(a // b)\nprint(a ** b)',
        output: '13\n7\n30\n3.3333333333333335\n1\n3\n1000'
      },
      {
        heading: '2. Comparison operators',
        points: [
          '== Equal to.',
          '!= Not equal to.',
          '> Greater than.',
          '< Less than.',
          '>= Greater than or equal to.',
          '<= Less than or equal to.'
        ],
        code: 'a = 10\nprint(a > 5)\nprint(a == 10)\nprint(a != 5)',
        output: 'True\nTrue\nTrue'
      },
      {
        heading: '3. Logical operators',
        content: 'Logical operators combine or reverse conditions.',
        code: 'age = 20\nprint(age > 18 and age < 30)\nprint(age < 18 or age == 20)\nprint(not age < 18)',
        output: 'True\nTrue\nTrue'
      },
      {
        heading: '4. Assignment and membership operators',
        code: 'x = 10\nx += 5\nprint(x)\n\nfruits = ["apple", "mango"]\nprint("apple" in fruits)',
        output: '15\nTrue'
      }
    ]
  },

  'Input and Output': {
    description: 'Input and output allow a program to receive information and display results.',
    sections: [
      {
        heading: '1. Displaying output',
        content: 'The print() function displays text, values and calculation results.',
        code: 'print("Welcome to SkillTrack")\nprint(10 + 20)',
        output: 'Welcome to SkillTrack\n30'
      },
      {
        heading: '2. Accepting user input',
        content: 'The input() function reads information entered by a user. It returns a string.',
        code: 'name = input("Enter your name: ")\nprint("Hello", name)',
        output: 'Enter your name: Niharika\nHello Niharika'
      },
      {
        heading: '3. Converting input',
        content: 'Use int() for integers and float() for decimal values.',
        code: 'a = int(input("Enter first number: "))\nb = int(input("Enter second number: "))\nprint("Sum:", a + b)',
        output: 'Enter first number: 10\nEnter second number: 20\nSum: 30'
      },
      {
        heading: '4. Formatted output',
        code: 'name = "Niharika"\nmarks = 90\nprint(f"{name} scored {marks} marks")',
        output: 'Niharika scored 90 marks'
      }
    ]
  },

  'Conditional Statements': {
    description: 'Conditional statements allow programs to make decisions based on conditions.',
    sections: [
      {
        heading: '1. The if statement',
        content: 'An if statement executes its block when the given condition is True.',
        code: 'age = 20\nif age >= 18:\n    print("Adult")',
        output: 'Adult'
      },
      {
        heading: '2. if-else statement',
        content: 'The else block executes when the if condition is False.',
        code: 'number = 7\nif number % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
        output: 'Odd'
      },
      {
        heading: '3. if-elif-else',
        content: 'Use elif to check multiple conditions in sequence.',
        code: 'marks = 85\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelse:\n    print("C")',
        output: 'B'
      },
      {
        heading: '4. Nested conditions',
        code: 'age = 20\nhas_id = True\n\nif age >= 18:\n    if has_id:\n        print("Entry allowed")\n    else:\n        print("ID required")',
        output: 'Entry allowed'
      }
    ]
  },

  'Loops': {
    description: 'Loops execute a block of code repeatedly.',
    sections: [
      {
        heading: '1. for loop',
        content: 'A for loop iterates over a sequence such as a list, string or range.',
        code: 'for number in range(1, 6):\n    print(number)',
        output: '1\n2\n3\n4\n5'
      },
      {
        heading: '2. while loop',
        content: 'A while loop repeats as long as its condition remains True.',
        code: 'count = 1\nwhile count <= 3:\n    print(count)\n    count += 1',
        output: '1\n2\n3'
      },
      {
        heading: '3. break statement',
        content: 'break immediately terminates the nearest loop.',
        code: 'for i in range(1, 6):\n    if i == 4:\n        break\n    print(i)',
        output: '1\n2\n3'
      },
      {
        heading: '4. continue statement',
        content: 'continue skips the current iteration and moves to the next one.',
        code: 'for i in range(1, 5):\n    if i == 3:\n        continue\n    print(i)',
        output: '1\n2\n4'
      },
      {
        heading: '5. Nested loops',
        code: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, j)',
        output: '1 1\n1 2\n2 1\n2 2'
      }
    ]
  },

  'Strings': {
    description: 'Strings are sequences of characters used to represent text.',
    sections: [
      {
        heading: '1. Creating strings',
        code: 'name = "Niharika"\nmessage = \'Hello\'\nprint(name)\nprint(message)',
        output: 'Niharika\nHello'
      },
      {
        heading: '2. Indexing and slicing',
        code: 'text = "Python"\nprint(text[0])\nprint(text[-1])\nprint(text[0:3])',
        output: 'P\nn\nPyt'
      },
      {
        heading: '3. String methods',
        code: 'text = " skilltrack "\nprint(text.strip())\nprint(text.upper())\nprint(text.title())\nprint(text.replace("skilltrack", "Python"))',
        output: 'skilltrack\n SKILLTRACK \n Skilltrack \n Python '
      },
      {
        heading: '4. String formatting',
        code: 'name = "Anu"\nmarks = 95\nprint(f"{name} scored {marks}")',
        output: 'Anu scored 95'
      },
      {
        heading: '5. Checking strings',
        code: 'text = "Python123"\nprint(text.startswith("Python"))\nprint(text.isalnum())\nprint(len(text))',
        output: 'True\nTrue\n9'
      }
    ]
  },

  'Lists and Tuples': {
    description: 'Lists and tuples store multiple values in a single variable.',
    sections: [
      {
        heading: '1. Creating a list',
        content: 'A list is ordered and mutable, meaning its elements can be changed.',
        code: 'fruits = ["apple", "banana", "mango"]\nprint(fruits)\nfruits.append("orange")\nprint(fruits)',
        output: "['apple', 'banana', 'mango']\n['apple', 'banana', 'mango', 'orange']"
      },
      {
        heading: '2. List operations',
        code: 'numbers = [10, 20, 30]\nnumbers.insert(1, 15)\nnumbers.remove(30)\nprint(numbers)\nprint(len(numbers))',
        output: '[10, 15, 20]\n3'
      },
      {
        heading: '3. List indexing and slicing',
        code: 'numbers = [10, 20, 30, 40]\nprint(numbers[0])\nprint(numbers[1:3])',
        output: '10\n[20, 30]'
      },
      {
        heading: '4. Creating a tuple',
        content: 'A tuple is ordered and immutable. Its elements cannot be reassigned.',
        code: 'colors = ("red", "blue", "green")\nprint(colors)\nprint(colors[0])',
        output: "('red', 'blue', 'green')\nred"
      },
      {
        heading: '5. List vs tuple',
        points: [
          'Lists use square brackets [].',
          'Tuples use parentheses ().',
          'Lists are mutable.',
          'Tuples are immutable.',
          'Both support indexing and slicing.'
        ]
      }
    ]
  },

  'Functions': {
    description: 'Functions are reusable blocks of code that perform specific tasks.',
    sections: [
      {
        heading: '1. Defining a function',
        content: 'Use the def keyword to create a function.',
        code: 'def greet():\n    print("Hello, Niharika!")\n\ngreet()',
        output: 'Hello, Niharika!'
      },
      {
        heading: '2. Parameters and arguments',
        content: 'Parameters are variables in a function definition. Arguments are the actual values passed when calling it.',
        code: 'def greet(name):\n    print("Hello", name)\n\ngreet("Niharika")',
        output: 'Hello Niharika'
      },
      {
        heading: '3. Return statement',
        content: 'return sends a value back to the caller.',
        code: 'def add(a, b):\n    return a + b\n\nprint(add(10, 20))',
        output: '30'
      },
      {
        heading: '4. Default arguments',
        code: 'def greet(name="Student"):\n    print("Hello", name)\n\ngreet()\ngreet("Anu")',
        output: 'Hello Student\nHello Anu'
      },
      {
        heading: '5. Lambda functions',
        content: 'A lambda is a small anonymous function written as a single expression.',
        code: 'square = lambda x: x * x\nprint(square(5))',
        output: '25'
      }
    ]
  },

  // ================= PYTHON INTERMEDIATE =================

  'Dictionaries and Sets': {
    description: 'Dictionaries store key-value pairs, while sets store unique values.',
    sections: [
      {
        heading: '1. Creating a dictionary',
        content: 'A dictionary stores information using keys and values.',
        code: 'student = {"name": "Anu", "marks": 90}\nprint(student["name"])\nprint(student["marks"])',
        output: 'Anu\n90'
      },
      {
        heading: '2. Dictionary methods',
        code: 'student = {"name": "Ravi", "marks": 85}\nstudent["age"] = 20\nstudent.update({"marks": 95})\nprint(student)\nprint(student.keys())',
        output: "{'name': 'Ravi', 'marks': 95, 'age': 20}\ndict_keys(['name', 'marks', 'age'])"
      },
      {
        heading: '3. Creating a set',
        content: 'A set is an unordered collection that does not contain duplicate values.',
        code: 'numbers = {1, 2, 2, 3, 4}\nprint(numbers)\nprint(len(numbers))',
        output: '{1, 2, 3, 4}\n4'
      },
      {
        heading: '4. Set operations',
        code: 'a = {1, 2, 3}\nb = {3, 4, 5}\nprint(a | b)\nprint(a & b)\nprint(a - b)',
        output: '{1, 2, 3, 4, 5}\n{3}\n{1, 2}'
      }
    ]
  },

  'List Comprehensions': {
    description: 'List comprehensions provide a short way to create lists using an expression and an iterable.',
    sections: [
      {
        heading: '1. What is list comprehension?',
        content: 'It creates a new list in a single readable expression.',
        code: 'squares = [x * x for x in range(1, 6)]\nprint(squares)',
        output: '[1, 4, 9, 16, 25]'
      },
      {
        heading: '2. List comprehension with condition',
        code: 'even = [x for x in range(1, 11) if x % 2 == 0]\nprint(even)',
        output: '[2, 4, 6, 8, 10]'
      },
      {
        heading: '3. Transforming strings',
        code: 'names = ["anu", "ravi", "sita"]\nupper_names = [name.upper() for name in names]\nprint(upper_names)',
        output: "['ANU', 'RAVI', 'SITA']"
      },
      {
        heading: '4. Advantages',
        points: [
          'Reduces repetitive code.',
          'Creates lists in a readable way.',
          'Supports conditions and transformations.',
          'Can replace simple loops.'
        ]
      }
    ]
  },

  'File Handling': {
    description: 'File handling allows Python programs to create, read, write and manage files.',
    sections: [
      {
        heading: '1. Opening a file',
        content: 'The open() function opens a file. Common modes are r for reading, w for writing, a for appending and x for exclusive creation.',
        code: 'file = open("sample.txt", "w")\nfile.write("Welcome to Python")\nfile.close()'
      },
      {
        heading: '2. Reading a file',
        code: 'with open("sample.txt", "r") as file:\n    content = file.read()\n    print(content)',
        output: 'Welcome to Python'
      },
      {
        heading: '3. Writing and appending',
        code: 'with open("sample.txt", "w") as file:\n    file.write("First line")\n\nwith open("sample.txt", "a") as file:\n    file.write("\\nSecond line")',
        output: 'File contains:\nFirst line\nSecond line'
      },
      {
        heading: '4. Using with statement',
        points: [
          'Automatically closes the file.',
          'Reduces resource management errors.',
          'Works with supported file objects.',
          'Recommended for normal file operations.'
        ]
      }
    ]
  },

  'Exception Handling': {
    description: 'Exception handling allows programs to respond to runtime errors without crashing unexpectedly.',
    sections: [
      {
        heading: '1. What is an exception?',
        content: 'An exception is an error detected while a program is running, such as dividing by zero.',
        code: 'print(10 / 0)',
        output: 'ZeroDivisionError'
      },
      {
        heading: '2. try and except',
        code: 'try:\n    number = int("abc")\nexcept ValueError:\n    print("Please enter a valid number")',
        output: 'Please enter a valid number'
      },
      {
        heading: '3. else and finally',
        content: 'else executes when no exception occurs. finally executes whether an exception occurs or not.',
        code: 'try:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")\nelse:\n    print(result)\nfinally:\n    print("Program finished")',
        output: '5.0\nProgram finished'
      },
      {
        heading: '4. Raising exceptions',
        code: 'age = -2\nif age < 0:\n    raise ValueError("Age cannot be negative")'
      },
      {
        heading: '5. Best practices',
        points: [
          'Catch specific exceptions.',
          'Avoid empty except blocks.',
          'Display useful error messages.',
          'Use finally for cleanup when required.'
        ]
      }
    ]
  },

  'Modules and Packages': {
    description: 'Modules and packages help organise reusable Python code.',
    sections: [
      {
        heading: '1. What is a module?',
        content: 'A module is a Python file containing reusable functions, variables or classes.',
        code: 'import math\nprint(math.sqrt(25))\nprint(math.pi)',
        output: '5.0\n3.141592653589793'
      },
      {
        heading: '2. Importing specific functions',
        code: 'from math import factorial\nprint(factorial(5))',
        output: '120'
      },
      {
        heading: '3. Creating your own module',
        content: 'Create a file named calculator.py containing an add() function. Import it into another Python file.',
        code: '# calculator.py\ndef add(a, b):\n    return a + b\n\n# main.py\nimport calculator\nprint(calculator.add(10, 20))',
        output: '30'
      },
      {
        heading: '4. What is a package?',
        content: 'A package organises related modules in a directory. Python packages commonly use an __init__.py file.'
      },
      {
        heading: '5. Installing packages',
        code: 'pip install pandas\n\n# Use the installed package\nimport pandas as pd'
      }
    ]
  },

  'Object-Oriented Programming': {
    description: 'Object-Oriented Programming organises programs using classes and objects.',
    sections: [
      {
        heading: '1. Classes and objects',
        content: 'A class is a blueprint. An object is an instance created from that class.',
        code: 'class Student:\n    def display(self):\n        print("Hello Student")\n\ns1 = Student()\ns1.display()',
        output: 'Hello Student'
      },
      {
        heading: '2. Constructor',
        content: 'The __init__() method initialises an object when it is created.',
        code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\ns1 = Student("Niharika")\nprint(s1.name)',
        output: 'Niharika'
      },
      {
        heading: '3. Inheritance',
        content: 'Inheritance allows one class to reuse and extend another class.',
        code: 'class Animal:\n    def speak(self):\n        print("Animal sound")\n\nclass Dog(Animal):\n    pass\n\nDog().speak()',
        output: 'Animal sound'
      },
      {
        heading: '4. Encapsulation',
        content: 'Encapsulation groups data and methods inside a class. Naming conventions such as a leading underscore indicate non-public attributes.',
        code: 'class Bank:\n    def __init__(self):\n        self._balance = 1000\n\naccount = Bank()\nprint(account._balance)',
        output: '1000'
      },
      {
        heading: '5. Polymorphism',
        content: 'Polymorphism allows different objects to respond to the same method name in their own way.',
        code: 'class Dog:\n    def sound(self):\n        print("Bark")\n\nclass Cat:\n    def sound(self):\n        print("Meow")\n\nfor animal in [Dog(), Cat()]:\n    animal.sound()',
        output: 'Bark\nMeow'
      }
    ]
  },

  // ================= PYTHON ADVANCED =================

  'Decorators': {
    description: 'Decorators modify or extend the behaviour of functions without changing their original code.',
    sections: [
      {
        heading: '1. What is a decorator?',
        content: 'A decorator is a callable that takes another function and returns a function or another callable.',
        code: 'def decorator(func):\n    def wrapper():\n        print("Before function")\n        func()\n        print("After function")\n    return wrapper\n\n@decorator\ndef greet():\n    print("Hello")\n\ngreet()',
        output: 'Before function\nHello\nAfter function'
      },
      {
        heading: '2. Decorators with arguments',
        code: 'def repeat(func):\n    def wrapper(name):\n        func(name)\n        func(name)\n    return wrapper\n\n@repeat\ndef greet(name):\n    print("Hello", name)\n\ngreet("Anu")',
        output: 'Hello Anu\nHello Anu'
      },
      {
        heading: '3. Common applications',
        points: [
          'Logging function calls.',
          'Measuring execution time.',
          'Authentication and access control.',
          'Caching results.',
          'Input validation.'
        ]
      }
    ]
  },

  'Generators': {
    description: 'Generators produce values one at a time, helping process sequences without storing every result in memory.',
    sections: [
      {
        heading: '1. What is a generator?',
        content: 'A generator function uses yield to produce values. Each iteration resumes execution from where it paused.',
        code: 'def numbers():\n    yield 1\n    yield 2\n    yield 3\n\nfor n in numbers():\n    print(n)',
        output: '1\n2\n3'
      },
      {
        heading: '2. yield vs return',
        points: [
          'return ends a function call.',
          'yield produces a value and pauses a generator.',
          'A generator can resume on the next iteration.',
          'Generators are useful for large data streams.'
        ]
      },
      {
        heading: '3. Generator expression',
        code: 'squares = (x * x for x in range(1, 4))\nprint(list(squares))',
        output: '[1, 4, 9]'
      },
      {
        heading: '4. Practical use',
        content: 'Generators can process large files line by line instead of loading the entire file into memory.'
      }
    ]
  },

  'Iterators': {
    description: 'Iterators provide a way to access collection elements one at a time.',
    sections: [
      {
        heading: '1. Iterable and iterator',
        content: 'An iterable can provide an iterator. An iterator produces the next value when next() is called.',
        code: 'numbers = [10, 20, 30]\niterator = iter(numbers)\n\nprint(next(iterator))\nprint(next(iterator))\nprint(next(iterator))',
        output: '10\n20\n30'
      },
      {
        heading: '2. The iterator protocol',
        points: [
          '__iter__() returns an iterator.',
          '__next__() returns the next value.',
          'StopIteration signals that no more values remain.'
        ]
      },
      {
        heading: '3. Iterating through a string',
        code: 'text = "ABC"\nfor letter in text:\n    print(letter)',
        output: 'A\nB\nC'
      },
      {
        heading: '4. Custom iterators',
        content: 'A custom iterator is a class that implements __iter__() and __next__().'
      }
    ]
  },

  'Regular Expressions': {
    description: 'Regular expressions are patterns used to search, validate and extract text.',
    sections: [
      {
        heading: '1. What is regex?',
        content: 'Python provides the re module for working with regular expressions.',
        code: 'import re\ntext = "My number is 9876543210"\nresult = re.search(r"\\d{10}", text)\nprint(result.group())',
        output: '9876543210'
      },
      {
        heading: '2. Common regex symbols',
        points: [
          '\\d – A digit.',
          '\\w – A word character.',
          '\\s – Whitespace.',
          '. – Any character except a newline by default.',
          '^ – Beginning of a string.',
          '$ – End of a string.',
          '+ – One or more repetitions.',
          '* – Zero or more repetitions.'
        ]
      },
      {
        heading: '3. Finding multiple matches',
        code: 'import re\ntext = "Marks: 80, 90, 95"\nprint(re.findall(r"\\d+", text))',
        output: "['80', '90', '95']"
      },
      {
        heading: '4. Replacing text',
        code: 'import re\ntext = "Python is easy"\nprint(re.sub("easy", "powerful", text))',
        output: 'Python is powerful'
      },
      {
        heading: '5. Applications',
        points: [
          'Email format validation.',
          'Extracting phone numbers.',
          'Searching text patterns.',
          'Cleaning text data.'
        ]
      }
    ]
  },

  'Working with APIs': {
    description: 'APIs allow Python applications to communicate with external services.',
    sections: [
      {
        heading: '1. What is an API?',
        content: 'An Application Programming Interface defines how software systems communicate. Web APIs commonly exchange JSON data over HTTP.'
      },
      {
        heading: '2. HTTP methods',
        points: [
          'GET – Retrieve information.',
          'POST – Submit or create information.',
          'PUT – Replace a resource.',
          'PATCH – Partially update a resource.',
          'DELETE – Remove a resource.'
        ]
      },
      {
        heading: '3. Sending a GET request',
        content: 'The requests library can send HTTP requests. Install it using pip install requests.',
        code: 'import requests\n\nresponse = requests.get("https://jsonplaceholder.typicode.com/posts/1")\nprint(response.status_code)\nprint(response.json()["title"])',
        output: '200\nsunt aut facere repellat provident occaecati excepturi optio reprehenderit'
      },
      {
        heading: '4. Handling API responses',
        code: 'import requests\n\nresponse = requests.get("https://jsonplaceholder.typicode.com/posts/1")\nif response.ok:\n    data = response.json()\n    print(data["id"])\nelse:\n    print("Request failed")',
        output: '1'
      },
      {
        heading: '5. API best practices',
        points: [
          'Check HTTP status codes.',
          'Handle connection errors and timeouts.',
          'Protect API keys and passwords.',
          'Validate received data.',
          'Respect API usage limits.'
        ]
      }
    ]
  },

  'Python Projects': {
    description: 'Apply Python concepts by building small practical applications.',
    sections: [
      {
        heading: '1. Student marks calculator',
        content: 'Accept marks, calculate the average and display a result.',
        code: 'marks = [80, 90, 85]\naverage = sum(marks) / len(marks)\nprint("Average:", average)',
        output: 'Average: 85.0'
      },
      {
        heading: '2. To-do list',
        content: 'Store tasks in a list and allow users to add or remove tasks.',
        code: 'tasks = ["Study Python", "Practise SQL"]\ntasks.append("Build a project")\nprint(tasks)',
        output: "['Study Python', 'Practise SQL', 'Build a project']"
      },
      {
        heading: '3. Number guessing game',
        code: 'secret = 7\nguess = 7\n\nif guess == secret:\n    print("Correct guess!")\nelse:\n    print("Try again")',
        output: 'Correct guess!'
      },
      {
        heading: '4. Further project ideas',
        points: [
          'Expense tracker.',
          'Contact management system.',
          'Quiz application.',
          'Weather application using an API.',
          'Student management system using files.'
        ]
      }
    ]
  },

  // ================= SQL BEGINNER =================

  'Introduction to Databases': {
    description: 'Databases organise information so that it can be stored, searched and managed efficiently.',
    sections: [
      {
        heading: '1. What is a database?',
        content: 'A database is an organised collection of related information. A college database can store student names, roll numbers and marks.'
      },
      {
        heading: '2. What is a table?',
        content: 'A table stores information in rows and columns. Each row represents a record, and each column represents an attribute.'
      },
      {
        heading: '3. Relational databases',
        points: [
          'Store information in related tables.',
          'Use primary keys to identify records.',
          'Use foreign keys to connect tables.',
          'Examples include MySQL, PostgreSQL and SQLite.'
        ]
      },
      {
        heading: '4. Example student table',
        code: 'Students\n+----+--------+-------+\n| id | name   | marks |\n+----+--------+-------+\n| 1  | Anu    | 90    |\n| 2  | Ravi   | 85    |\n+----+--------+-------+'
      },
      {
        heading: '5. Database operations',
        points: [
          'Create a database.',
          'Create tables.',
          'Insert records.',
          'Retrieve records.',
          'Update and delete records.'
        ]
      }
    ]
  },

  'SELECT Statement': {
    description: 'The SELECT statement retrieves information from database tables.',
    sections: [
      {
        heading: '1. Selecting all columns',
        code: 'SELECT * FROM Students;',
        output: 'Returns every column and row from Students.'
      },
      {
        heading: '2. Selecting specific columns',
        code: 'SELECT name, marks FROM Students;',
        output: 'Returns only the name and marks columns.'
      },
      {
        heading: '3. Column aliases',
        content: 'Aliases provide temporary, readable names for columns in query results.',
        code: 'SELECT name AS student_name,\n       marks AS total_marks\nFROM Students;',
        output: 'Displays columns named student_name and total_marks.'
      },
      {
        heading: '4. Calculated columns',
        code: 'SELECT name, marks + 5 AS updated_marks\nFROM Students;',
        output: 'Displays each name with marks increased by 5.'
      }
    ]
  },

  'WHERE Clause': {
    description: 'The WHERE clause filters records according to specified conditions.',
    sections: [
      {
        heading: '1. Basic filtering',
        code: 'SELECT * FROM Students\nWHERE marks > 80;',
        output: 'Returns students whose marks are greater than 80.'
      },
      {
        heading: '2. Multiple conditions',
        code: 'SELECT * FROM Students\nWHERE marks >= 80 AND age > 18;',
        output: 'Returns records satisfying both conditions.'
      },
      {
        heading: '3. OR and NOT',
        code: 'SELECT * FROM Students\nWHERE city = \'Guntur\' OR city = \'Vijayawada\';',
        output: 'Returns students from either city.'
      },
      {
        heading: '4. BETWEEN, IN and LIKE',
        code: 'SELECT * FROM Students\nWHERE marks BETWEEN 70 AND 90;\n\nSELECT * FROM Students\nWHERE city IN (\'Guntur\', \'Hyderabad\');\n\nSELECT * FROM Students\nWHERE name LIKE \'A%\';',
        output: 'Filters by ranges, a list of values and matching text patterns.'
      },
      {
        heading: '5. NULL values',
        code: 'SELECT * FROM Students\nWHERE marks IS NULL;',
        output: 'Returns records where marks have no value.'
      }
    ]
  },

  'ORDER BY': {
    description: 'ORDER BY sorts query results using one or more columns.',
    sections: [
      {
        heading: '1. Ascending order',
        code: 'SELECT * FROM Students\nORDER BY marks ASC;',
        output: 'Displays students from lowest to highest marks.'
      },
      {
        heading: '2. Descending order',
        code: 'SELECT * FROM Students\nORDER BY marks DESC;',
        output: 'Displays students from highest to lowest marks.'
      },
      {
        heading: '3. Sorting multiple columns',
        code: 'SELECT * FROM Students\nORDER BY city ASC, marks DESC;',
        output: 'Sorts by city first and marks within each city.'
      },
      {
        heading: '4. Practical use',
        points: [
          'Find the highest scoring students.',
          'Sort products by price.',
          'Arrange employees by joining date.',
          'Create organised reports.'
        ]
      }
    ]
  },

  'DISTINCT': {
    description: 'DISTINCT removes duplicate rows from query results.',
    sections: [
      {
        heading: '1. Removing duplicates',
        code: 'SELECT DISTINCT city\nFROM Students;',
        output: 'Returns each city only once.'
      },
      {
        heading: '2. Multiple columns',
        code: 'SELECT DISTINCT city, department\nFROM Students;',
        output: 'Returns unique city and department combinations.'
      },
      {
        heading: '3. DISTINCT vs ALL',
        points: [
          'DISTINCT removes duplicate result rows.',
          'ALL retains duplicates and is the default for many SELECT queries.',
          'DISTINCT can be applied to combinations of selected columns.'
        ]
      }
    ]
  },

  'INSERT, UPDATE and DELETE': {
    description: 'These SQL commands add, modify and remove records in database tables.',
    sections: [
      {
        heading: '1. INSERT statement',
        content: 'INSERT adds new records to a table.',
        code: 'INSERT INTO Students (id, name, marks)\nVALUES (3, \'Sita\', 92);',
        output: 'One new student record is inserted.'
      },
      {
        heading: '2. UPDATE statement',
        content: 'UPDATE changes existing records. Always check the WHERE condition carefully.',
        code: 'UPDATE Students\nSET marks = 95\nWHERE id = 3;',
        output: 'Updates the marks of student with id 3.'
      },
      {
        heading: '3. DELETE statement',
        content: 'DELETE removes selected records from a table.',
        code: 'DELETE FROM Students\nWHERE id = 3;',
        output: 'Removes the student record with id 3.'
      },
      {
        heading: '4. Important safety rule',
        points: [
          'Use WHERE when modifying selected records.',
          'Without WHERE, UPDATE can affect every row.',
          'Without WHERE, DELETE can remove every row.',
          'Use transactions when appropriate.'
        ]
      }
    ]
  },

  // ================= SQL INTERMEDIATE =================

  'Aggregate Functions': {
    description: 'Aggregate functions calculate a single result from multiple records.',
    sections: [
      {
        heading: '1. Common aggregate functions',
        points: [
          'COUNT() – Counts rows or non-NULL values.',
          'SUM() – Calculates the total.',
          'AVG() – Calculates the average.',
          'MIN() – Finds the smallest value.',
          'MAX() – Finds the largest value.'
        ]
      },
      {
        heading: '2. Aggregate example',
        code: 'SELECT COUNT(*) AS total_students,\n       AVG(marks) AS average_marks,\n       MAX(marks) AS highest_marks,\n       MIN(marks) AS lowest_marks\nFROM Students;',
        output: 'Returns student count, average, highest and lowest marks.'
      },
      {
        heading: '3. Aggregate with WHERE',
        code: 'SELECT AVG(marks)\nFROM Students\nWHERE city = \'Guntur\';',
        output: 'Calculates average marks for students from Guntur.'
      },
      {
        heading: '4. Important concept',
        content: 'Most aggregate functions ignore NULL values. COUNT(*) counts rows, including rows containing NULL values.'
      }
    ]
  },

  'GROUP BY': {
    description: 'GROUP BY combines rows with matching values so aggregate calculations can be performed for each group.',
    sections: [
      {
        heading: '1. Grouping records',
        code: 'SELECT city, COUNT(*) AS total_students\nFROM Students\nGROUP BY city;',
        output: 'Displays the number of students in each city.'
      },
      {
        heading: '2. Group with average',
        code: 'SELECT department, AVG(salary) AS average_salary\nFROM Employees\nGROUP BY department;',
        output: 'Displays the average salary for each department.'
      },
      {
        heading: '3. Grouping by multiple columns',
        code: 'SELECT city, department, COUNT(*)\nFROM Students\nGROUP BY city, department;',
        output: 'Counts students for each city and department combination.'
      },
      {
        heading: '4. Important rules',
        points: [
          'GROUP BY creates groups of matching values.',
          'Aggregate functions calculate values for each group.',
          'Selected non-aggregated columns generally need to be grouped.',
          'Use HAVING to filter grouped results.'
        ]
      }
    ]
  },

  'HAVING': {
    description: 'HAVING filters groups after GROUP BY has formed them.',
    sections: [
      {
        heading: '1. WHERE vs HAVING',
        points: [
          'WHERE filters individual rows before grouping.',
          'HAVING filters groups after grouping.',
          'HAVING is commonly used with aggregate functions.'
        ]
      },
      {
        heading: '2. Basic HAVING example',
        code: 'SELECT city, COUNT(*) AS total\nFROM Students\nGROUP BY city\nHAVING COUNT(*) > 5;',
        output: 'Returns cities having more than five students.'
      },
      {
        heading: '3. Combining WHERE and HAVING',
        code: 'SELECT department, AVG(salary) AS average_salary\nFROM Employees\nWHERE salary > 20000\nGROUP BY department\nHAVING AVG(salary) > 30000;',
        output: 'Filters employees first, then returns departments with average salary above 30000.'
      }
    ]
  },

  'Joins': {
    description: 'Joins combine related information from multiple tables.',
    sections: [
      {
        heading: '1. INNER JOIN',
        content: 'Returns rows with matching values in both tables.',
        code: 'SELECT Students.name, Departments.department_name\nFROM Students\nINNER JOIN Departments\nON Students.department_id = Departments.id;',
        output: 'Returns students with matching departments.'
      },
      {
        heading: '2. LEFT JOIN',
        content: 'Returns all rows from the left table and matching rows from the right table. Missing matches appear as NULL.',
        code: 'SELECT Students.name, Departments.department_name\nFROM Students\nLEFT JOIN Departments\nON Students.department_id = Departments.id;',
        output: 'Returns every student, including those without a matching department.'
      },
      {
        heading: '3. RIGHT JOIN',
        content: 'Returns all rows from the right table and matching rows from the left table. Support depends on the database system.',
        code: 'SELECT Students.name, Departments.department_name\nFROM Students\nRIGHT JOIN Departments\nON Students.department_id = Departments.id;',
        output: 'Returns every department, including departments without students.'
      },
      {
        heading: '4. FULL OUTER JOIN',
        content: 'Returns matching and non-matching rows from both tables. Some database systems require a UNION-based alternative.',
        code: 'SELECT Students.name, Departments.department_name\nFROM Students\nFULL OUTER JOIN Departments\nON Students.department_id = Departments.id;',
        output: 'Returns all students and departments, matching where possible.'
      },
      {
        heading: '5. CROSS JOIN',
        code: 'SELECT Students.name, Courses.course_name\nFROM Students\nCROSS JOIN Courses;',
        output: 'Returns every possible student and course combination.'
      },
      {
        heading: '6. Self join',
        code: 'SELECT A.name AS employee,\n       B.name AS manager\nFROM Employees A\nLEFT JOIN Employees B\nON A.manager_id = B.id;',
        output: 'Displays employees and their managers.'
      }
    ]
  },

  'Subqueries': {
    description: 'A subquery is a query nested inside another SQL query.',
    sections: [
      {
        heading: '1. Single-row subquery',
        code: 'SELECT name, marks\nFROM Students\nWHERE marks > (SELECT AVG(marks) FROM Students);',
        output: 'Returns students scoring above the overall average.'
      },
      {
        heading: '2. Multiple-row subquery',
        code: 'SELECT name\nFROM Students\nWHERE department_id IN (\n    SELECT id FROM Departments\n    WHERE location = \'Guntur\'\n);',
        output: 'Returns students belonging to departments located in Guntur.'
      },
      {
        heading: '3. Correlated subquery',
        content: 'A correlated subquery refers to the current row of the outer query.',
        code: 'SELECT e.name, e.salary\nFROM Employees e\nWHERE e.salary > (\n    SELECT AVG(e2.salary)\n    FROM Employees e2\n    WHERE e2.department_id = e.department_id\n);',
        output: 'Returns employees earning above their department average.'
      },
      {
        heading: '4. Common uses',
        points: [
          'Comparing values with averages.',
          'Checking whether matching records exist.',
          'Filtering using another query.',
          'Calculating values for each group.'
        ]
      }
    ]
  },

  'Constraints': {
    description: 'Constraints enforce rules on data stored in database tables.',
    sections: [
      {
        heading: '1. NOT NULL',
        content: 'Prevents a column from storing NULL values.',
        code: 'CREATE TABLE Students (\n    id INT,\n    name VARCHAR(100) NOT NULL\n);'
      },
      {
        heading: '2. UNIQUE',
        content: 'Ensures that values in a column or column combination are unique.',
        code: 'CREATE TABLE Users (\n    email VARCHAR(100) UNIQUE\n);'
      },
      {
        heading: '3. PRIMARY KEY',
        content: 'Uniquely identifies each record. A primary key cannot contain NULL values.',
        code: 'CREATE TABLE Students (\n    id INT PRIMARY KEY,\n    name VARCHAR(100)\n);'
      },
      {
        heading: '4. FOREIGN KEY',
        content: 'Creates a relationship with a key in another table.',
        code: 'CREATE TABLE Enrollments (\n    student_id INT,\n    FOREIGN KEY (student_id) REFERENCES Students(id)\n);'
      },
      {
        heading: '5. CHECK and DEFAULT',
        code: 'CREATE TABLE Products (\n    price DECIMAL(10,2) CHECK (price >= 0),\n    status VARCHAR(20) DEFAULT \'Available\'\n);'
      }
    ]
  },

  'Views': {
    description: 'A view is a saved query that presents data from one or more tables.',
    sections: [
      {
        heading: '1. Creating a view',
        code: 'CREATE VIEW TopStudents AS\nSELECT name, marks\nFROM Students\nWHERE marks >= 80;',
        output: 'Creates a view named TopStudents.'
      },
      {
        heading: '2. Querying a view',
        code: 'SELECT * FROM TopStudents;',
        output: 'Displays the records returned by the view query.'
      },
      {
        heading: '3. Updating a view definition',
        content: 'The syntax for replacing a view differs between database systems. Some support CREATE OR REPLACE VIEW.',
        code: 'CREATE OR REPLACE VIEW TopStudents AS\nSELECT name, marks\nFROM Students\nWHERE marks >= 90;'
      },
      {
        heading: '4. Advantages of views',
        points: [
          'Simplify complex queries.',
          'Hide selected columns from users.',
          'Provide reusable query definitions.',
          'Help organise access to data.'
        ]
      }
    ]
  },

  // ================= SQL ADVANCED =================

  'Window Functions': {
    description: 'Window functions calculate results across related rows without combining them into a single grouped row.',
    sections: [
      {
        heading: '1. What is a window function?',
        content: 'A window function performs calculations over a set of rows related to the current row.'
      },
      {
        heading: '2. ROW_NUMBER',
        code: 'SELECT name, marks,\n       ROW_NUMBER() OVER (ORDER BY marks DESC) AS row_num\nFROM Students;',
        output: 'Assigns a unique sequential number to each row.'
      },
      {
        heading: '3. RANK and DENSE_RANK',
        code: 'SELECT name, marks,\n       RANK() OVER (ORDER BY marks DESC) AS rank_no,\n       DENSE_RANK() OVER (ORDER BY marks DESC) AS dense_rank_no\nFROM Students;',
        output: 'Calculates ranking values. RANK leaves gaps after ties; DENSE_RANK does not.'
      },
      {
        heading: '4. PARTITION BY',
        code: 'SELECT name, department_id, salary,\n       RANK() OVER (\n           PARTITION BY department_id\n           ORDER BY salary DESC\n       ) AS department_rank\nFROM Employees;',
        output: 'Ranks employees separately within each department.'
      },
      {
        heading: '5. Running totals',
        code: 'SELECT order_date, amount,\n       SUM(amount) OVER (\n           ORDER BY order_date\n           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS running_total\nFROM Orders;',
        output: 'Calculates a running total of order amounts.'
      }
    ]
  },

  'CTEs': {
    description: 'Common Table Expressions make complex SQL queries easier to read and organise.',
    sections: [
      {
        heading: '1. What is a CTE?',
        content: 'A CTE is a named temporary result set defined using the WITH keyword and used by a following statement.',
        code: 'WITH HighScorers AS (\n    SELECT * FROM Students\n    WHERE marks >= 80\n)\nSELECT * FROM HighScorers;',
        output: 'Returns students scoring at least 80.'
      },
      {
        heading: '2. Multiple CTEs',
        code: 'WITH StudentCount AS (\n    SELECT department_id, COUNT(*) AS total\n    FROM Students\n    GROUP BY department_id\n),\nHighCount AS (\n    SELECT * FROM StudentCount WHERE total > 5\n)\nSELECT * FROM HighCount;',
        output: 'Returns departments having more than five students.'
      },
      {
        heading: '3. Recursive CTE',
        content: 'A recursive CTE refers to itself and is useful for hierarchical or sequential data. Exact syntax varies by database.',
        code: 'WITH RECURSIVE Numbers(n) AS (\n    SELECT 1\n    UNION ALL\n    SELECT n + 1 FROM Numbers WHERE n < 5\n)\nSELECT * FROM Numbers;',
        output: '1\n2\n3\n4\n5'
      },
      {
        heading: '4. Benefits',
        points: [
          'Improves query readability.',
          'Breaks complex logic into steps.',
          'Supports recursive queries.',
          'Can be referenced by the main query.'
        ]
      }
    ]
  },

  'Stored Procedures': {
    description: 'Stored procedures are saved database programs that can perform reusable operations.',
    sections: [
      {
        heading: '1. What is a stored procedure?',
        content: 'A stored procedure is a named collection of SQL statements stored in a database.'
      },
      {
        heading: '2. MySQL procedure example',
        content: 'Stored procedure syntax differs across database systems. This example uses MySQL.',
        code: 'DELIMITER //\nCREATE PROCEDURE GetStudents()\nBEGIN\n    SELECT * FROM Students;\nEND //\nDELIMITER ;'
      },
      {
        heading: '3. Calling a procedure',
        code: 'CALL GetStudents();',
        output: 'Executes the procedure and returns student records.'
      },
      {
        heading: '4. Advantages',
        points: [
          'Encourages reusable database logic.',
          'Can reduce repeated query code.',
          'Can manage multi-step operations.',
          'Supports database-side processing.'
        ]
      }
    ]
  },

  'Indexes': {
    description: 'Indexes help databases find records more efficiently.',
    sections: [
      {
        heading: '1. What is an index?',
        content: 'An index is a data structure maintained by the database to speed up certain data retrieval operations.'
      },
      {
        heading: '2. Creating an index',
        code: 'CREATE INDEX idx_student_name\nON Students(name);',
        output: 'Creates an index on the name column.'
      },
      {
        heading: '3. Unique index',
        code: 'CREATE UNIQUE INDEX idx_student_email\nON Students(email);',
        output: 'Creates an index that prevents duplicate indexed email values.'
      },
      {
        heading: '4. Advantages and disadvantages',
        points: [
          'Can speed up suitable SELECT queries.',
          'Can help with filtering and sorting.',
          'Requires additional storage.',
          'May slow down INSERT, UPDATE and DELETE operations.',
          'Too many indexes can affect performance.'
        ]
      }
    ]
  },

  'Query Optimization': {
    description: 'Query optimization improves SQL query performance while preserving correct results.',
    sections: [
      {
        heading: '1. What is query optimization?',
        content: 'It involves choosing efficient query structures, indexes and execution strategies.'
      },
      {
        heading: '2. Avoid SELECT * when unnecessary',
        code: 'SELECT name, marks\nFROM Students\nWHERE marks > 80;',
        output: 'Retrieves only the required columns.'
      },
      {
        heading: '3. Use indexes appropriately',
        code: 'CREATE INDEX idx_marks\nON Students(marks);\n\nSELECT name, marks\nFROM Students\nWHERE marks > 80;',
        output: 'An appropriate index may help the database locate matching rows faster.'
      },
      {
        heading: '4. Execution plans',
        content: 'EXPLAIN or the database-specific equivalent shows how a database plans to execute a query.',
        code: 'EXPLAIN\nSELECT * FROM Students\nWHERE marks > 80;'
      },
      {
        heading: '5. Optimization techniques',
        points: [
          'Filter unnecessary rows early.',
          'Select only required columns.',
          'Use suitable indexes.',
          'Avoid unnecessary joins and subqueries.',
          'Check execution plans.',
          'Measure performance with realistic data.'
        ]
      }
    ]
  },

  'Database Design': {
    description: 'Database design organises information into tables and relationships to reduce duplication and maintain consistency.',
    sections: [
      {
        heading: '1. Database design basics',
        points: [
          'Identify entities such as Students and Courses.',
          'Identify attributes such as name and email.',
          'Choose suitable primary keys.',
          'Define relationships between entities.'
        ]
      },
      {
        heading: '2. Relationships',
        points: [
          'One-to-one: One record relates to one record.',
          'One-to-many: One department has many employees.',
          'Many-to-many: Students can enrol in many courses.'
        ]
      },
      {
        heading: '3. Normalization',
        content: 'Normalization organises relational tables to reduce unnecessary duplication and update anomalies.',
        points: [
          '1NF – Store atomic values and avoid repeating groups.',
          '2NF – Meet 1NF and remove partial dependency on a candidate key.',
          '3NF – Meet 2NF and remove inappropriate transitive dependencies.'
        ]
      },
      {
        heading: '4. Entity Relationship diagrams',
        content: 'An ER diagram represents entities, attributes and relationships before implementing the database.'
      },
      {
        heading: '5. Practical design steps',
        points: [
          'Understand the application requirements.',
          'Identify entities and attributes.',
          'Choose primary and foreign keys.',
          'Create relationships.',
          'Normalize tables where appropriate.',
          'Test the design using sample data.'
        ]
      }
    ]
  },

  // ================= JAVA BEGINNER =================

  'Introduction to Java': {
    description: 'Java is a high-level, object-oriented programming language used to build applications across different platforms.',
    sections: [
      {
        heading: '1. What is Java?',
        content: 'Java is a class-based programming language. Java source code is compiled into bytecode, which runs on the Java Virtual Machine (JVM).'
      },
      {
        heading: '2. Features of Java',
        points: [
          'Object-oriented programming.',
          'Platform independent through the JVM.',
          'Strong type checking.',
          'Automatic memory management.',
          'Rich standard library.',
          'Supports multithreading.'
        ]
      },
      {
        heading: '3. First Java program',
        code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
        output: 'Hello, World!'
      },
      {
        heading: '4. Java applications',
        points: [
          'Enterprise software.',
          'Backend development.',
          'Android applications.',
          'Banking systems.',
          'Desktop applications.'
        ]
      }
    ]
  },

  'Variables and Data Types': {
    description: 'Variables store values, and data types define what kind of values can be stored.',
    sections: [
      {
        heading: '1. Declaring variables',
        code: 'public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        String name = "Niharika";\n        System.out.println(name);\n        System.out.println(age);\n    }\n}',
        output: 'Niharika\n20'
      },
      {
        heading: '2. Primitive data types',
        points: [
          'byte – Small integer.',
          'short – Short integer.',
          'int – Standard integer.',
          'long – Large integer.',
          'float – Single-precision decimal.',
          'double – Double-precision decimal.',
          'char – Single character.',
          'boolean – True or false.'
        ]
      },
      {
        heading: '3. Reference data types',
        content: 'Reference types include classes, arrays, interfaces and String. They store references to objects.'
      },
      {
        heading: '4. Type conversion',
        code: 'int number = 10;\ndouble value = number;\nSystem.out.println(value);\n\ndouble price = 25.8;\nint whole = (int) price;\nSystem.out.println(whole);',
        output: '10.0\n25'
      }
    ]
  },

  'Operators': {
    description: 'Java operators perform calculations, comparisons, assignments and logical operations.',
    sections: [
      {
        heading: '1. Arithmetic operators',
        code: 'int a = 10, b = 3;\nSystem.out.println(a + b);\nSystem.out.println(a - b);\nSystem.out.println(a * b);\nSystem.out.println(a / b);\nSystem.out.println(a % b);',
        output: '13\n7\n30\n3\n1'
      },
      {
        heading: '2. Relational operators',
        points: [
          '== Equal to.',
          '!= Not equal to.',
          '> Greater than.',
          '< Less than.',
          '>= Greater than or equal to.',
          '<= Less than or equal to.'
        ]
      },
      {
        heading: '3. Logical operators',
        code: 'int age = 20;\nSystem.out.println(age > 18 && age < 30);\nSystem.out.println(age < 18 || age == 20);\nSystem.out.println(!(age < 18));',
        output: 'true\ntrue\ntrue'
      },
      {
        heading: '4. Assignment and increment',
        code: 'int x = 10;\nx += 5;\nSystem.out.println(x);\nx++;\nSystem.out.println(x);',
        output: '15\n16'
      }
    ]
  },

  'Conditional Statements': {
    description: 'Conditional statements execute different code blocks depending on conditions.',
    sections: [
      {
        heading: '1. if statement',
        code: 'int age = 20;\nif (age >= 18) {\n    System.out.println("Adult");\n}',
        output: 'Adult'
      },
      {
        heading: '2. if-else statement',
        code: 'int number = 7;\nif (number % 2 == 0) {\n    System.out.println("Even");\n} else {\n    System.out.println("Odd");\n}',
        output: 'Odd'
      },
      {
        heading: '3. else-if ladder',
        code: 'int marks = 85;\nif (marks >= 90) {\n    System.out.println("A");\n} else if (marks >= 75) {\n    System.out.println("B");\n} else {\n    System.out.println("C");\n}',
        output: 'B'
      },
      {
        heading: '4. switch statement',
        code: 'int day = 2;\nswitch (day) {\n    case 1:\n        System.out.println("Monday");\n        break;\n    case 2:\n        System.out.println("Tuesday");\n        break;\n    default:\n        System.out.println("Other day");\n}',
        output: 'Tuesday'
      }
    ]
  },

  'Loops': {
    description: 'Loops repeat statements while a condition is satisfied or while elements remain in a sequence.',
    sections: [
      {
        heading: '1. for loop',
        code: 'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
        output: '1\n2\n3\n4\n5'
      },
      {
        heading: '2. while loop',
        code: 'int i = 1;\nwhile (i <= 3) {\n    System.out.println(i);\n    i++;\n}',
        output: '1\n2\n3'
      },
      {
        heading: '3. do-while loop',
        content: 'A do-while loop executes its body at least once before checking the condition.',
        code: 'int i = 1;\ndo {\n    System.out.println(i);\n    i++;\n} while (i <= 3);',
        output: '1\n2\n3'
      },
      {
        heading: '4. break and continue',
        code: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    System.out.println(i);\n}',
        output: '1\n2\n4'
      }
    ]
  },

  'Arrays': {
    description: 'Arrays store multiple values of the same declared element type in a fixed-size structure.',
    sections: [
      {
        heading: '1. Creating an array',
        code: 'int[] numbers = {10, 20, 30, 40};\nSystem.out.println(numbers[0]);\nSystem.out.println(numbers[2]);',
        output: '10\n30'
      },
      {
        heading: '2. Traversing an array',
        code: 'int[] numbers = {10, 20, 30};\nfor (int number : numbers) {\n    System.out.println(number);\n}',
        output: '10\n20\n30'
      },
      {
        heading: '3. Array length',
        code: 'int[] marks = {80, 90, 85};\nSystem.out.println(marks.length);',
        output: '3'
      },
      {
        heading: '4. Two-dimensional arrays',
        code: 'int[][] matrix = {\n    {1, 2},\n    {3, 4}\n};\nSystem.out.println(matrix[1][0]);',
        output: '3'
      }
    ]
  },

  'Strings': {
    description: 'Strings represent sequences of characters. Java String objects are immutable.',
    sections: [
      {
        heading: '1. Creating strings',
        code: 'String name = "Niharika";\nSystem.out.println(name);',
        output: 'Niharika'
      },
      {
        heading: '2. Common string methods',
        code: 'String text = "SkillTrack";\nSystem.out.println(text.length());\nSystem.out.println(text.toUpperCase());\nSystem.out.println(text.substring(0, 5));',
        output: '10\nSKILLTRACK\nSkill'
      },
      {
        heading: '3. Comparing strings',
        content: 'Use equals() to compare string contents. The == operator compares references.',
        code: 'String a = "Java";\nString b = new String("Java");\nSystem.out.println(a.equals(b));\nSystem.out.println(a == b);',
        output: 'true\nfalse'
      },
      {
        heading: '4. StringBuilder',
        content: 'StringBuilder allows a string-like sequence to be modified without creating a new String for every change.',
        code: 'StringBuilder text = new StringBuilder("Hello");\ntext.append(" Java");\nSystem.out.println(text);',
        output: 'Hello Java'
      }
    ]
  },

  // ================= JAVA INTERMEDIATE =================

  'Methods': {
    description: 'Methods are reusable blocks of code that perform specific tasks.',
    sections: [
      {
        heading: '1. Defining a method',
        code: 'public class Main {\n    static void greet() {\n        System.out.println("Hello!");\n    }\n    public static void main(String[] args) {\n        greet();\n    }\n}',
        output: 'Hello!'
      },
      {
        heading: '2. Parameters and return values',
        code: 'static int add(int a, int b) {\n    return a + b;\n}\n\npublic static void main(String[] args) {\n    System.out.println(add(10, 20));\n}',
        output: '30'
      },
      {
        heading: '3. Method overloading',
        content: 'Method overloading allows methods to share a name when their parameter lists differ.',
        code: 'static int add(int a, int b) {\n    return a + b;\n}\nstatic double add(double a, double b) {\n    return a + b;\n}\n\nSystem.out.println(add(2, 3));\nSystem.out.println(add(2.5, 3.5));',
        output: '5\n6.0'
      },
      {
        heading: '4. Static and instance methods',
        points: [
          'Static methods belong to the class.',
          'Instance methods are called using an object.',
          'Static methods can directly access static members.',
          'Instance methods can access instance and static members.'
        ]
      }
    ]
  },

  'Classes and Objects': {
    description: 'Classes define the structure and behaviour of objects.',
    sections: [
      {
        heading: '1. Creating a class',
        code: 'class Student {\n    String name = "Niharika";\n    void display() {\n        System.out.println(name);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.display();\n    }\n}',
        output: 'Niharika'
      },
      {
        heading: '2. Creating multiple objects',
        code: 'class Student {\n    String name;\n}\n\nStudent s1 = new Student();\nStudent s2 = new Student();\ns1.name = "Anu";\ns2.name = "Ravi";\nSystem.out.println(s1.name);\nSystem.out.println(s2.name);',
        output: 'Anu\nRavi'
      },
      {
        heading: '3. Instance variables and methods',
        points: [
          'Instance variables store object-specific data.',
          'Methods define object behaviour.',
          'Objects are created using the new keyword.',
          'Each object has its own instance fields.'
        ]
      }
    ]
  },

  'Constructors': {
    description: 'Constructors initialise newly created objects.',
    sections: [
      {
        heading: '1. Default constructor',
        code: 'class Student {\n    Student() {\n        System.out.println("Object created");\n    }\n}\n\nStudent s = new Student();',
        output: 'Object created'
      },
      {
        heading: '2. Parameterized constructor',
        code: 'class Student {\n    String name;\n    Student(String n) {\n        name = n;\n    }\n}\n\nStudent s = new Student("Niharika");\nSystem.out.println(s.name);',
        output: 'Niharika'
      },
      {
        heading: '3. Constructor overloading',
        code: 'class Box {\n    int size;\n    Box() {\n        size = 1;\n    }\n    Box(int s) {\n        size = s;\n    }\n}\n\nSystem.out.println(new Box().size);\nSystem.out.println(new Box(5).size);',
        output: '1\n5'
      },
      {
        heading: '4. Important rules',
        points: [
          'Constructor name matches the class name.',
          'Constructors do not have a return type.',
          'They run when an object is created.',
          'Constructors can be overloaded.'
        ]
      }
    ]
  },

  'Inheritance': {
    description: 'Inheritance allows one class to reuse and extend the members of another class.',
    sections: [
      {
        heading: '1. Basic inheritance',
        code: 'class Animal {\n    void eat() {\n        System.out.println("Eating");\n    }\n}\n\nclass Dog extends Animal {}\n\nDog d = new Dog();\nd.eat();',
        output: 'Eating'
      },
      {
        heading: '2. Multilevel inheritance',
        content: 'A class can inherit from a class that already inherits from another class.',
        code: 'class Animal {}\nclass Dog extends Animal {}\nclass Puppy extends Dog {}'
      },
      {
        heading: '3. Method overriding',
        code: 'class Animal {\n    void sound() {\n        System.out.println("Animal sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void sound() {\n        System.out.println("Bark");\n    }\n}\n\nnew Dog().sound();',
        output: 'Bark'
      },
      {
        heading: '4. super keyword',
        content: 'super refers to members of the immediate parent class and can call a parent constructor.'
      }
    ]
  },

  'Polymorphism': {
    description: 'Polymorphism allows one interface or method name to represent different behaviours.',
    sections: [
      {
        heading: '1. Compile-time polymorphism',
        content: 'Method overloading provides multiple method signatures with the same name.',
        code: 'class Calculator {\n    int add(int a, int b) {\n        return a + b;\n    }\n    int add(int a, int b, int c) {\n        return a + b + c;\n    }\n}\n\nCalculator c = new Calculator();\nSystem.out.println(c.add(2, 3));\nSystem.out.println(c.add(2, 3, 4));',
        output: '5\n9'
      },
      {
        heading: '2. Runtime polymorphism',
        content: 'Overridden instance methods are selected based on the actual object at runtime.',
        code: 'class Animal {\n    void sound() {\n        System.out.println("Animal");\n    }\n}\nclass Dog extends Animal {\n    void sound() {\n        System.out.println("Bark");\n    }\n}\n\nAnimal a = new Dog();\na.sound();',
        output: 'Bark'
      },
      {
        heading: '3. Benefits',
        points: [
          'Improves flexibility.',
          'Supports reusable code.',
          'Makes programs easier to extend.',
          'Allows common interfaces for different objects.'
        ]
      }
    ]
  },

  'Abstraction': {
    description: 'Abstraction hides implementation details and exposes essential behaviour.',
    sections: [
      {
        heading: '1. Abstract classes',
        code: 'abstract class Animal {\n    abstract void sound();\n}\n\nclass Dog extends Animal {\n    void sound() {\n        System.out.println("Bark");\n    }\n}\n\nAnimal a = new Dog();\na.sound();',
        output: 'Bark'
      },
      {
        heading: '2. Abstract methods',
        points: [
          'Declared without a method body.',
          'Must be implemented by a concrete subclass unless it remains abstract.',
          'Cannot be declared private.',
          'An abstract class cannot be instantiated directly.'
        ]
      },
      {
        heading: '3. Why abstraction?',
        points: [
          'Hides internal implementation details.',
          'Defines a common structure.',
          'Encourages maintainable designs.',
          'Supports flexible application architecture.'
        ]
      }
    ]
  },

  'Interfaces': {
    description: 'Interfaces define contracts that implementing classes agree to follow.',
    sections: [
      {
        heading: '1. Creating an interface',
        code: 'interface Animal {\n    void sound();\n}\n\nclass Dog implements Animal {\n    public void sound() {\n        System.out.println("Bark");\n    }\n}\n\nAnimal a = new Dog();\na.sound();',
        output: 'Bark'
      },
      {
        heading: '2. Implementing multiple interfaces',
        code: 'interface Camera {\n    void takePhoto();\n}\ninterface Music {\n    void play();\n}\nclass Phone implements Camera, Music {\n    public void takePhoto() {}\n    public void play() {}\n}'
      },
      {
        heading: '3. Interface features',
        points: [
          'A class can implement multiple interfaces.',
          'Interfaces can declare abstract methods.',
          'They can contain default and static methods.',
          'They can define constants.',
          'They support loose coupling.'
        ]
      }
    ]
  },

  // ================= JAVA ADVANCED =================

  'Exception Handling': {
    description: 'Exception handling manages runtime problems and helps applications recover or fail safely.',
    sections: [
      {
        heading: '1. try and catch',
        code: 'try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero");\n}',
        output: 'Cannot divide by zero'
      },
      {
        heading: '2. finally block',
        code: 'try {\n    System.out.println("Try block");\n} catch (Exception e) {\n    System.out.println("Error");\n} finally {\n    System.out.println("Always executed");\n}',
        output: 'Try block\nAlways executed'
      },
      {
        heading: '3. throw and throws',
        points: [
          'throw explicitly throws an exception.',
          'throws declares exceptions that a method may pass to its caller.',
          'Checked exceptions generally require handling or declaration.',
          'Unchecked exceptions are not subject to that requirement.'
        ]
      },
      {
        heading: '4. Custom exceptions',
        code: 'class InvalidAgeException extends Exception {\n    InvalidAgeException(String message) {\n        super(message);\n    }\n}\n\n// Throw when age is invalid:\n// throw new InvalidAgeException("Invalid age");'
      }
    ]
  },

  'Collections Framework': {
    description: 'The Java Collections Framework provides interfaces and classes for storing and managing groups of objects.',
    sections: [
      {
        heading: '1. ArrayList',
        content: 'ArrayList is a resizable list that maintains insertion order.',
        code: 'import java.util.*;\n\nArrayList<String> names = new ArrayList<>();\nnames.add("Anu");\nnames.add("Ravi");\nSystem.out.println(names);',
        output: '[Anu, Ravi]'
      },
      {
        heading: '2. HashSet',
        content: 'HashSet stores unique elements and does not guarantee iteration order.',
        code: 'HashSet<Integer> numbers = new HashSet<>();\nnumbers.add(10);\nnumbers.add(10);\nnumbers.add(20);\nSystem.out.println(numbers.size());',
        output: '2'
      },
      {
        heading: '3. HashMap',
        content: 'HashMap stores key-value pairs.',
        code: 'HashMap<String, Integer> marks = new HashMap<>();\nmarks.put("Anu", 90);\nmarks.put("Ravi", 85);\nSystem.out.println(marks.get("Anu"));',
        output: '90'
      },
      {
        heading: '4. Common collection interfaces',
        points: [
          'List – Ordered collection that allows duplicates.',
          'Set – Collection of unique elements.',
          'Queue – Supports processing elements in a queue order.',
          'Map – Stores key-value mappings.'
        ]
      }
    ]
  },

  'Generics': {
    description: 'Generics allow classes, interfaces and methods to work with different data types while preserving compile-time type safety.',
    sections: [
      {
        heading: '1. Generic class',
        code: 'class Box<T> {\n    T value;\n    void set(T value) {\n        this.value = value;\n    }\n    T get() {\n        return value;\n    }\n}\n\nBox<String> box = new Box<>();\nbox.set("Hello");\nSystem.out.println(box.get());',
        output: 'Hello'
      },
      {
        heading: '2. Generic methods',
        code: 'static <T> void display(T value) {\n    System.out.println(value);\n}\n\ndisplay(100);\ndisplay("Java");',
        output: '100\nJava'
      },
      {
        heading: '3. Bounded type parameters',
        content: 'A bound restricts which types can be supplied as a generic type argument.',
        code: 'static <T extends Number> double square(T value) {\n    return value.doubleValue() * value.doubleValue();\n}\n\nSystem.out.println(square(5));',
        output: '25.0'
      },
      {
        heading: '4. Benefits',
        points: [
          'Improves compile-time type safety.',
          'Reduces explicit type casting.',
          'Supports reusable algorithms.',
          'Works with Java collections.'
        ]
      }
    ]
  },

  'Multithreading': {
    description: 'Multithreading allows a Java program to perform multiple tasks concurrently.',
    sections: [
      {
        heading: '1. Creating a thread',
        code: 'class MyThread extends Thread {\n    public void run() {\n        System.out.println("Thread running");\n    }\n}\n\nMyThread t = new MyThread();\nt.start();',
        output: 'Thread running'
      },
      {
        heading: '2. Implementing Runnable',
        code: 'class MyTask implements Runnable {\n    public void run() {\n        System.out.println("Task running");\n    }\n}\n\nThread t = new Thread(new MyTask());\nt.start();',
        output: 'Task running'
      },
      {
        heading: '3. Thread lifecycle',
        points: [
          'NEW – Thread created.',
          'RUNNABLE – Ready or running.',
          'BLOCKED – Waiting to acquire a monitor lock.',
          'WAITING – Waiting indefinitely for another action.',
          'TIMED_WAITING – Waiting for a specified time.',
          'TERMINATED – Execution completed.'
        ]
      },
      {
        heading: '4. Synchronization',
        content: 'Synchronization coordinates access to shared mutable data so that threads do not interfere with each other.',
        code: 'class Counter {\n    private int count = 0;\n    synchronized void increment() {\n        count++;\n    }\n}'
      },
      {
        heading: '5. ExecutorService',
        content: 'ExecutorService manages a pool of threads and helps execute tasks without manually creating a new thread for every task.'
      }
    ]
  },

  'File Handling': {
    description: 'Java file handling allows applications to create, read, write and manage files.',
    sections: [
      {
        heading: '1. Writing to a file',
        code: 'import java.io.FileWriter;\n\nFileWriter writer = new FileWriter("sample.txt");\nwriter.write("Hello Java");\nwriter.close();',
        output: 'Writes Hello Java into sample.txt.'
      },
      {
        heading: '2. Reading a file',
        code: 'import java.io.File;\nimport java.util.Scanner;\n\nFile file = new File("sample.txt");\nScanner sc = new Scanner(file);\nwhile (sc.hasNextLine()) {\n    System.out.println(sc.nextLine());\n}\nsc.close();',
        output: 'Hello Java'
      },
      {
        heading: '3. BufferedReader',
        content: 'BufferedReader reads text efficiently using a buffer.',
        code: 'import java.io.*;\n\ntry (BufferedReader br = new BufferedReader(new FileReader("sample.txt"))) {\n    System.out.println(br.readLine());\n}'
      },
      {
        heading: '4. Exception handling',
        points: [
          'File operations can fail.',
          'Handle IOException where required.',
          'Use try-with-resources to close resources automatically.',
          'Check file paths and permissions.'
        ]
      }
    ]
  },

  'JDBC': {
    description: 'JDBC connects Java applications to relational databases and allows them to execute SQL statements.',
    sections: [
      {
        heading: '1. What is JDBC?',
        content: 'Java Database Connectivity is an API used to connect Java programs with databases such as MySQL and PostgreSQL.'
      },
      {
        heading: '2. JDBC workflow',
        points: [
          'Obtain a database connection.',
          'Create a PreparedStatement.',
          'Execute a SQL query or update.',
          'Process the result set.',
          'Close database resources.'
        ]
      },
      {
        heading: '3. Connecting to a database',
        content: 'This example assumes a JDBC driver is available and the database credentials and URL are configured correctly.',
        code: 'import java.sql.*;\n\nString url = "jdbc:mysql://localhost:3306/college";\nString user = "root";\nString password = "your_password";\n\ntry (Connection con = DriverManager.getConnection(url, user, password)) {\n    System.out.println("Connected successfully");\n} catch (SQLException e) {\n    e.printStackTrace();\n}'
      },
      {
        heading: '4. Executing a query',
        code: 'String sql = "SELECT * FROM Students WHERE id = ?";\n\ntry (Connection con = DriverManager.getConnection(url, user, password);\n     PreparedStatement ps = con.prepareStatement(sql)) {\n    ps.setInt(1, 1);\n    try (ResultSet rs = ps.executeQuery()) {\n        while (rs.next()) {\n            System.out.println(rs.getString("name"));\n        }\n    }\n}',
        output: 'Displays the name of the student whose id is 1.'
      },
      {
        heading: '5. JDBC best practices',
        points: [
          'Use PreparedStatement for parameterised queries.',
          'Avoid hardcoding database passwords.',
          'Use try-with-resources.',
          'Handle SQL exceptions.',
          'Use transactions for related updates.'
        ]
      }
    ]
  },

  // ================= C PROGRAMMING BEGINNER =================

  'Introduction to C': {
    description: 'C is a general-purpose programming language widely used in operating systems, embedded systems and software development.',
    sections: [
      {
        heading: '1. What is C?',
        content: 'C is a procedural programming language developed by Dennis Ritchie. It is known for its speed, efficiency and low-level memory access.'
      },
      {
        heading: '2. Features of C',
        points: [
          'Simple and efficient.',
          'Structured programming.',
          'Portable across platforms with suitable compilers.',
          'Supports pointers.',
          'Provides direct memory access.',
          'Rich collection of standard library functions.'
        ]
      },
      {
        heading: '3. First C program',
        code: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!");\n    return 0;\n}',
        output: 'Hello, World!'
      },
      {
        heading: '4. Applications of C',
        points: [
          'Operating systems.',
          'Embedded systems.',
          'Device drivers.',
          'Compilers.',
          'System utilities.'
        ]
      }
    ]
  },

  'Structure of a C Program': {
    description: 'A C program follows a structure containing header files, the main function, declarations and executable statements.',
    sections: [
      {
        heading: '1. Basic structure',
        code: '#include <stdio.h>\n\nint main() {\n    // Variable declaration\n    int number = 10;\n\n    // Output statement\n    printf("%d", number);\n\n    return 0;\n}',
        output: '10'
      },
      {
        heading: '2. Main components',
        points: [
          '#include – Includes header files.',
          'main() – Starting point of program execution.',
          'Variables – Store data.',
          'Statements – Perform operations.',
          'return 0 – Indicates successful completion.'
        ]
      },
      {
        heading: '3. Comments',
        code: '// Single-line comment\n\n/* Multi-line\n   comment */'
      }
    ]
  },

  'Variables and Data Types': {
    description: 'Variables store data, and data types determine the kind of value a variable can hold.',
    sections: [
      {
        heading: '1. Declaring variables',
        code: '#include <stdio.h>\n\nint main() {\n    int age = 20;\n    float marks = 85.5;\n    char grade = \'A\';\n\n    printf("%d\\n", age);\n    printf("%.1f\\n", marks);\n    printf("%c", grade);\n    return 0;\n}',
        output: '20\n85.5\nA'
      },
      {
        heading: '2. Basic data types',
        points: [
          'int – Integer values.',
          'float – Decimal values.',
          'double – Higher-precision decimal values.',
          'char – Character values.',
          'void – No value or type.'
        ]
      },
      {
        heading: '3. Constants',
        code: 'const int DAYS = 7;\nprintf("%d", DAYS);',
        output: '7'
      },
      {
        heading: '4. Format specifiers',
        points: [
          '%d – int.',
          '%f – float when printed.',
          '%lf – double when read using scanf.',
          '%c – char.',
          '%s – String stored in a character array.'
        ]
      }
    ]
  },

  'Input and Output': {
    description: 'C uses standard input and output functions to communicate with users.',
    sections: [
      {
        heading: '1. printf()',
        content: 'printf() displays formatted output on the screen.',
        code: '#include <stdio.h>\nint main() {\n    printf("Welcome to SkillTrack");\n    return 0;\n}',
        output: 'Welcome to SkillTrack'
      },
      {
        heading: '2. scanf()',
        content: 'scanf() reads formatted input from the user.',
        code: 'int age;\nprintf("Enter age: ");\nscanf("%d", &age);\nprintf("Age: %d", age);',
        output: 'Enter age: 20\nAge: 20'
      },
      {
        heading: '3. Character input',
        code: 'char grade;\nscanf(" %c", &grade);\nprintf("%c", grade);',
        output: 'A'
      },
      {
        heading: '4. Important points',
        points: [
          'Use the correct format specifier.',
          'Use & before most variables in scanf().',
          'Character arrays used as strings do not need & with %s.',
          'Check input values when writing reliable programs.'
        ]
      }
    ]
  },

  'Operators': {
    description: 'Operators perform mathematical, relational, logical and other operations on values.',
    sections: [
      {
        heading: '1. Arithmetic operators',
        code: 'int a = 10, b = 3;\nprintf("%d\\n", a + b);\nprintf("%d\\n", a - b);\nprintf("%d\\n", a * b);\nprintf("%d\\n", a / b);\nprintf("%d", a % b);',
        output: '13\n7\n30\n3\n1'
      },
      {
        heading: '2. Relational operators',
        points: [
          '== Equal to.',
          '!= Not equal to.',
          '> Greater than.',
          '< Less than.',
          '>= Greater than or equal to.',
          '<= Less than or equal to.'
        ]
      },
      {
        heading: '3. Logical operators',
        code: 'int a = 10, b = 5;\nprintf("%d\\n", a > 5 && b < 10);\nprintf("%d", a < 5 || b == 5);',
        output: '1\n1'
      },
      {
        heading: '4. Increment and decrement',
        code: 'int x = 5;\nx++;\nprintf("%d\\n", x);\nx--;\nprintf("%d", x);',
        output: '6\n5'
      }
    ]
  },

  'Conditional Statements': {
    description: 'Conditional statements allow a program to make decisions based on conditions.',
    sections: [
      {
        heading: '1. if statement',
        code: 'int age = 20;\nif (age >= 18) {\n    printf("Eligible");\n}',
        output: 'Eligible'
      },
      {
        heading: '2. if-else statement',
        code: 'int number = 7;\nif (number % 2 == 0) {\n    printf("Even");\n} else {\n    printf("Odd");\n}',
        output: 'Odd'
      },
      {
        heading: '3. else-if ladder',
        code: 'int marks = 85;\nif (marks >= 90) {\n    printf("A");\n} else if (marks >= 75) {\n    printf("B");\n} else {\n    printf("C");\n}',
        output: 'B'
      },
      {
        heading: '4. switch statement',
        code: 'int day = 2;\nswitch (day) {\n    case 1: printf("Monday"); break;\n    case 2: printf("Tuesday"); break;\n    default: printf("Other day");\n}',
        output: 'Tuesday'
      }
    ]
  },

  'Loops': {
    description: 'Loops execute a block of code repeatedly.',
    sections: [
      {
        heading: '1. for loop',
        code: 'for (int i = 1; i <= 5; i++) {\n    printf("%d ", i);\n}',
        output: '1 2 3 4 5'
      },
      {
        heading: '2. while loop',
        code: 'int i = 1;\nwhile (i <= 3) {\n    printf("%d ", i);\n    i++;\n}',
        output: '1 2 3'
      },
      {
        heading: '3. do-while loop',
        code: 'int i = 1;\ndo {\n    printf("%d ", i);\n    i++;\n} while (i <= 3);',
        output: '1 2 3'
      },
      {
        heading: '4. break and continue',
        code: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    printf("%d ", i);\n}',
        output: '1 2 4'
      }
    ]
  },

  'Arrays': {
    description: 'Arrays store multiple elements of the same data type in consecutive memory locations.',
    sections: [
      {
        heading: '1. Declaring an array',
        code: 'int numbers[4] = {10, 20, 30, 40};\nprintf("%d", numbers[0]);',
        output: '10'
      },
      {
        heading: '2. Traversing an array',
        code: 'int numbers[] = {10, 20, 30};\nfor (int i = 0; i < 3; i++) {\n    printf("%d ", numbers[i]);\n}',
        output: '10 20 30'
      },
      {
        heading: '3. Two-dimensional arrays',
        code: 'int matrix[2][2] = {{1, 2}, {3, 4}};\nprintf("%d", matrix[1][0]);',
        output: '3'
      },
      {
        heading: '4. Common operations',
        points: [
          'Access an element using its index.',
          'Update an element using assignment.',
          'Traverse using loops.',
          'Search for a particular value.',
          'Calculate sum, minimum and maximum.'
        ]
      }
    ]
  },

  'Strings': {
    description: 'Strings in C are character arrays terminated by a null character (\\0).',
    sections: [
      {
        heading: '1. Creating a string',
        code: '#include <stdio.h>\nint main() {\n    char name[] = "Niharika";\n    printf("%s", name);\n    return 0;\n}',
        output: 'Niharika'
      },
      {
        heading: '2. Reading a string',
        code: 'char name[30];\nscanf("%29s", name);\nprintf("%s", name);',
        output: 'Niharika'
      },
      {
        heading: '3. String library functions',
        content: 'Include string.h to use common string functions.',
        code: '#include <string.h>\n#include <stdio.h>\n\nchar a[] = "Hello";\nchar b[] = "World";\nprintf("%zu\\n", strlen(a));\nprintf("%d", strcmp(a, b));',
        output: '5\nA negative value (because Hello comes before World).'
      },
      {
        heading: '4. Common functions',
        points: [
          'strlen() – Finds string length.',
          'strcpy() – Copies a string.',
          'strcat() – Joins strings.',
          'strcmp() – Compares strings.'
        ]
      }
    ]
  },

  // ================= C PROGRAMMING INTERMEDIATE =================

  'Functions': {
    description: 'Functions divide a program into reusable blocks that perform specific tasks.',
    sections: [
      {
        heading: '1. Defining a function',
        code: '#include <stdio.h>\nvoid greet() {\n    printf("Hello!");\n}\nint main() {\n    greet();\n    return 0;\n}',
        output: 'Hello!'
      },
      {
        heading: '2. Function with arguments',
        code: 'int add(int a, int b) {\n    return a + b;\n}\nint main() {\n    printf("%d", add(10, 20));\n    return 0;\n}',
        output: '30'
      },
      {
        heading: '3. Types of functions',
        points: [
          'No arguments and no return value.',
          'Arguments and no return value.',
          'No arguments but a return value.',
          'Arguments and a return value.'
        ]
      },
      {
        heading: '4. Function declaration',
        content: 'A function prototype tells the compiler the function name, return type and parameter types before its definition is used.'
      }
    ]
  },

  'Recursion': {
    description: 'Recursion occurs when a function calls itself to solve a smaller version of a problem.',
    sections: [
      {
        heading: '1. Factorial using recursion',
        code: '#include <stdio.h>\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\nint main() {\n    printf("%d", factorial(5));\n    return 0;\n}',
        output: '120'
      },
      {
        heading: '2. Base condition',
        content: 'The base condition stops recursive calls. Without it, recursion may continue until the program runs out of stack space.'
      },
      {
        heading: '3. Fibonacci example',
        code: 'int fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}',
        output: 'fibonacci(5) returns 5.'
      },
      {
        heading: '4. Applications',
        points: [
          'Tree traversal.',
          'Divide-and-conquer algorithms.',
          'Mathematical problems.',
          'Backtracking.'
        ]
      }
    ]
  },

  'Pointers': {
    description: 'Pointers are variables that store memory addresses.',
    sections: [
      {
        heading: '1. Creating a pointer',
        code: '#include <stdio.h>\nint main() {\n    int number = 10;\n    int *ptr = &number;\n    printf("%d\\n", number);\n    printf("%d", *ptr);\n    return 0;\n}',
        output: '10\n10'
      },
      {
        heading: '2. Pointer operators',
        points: [
          '& – Address-of operator.',
          '* – Dereference operator.',
          'A pointer type determines the type of object it points to.'
        ]
      },
      {
        heading: '3. Updating a value using a pointer',
        code: 'int number = 10;\nint *ptr = &number;\n*ptr = 50;\nprintf("%d", number);',
        output: '50'
      },
      {
        heading: '4. NULL pointer',
        content: 'A NULL pointer does not point to a valid object. Check pointers before dereferencing them.'
      }
    ]
  },

  'Pointer Arithmetic': {
    description: 'Pointer arithmetic allows pointers to move between elements of an array.',
    sections: [
      {
        heading: '1. Incrementing a pointer',
        code: '#include <stdio.h>\nint main() {\n    int numbers[] = {10, 20, 30};\n    int *ptr = numbers;\n    printf("%d\\n", *ptr);\n    ptr++;\n    printf("%d", *ptr);\n    return 0;\n}',
        output: '10\n20'
      },
      {
        heading: '2. Supported operations',
        points: [
          'Increment a pointer.',
          'Decrement a pointer.',
          'Add an integer to a pointer.',
          'Subtract an integer from a pointer.',
          'Subtract pointers within the same array.'
        ]
      },
      {
        heading: '3. Pointer and array relationship',
        content: 'In many expressions, an array name converts to a pointer to its first element. Pointer arithmetic must stay within the same array or one position past its end.'
      },
      {
        heading: '4. Important warning',
        content: 'Never dereference an invalid pointer or perform pointer arithmetic outside the permitted array range.'
      }
    ]
  },

  'Structures': {
    description: 'Structures group variables of different data types under one user-defined type.',
    sections: [
      {
        heading: '1. Creating a structure',
        code: '#include <stdio.h>\nstruct Student {\n    int id;\n    char grade;\n};\nint main() {\n    struct Student s = {101, \'A\'};\n    printf("%d %c", s.id, s.grade);\n    return 0;\n}',
        output: '101 A'
      },
      {
        heading: '2. Accessing members',
        content: 'Use the dot operator (.) to access a structure member through a structure variable.'
      },
      {
        heading: '3. Pointer to structure',
        code: 'struct Student {\n    int id;\n};\nstruct Student s = {101};\nstruct Student *ptr = &s;\nprintf("%d", ptr->id);',
        output: '101'
      },
      {
        heading: '4. Applications',
        points: [
          'Student records.',
          'Employee details.',
          'Product information.',
          'Grouped application data.'
        ]
      }
    ]
  },

  'Unions': {
    description: 'A union is a user-defined type in which its members share the same memory location.',
    sections: [
      {
        heading: '1. Creating a union',
        code: '#include <stdio.h>\nunion Data {\n    int number;\n    float value;\n};\nint main() {\n    union Data d;\n    d.number = 10;\n    printf("%d", d.number);\n    return 0;\n}',
        output: '10'
      },
      {
        heading: '2. Shared memory',
        content: 'All union members share storage. Writing to one member changes the stored representation, so generally only the most recently written member should be read.'
      },
      {
        heading: '3. Structure vs union',
        points: [
          'Structure members have separate storage.',
          'Union members share storage.',
          'Structure size includes space for all members and possible padding.',
          'Union size is enough for its largest member plus possible padding.'
        ]
      },
      {
        heading: '4. Applications',
        points: [
          'Memory-efficient data representation.',
          'Embedded systems.',
          'Low-level programming.'
        ]
      }
    ]
  },

  'Dynamic Memory Allocation': {
    description: 'Dynamic memory allocation requests memory while a program is running.',
    sections: [
      {
        heading: '1. malloc()',
        code: '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *ptr = malloc(3 * sizeof(int));\n    if (ptr == NULL) return 1;\n    ptr[0] = 10;\n    ptr[1] = 20;\n    ptr[2] = 30;\n    printf("%d", ptr[1]);\n    free(ptr);\n    return 0;\n}',
        output: '20'
      },
      {
        heading: '2. calloc()',
        content: 'calloc() allocates space for multiple elements and initializes all allocated bytes to zero.'
      },
      {
        heading: '3. realloc()',
        content: 'realloc() changes the size of an existing allocated memory block. Use a temporary pointer so the original allocation is not lost if resizing fails.'
      },
      {
        heading: '4. free()',
        content: 'free() releases dynamically allocated memory. Avoid using the pointer after freeing the memory.'
      }
    ]
  },

  // ================= C PROGRAMMING ADVANCED =================

  'File Handling': {
    description: 'C file handling allows programs to store and retrieve information using files.',
    sections: [
      {
        heading: '1. Opening a file',
        code: '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("data.txt", "w");\n    if (fp == NULL) return 1;\n    fprintf(fp, "Hello C");\n    fclose(fp);\n    return 0;\n}',
        output: 'Creates data.txt containing Hello C.'
      },
      {
        heading: '2. File modes',
        points: [
          'r – Read.',
          'w – Write and replace existing content.',
          'a – Append.',
          'r+ – Read and write an existing file.',
          'w+ – Read and write, replacing existing content.',
          'a+ – Read and append.'
        ]
      },
      {
        heading: '3. Reading a file',
        code: '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("data.txt", "r");\n    if (fp == NULL) return 1;\n    char line[100];\n    while (fgets(line, sizeof(line), fp)) {\n        printf("%s", line);\n    }\n    fclose(fp);\n    return 0;\n}'
      },
      {
        heading: '4. File functions',
        points: [
          'fopen() – Opens a file.',
          'fclose() – Closes a file.',
          'fprintf() – Writes formatted data.',
          'fscanf() – Reads formatted data.',
          'fgets() – Reads a line.',
          'fputs() – Writes a string.'
        ]
      }
    ]
  },

  'Preprocessor Directives': {
    description: 'Preprocessor directives instruct the C preprocessor to perform operations before compilation.',
    sections: [
      {
        heading: '1. Include directive',
        code: '#include <stdio.h>\nint main() {\n    printf("Hello");\n    return 0;\n}',
        output: 'Hello'
      },
      {
        heading: '2. Define directive',
        code: '#include <stdio.h>\n#define PI 3.14\nint main() {\n    printf("%.2f", PI);\n    return 0;\n}',
        output: '3.14'
      },
      {
        heading: '3. Conditional compilation',
        code: '#define DEBUG\n#ifdef DEBUG\n// Debug-only code\n#endif'
      },
      {
        heading: '4. Common directives',
        points: [
          '#include – Includes a header.',
          '#define – Defines a macro.',
          '#ifdef – Checks whether a macro is defined.',
          '#ifndef – Checks whether a macro is not defined.',
          '#endif – Ends a conditional directive.'
        ]
      }
    ]
  },

  'Function Pointers': {
    description: 'Function pointers store the address of a function and allow it to be called indirectly.',
    sections: [
      {
        heading: '1. Declaring a function pointer',
        code: '#include <stdio.h>\nint add(int a, int b) {\n    return a + b;\n}\nint main() {\n    int (*operation)(int, int) = add;\n    printf("%d", operation(10, 20));\n    return 0;\n}',
        output: '30'
      },
      {
        heading: '2. Passing a function pointer',
        content: 'A function pointer can be passed to another function so that the receiving function can call the supplied behaviour.'
      },
      {
        heading: '3. Applications',
        points: [
          'Callback functions.',
          'Event handling.',
          'Sorting with custom comparison functions.',
          'Dispatch tables.'
        ]
      }
    ]
  },

  'Command Line Arguments': {
    description: 'Command line arguments allow users to pass values to a C program when starting it.',
    sections: [
      {
        heading: '1. main() with arguments',
        code: '#include <stdio.h>\nint main(int argc, char *argv[]) {\n    printf("Arguments: %d\\n", argc);\n    if (argc > 1) {\n        printf("First: %s", argv[1]);\n    }\n    return 0;\n}',
        output: 'Run: ./program Hello\nArguments: 2\nFirst: Hello'
      },
      {
        heading: '2. argc',
        content: 'argc contains the number of command line arguments, including the program name.'
      },
      {
        heading: '3. argv',
        content: 'argv is an array of strings containing the command line arguments.'
      },
      {
        heading: '4. Applications',
        points: [
          'Passing file names.',
          'Configuring programs.',
          'Providing input values.',
          'Automating command line tasks.'
        ]
      }
    ]
  },

  'Linked Lists': {
    description: 'A linked list is a dynamic data structure made of nodes that contain data and links to other nodes.',
    sections: [
      {
        heading: '1. Node structure',
        code: 'struct Node {\n    int data;\n    struct Node *next;\n};'
      },
      {
        heading: '2. Creating nodes',
        code: '#include <stdio.h>\n#include <stdlib.h>\nstruct Node {\n    int data;\n    struct Node *next;\n};\nint main() {\n    struct Node *first = malloc(sizeof(struct Node));\n    if (first == NULL) return 1;\n    first->data = 10;\n    first->next = NULL;\n    printf("%d", first->data);\n    free(first);\n    return 0;\n}',
        output: '10'
      },
      {
        heading: '3. Types of linked lists',
        points: [
          'Singly linked list.',
          'Doubly linked list.',
          'Circular singly linked list.',
          'Circular doubly linked list.'
        ]
      },
      {
        heading: '4. Common operations',
        points: [
          'Insertion.',
          'Deletion.',
          'Traversal.',
          'Searching.'
        ]
      }
    ]
  },

  'C Mini Projects': {
    description: 'Apply your C programming knowledge by building small console-based projects.',
    sections: [
      {
        heading: '1. Student marks calculator',
        points: [
          'Read student name and marks.',
          'Calculate total and average.',
          'Display grade based on average.',
          'Use functions to organise the program.'
        ]
      },
      {
        heading: '2. Simple calculator',
        points: [
          'Accept two numbers.',
          'Ask the user to select an operator.',
          'Use switch to perform the calculation.',
          'Handle division by zero.'
        ]
      },
      {
        heading: '3. Contact management system',
        points: [
          'Store names and phone numbers.',
          'Use structures to represent contacts.',
          'Use arrays or linked lists.',
          'Add search and delete operations.'
        ]
      },
      {
        heading: '4. Skills to practise',
        points: [
          'Functions and pointers.',
          'Arrays and structures.',
          'File handling.',
          'Input validation.',
          'Memory management.'
        ]
      }
    ]
  },

  // ================= C++ BEGINNER =================

  'Introduction to C++': {
    description: 'C++ is a general-purpose programming language that supports procedural, object-oriented and generic programming.',
    sections: [
      {
        heading: '1. What is C++?',
        content: 'C++ extends the C programming language with features such as classes, objects, inheritance and templates.'
      },
      {
        heading: '2. Features',
        points: [
          'Object-oriented programming.',
          'Fast execution.',
          'Pointers and memory management.',
          'Function and operator overloading.',
          'Standard Template Library.',
          'Generic programming.'
        ]
      },
      {
        heading: '3. First C++ program',
        code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!";\n    return 0;\n}',
        output: 'Hello, World!'
      },
      {
        heading: '4. Applications',
        points: [
          'Game development.',
          'System software.',
          'Desktop applications.',
          'Embedded systems.',
          'Competitive programming.'
        ]
      }
    ]
  },

  'C++ Program Structure': {
    description: 'A C++ program contains header files, declarations and a main function where execution begins.',
    sections: [
      {
        heading: '1. Basic structure',
        code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 10;\n    cout << number;\n    return 0;\n}',
        output: '10'
      },
      {
        heading: '2. Main components',
        points: [
          '#include – Includes library headers.',
          'using namespace std – Allows standard library names without the std:: prefix.',
          'main() – Program entry point.',
          'cout – Displays output.',
          'return 0 – Indicates successful completion.'
        ]
      },
      {
        heading: '3. Comments',
        code: '// Single-line comment\n\n/* Multi-line\n   comment */'
      }
    ]
  },

  'Variables and Data Types': {
    description: 'C++ variables store values, and data types specify the kind of information they hold.',
    sections: [
      {
        heading: '1. Declaring variables',
        code: '#include <iostream>\nusing namespace std;\nint main() {\n    int age = 20;\n    double marks = 85.5;\n    char grade = \'A\';\n    bool passed = true;\n    cout << age << endl;\n    cout << marks << endl;\n    cout << grade << endl;\n    cout << passed;\n    return 0;\n}',
        output: '20\n85.5\nA\n1'
      },
      {
        heading: '2. Common data types',
        points: [
          'int – Integer.',
          'float – Decimal number.',
          'double – Higher-precision decimal.',
          'char – Character.',
          'bool – True or false.',
          'string – Text.'
        ]
      },
      {
        heading: '3. Constants',
        code: 'const double PI = 3.14;\ncout << PI;',
        output: '3.14'
      },
      {
        heading: '4. auto keyword',
        content: 'auto allows the compiler to deduce a variable type from its initial value.',
        code: 'auto number = 10;\nauto price = 25.5;\ncout << number << " " << price;',
        output: '10 25.5'
      }
    ]
  },

  'Input and Output': {
    description: 'C++ uses cin to receive input and cout to display output.',
    sections: [
      {
        heading: '1. Displaying output',
        code: '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Welcome to SkillTrack";\n    return 0;\n}',
        output: 'Welcome to SkillTrack'
      },
      {
        heading: '2. Reading input',
        code: 'int age;\ncin >> age;\ncout << "Age: " << age;',
        output: 'Input: 20\nAge: 20'
      },
      {
        heading: '3. Reading a full line',
        code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nstring name;\ngetline(cin, name);\ncout << name;',
        output: 'Input: Niharika Kuraku\nNiharika Kuraku'
      },
      {
        heading: '4. Common stream objects',
        points: [
          'cin – Standard input.',
          'cout – Standard output.',
          'cerr – Standard error.',
          'clog – Buffered diagnostic output.'
        ]
      }
    ]
  },

  'Operators': {
    description: 'C++ operators perform calculations, comparisons, logical operations and assignments.',
    sections: [
      {
        heading: '1. Arithmetic operators',
        code: 'int a = 10, b = 3;\ncout << a + b << endl;\ncout << a - b << endl;\ncout << a * b << endl;\ncout << a / b << endl;\ncout << a % b;',
        output: '13\n7\n30\n3\n1'
      },
      {
        heading: '2. Relational operators',
        points: [
          '== Equal to.',
          '!= Not equal to.',
          '> Greater than.',
          '< Less than.',
          '>= Greater than or equal to.',
          '<= Less than or equal to.'
        ]
      },
      {
        heading: '3. Logical operators',
        code: 'int age = 20;\ncout << (age > 18 && age < 30) << endl;\ncout << (age < 18 || age == 20) << endl;\ncout << !(age < 18);',
        output: '1\n1\n1'
      },
      {
        heading: '4. Increment and decrement',
        code: 'int x = 5;\nx++;\ncout << x << endl;\nx--;\ncout << x;',
        output: '6\n5'
      }
    ]
  },

  'Conditional Statements': {
    description: 'Conditional statements allow a C++ program to make decisions based on conditions.',
    sections: [
      {
        heading: '1. if statement',
        code: 'int age = 20;\nif (age >= 18) {\n    cout << "Adult";\n}',
        output: 'Adult'
      },
      {
        heading: '2. if-else statement',
        code: 'int number = 7;\nif (number % 2 == 0) {\n    cout << "Even";\n} else {\n    cout << "Odd";\n}',
        output: 'Odd'
      },
      {
        heading: '3. else-if ladder',
        code: 'int marks = 85;\nif (marks >= 90) {\n    cout << "A";\n} else if (marks >= 75) {\n    cout << "B";\n} else {\n    cout << "C";\n}',
        output: 'B'
      },
      {
        heading: '4. switch statement',
        code: 'int day = 2;\nswitch (day) {\n    case 1: cout << "Monday"; break;\n    case 2: cout << "Tuesday"; break;\n    default: cout << "Other day";\n}',
        output: 'Tuesday'
      }
    ]
  },

  'Loops': {
    description: 'Loops execute statements repeatedly based on a condition.',
    sections: [
      {
        heading: '1. for loop',
        code: 'for (int i = 1; i <= 5; i++) {\n    cout << i << " ";\n}',
        output: '1 2 3 4 5'
      },
      {
        heading: '2. while loop',
        code: 'int i = 1;\nwhile (i <= 3) {\n    cout << i << " ";\n    i++;\n}',
        output: '1 2 3'
      },
      {
        heading: '3. do-while loop',
        code: 'int i = 1;\ndo {\n    cout << i << " ";\n    i++;\n} while (i <= 3);',
        output: '1 2 3'
      },
      {
        heading: '4. break and continue',
        code: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    cout << i << " ";\n}',
        output: '1 2 4'
      }
    ]
  },

  'Arrays': {
    description: 'Arrays store multiple values of the same type in a fixed-size sequence.',
    sections: [
      {
        heading: '1. Creating an array',
        code: 'int numbers[4] = {10, 20, 30, 40};\ncout << numbers[0];',
        output: '10'
      },
      {
        heading: '2. Traversing an array',
        code: 'int numbers[] = {10, 20, 30};\nfor (int number : numbers) {\n    cout << number << " ";\n}',
        output: '10 20 30'
      },
      {
        heading: '3. Two-dimensional arrays',
        code: 'int matrix[2][2] = {{1, 2}, {3, 4}};\ncout << matrix[1][0];',
        output: '3'
      },
      {
        heading: '4. Array operations',
        points: [
          'Access elements using indexes.',
          'Update values.',
          'Traverse using loops.',
          'Search and sort elements.'
        ]
      }
    ]
  },

  'Strings': {
    description: 'C++ provides the string class for convenient text storage and manipulation.',
    sections: [
      {
        heading: '1. Creating a string',
        code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string name = "Niharika";\n    cout << name;\n    return 0;\n}',
        output: 'Niharika'
      },
      {
        heading: '2. String methods',
        code: 'string text = "SkillTrack";\ncout << text.length() << endl;\ncout << text.substr(0, 5);',
        output: '10\nSkill'
      },
      {
        heading: '3. Joining strings',
        code: 'string first = "Hello";\nstring second = " Java";\ncout << first + second;',
        output: 'Hello Java'
      },
      {
        heading: '4. Comparing strings',
        code: 'string a = "Java";\nstring b = "Java";\ncout << (a == b);',
        output: '1'
      }
    ]
  },

  // ================= C++ INTERMEDIATE =================

  'Functions': {
    description: 'Functions are reusable blocks of code that perform particular tasks.',
    sections: [
      {
        heading: '1. Defining a function',
        code: '#include <iostream>\nusing namespace std;\nvoid greet() {\n    cout << "Hello!";\n}\nint main() {\n    greet();\n    return 0;\n}',
        output: 'Hello!'
      },
      {
        heading: '2. Function with parameters',
        code: 'int add(int a, int b) {\n    return a + b;\n}\ncout << add(10, 20);',
        output: '30'
      },
      {
        heading: '3. Function overloading',
        code: 'int add(int a, int b) {\n    return a + b;\n}\ndouble add(double a, double b) {\n    return a + b;\n}\ncout << add(2, 3) << endl;\ncout << add(2.5, 3.5);',
        output: '5\n6'
      },
      {
        heading: '4. Default arguments',
        code: 'int greet(int count = 1) {\n    return count;\n}\ncout << greet();',
        output: '1'
      }
    ]
  },

  'References': {
    description: 'A reference is another name for an existing variable.',
    sections: [
      {
        heading: '1. Creating a reference',
        code: 'int number = 10;\nint &ref = number;\ncout << ref;',
        output: '10'
      },
      {
        heading: '2. Modifying through a reference',
        code: 'int number = 10;\nint &ref = number;\nref = 50;\ncout << number;',
        output: '50'
      },
      {
        heading: '3. Passing by reference',
        code: 'void update(int &value) {\n    value = 100;\n}\nint number = 10;\nupdate(number);\ncout << number;',
        output: '100'
      },
      {
        heading: '4. Reference rules',
        points: [
          'A reference must be initialised when declared.',
          'It refers to an existing object.',
          'It cannot later be reseated to refer to another object.',
          'References are commonly used in function parameters.'
        ]
      }
    ]
  },

  'Pointers': {
    description: 'Pointers store memory addresses and allow programs to work with objects through those addresses.',
    sections: [
      {
        heading: '1. Creating a pointer',
        code: 'int number = 10;\nint *ptr = &number;\ncout << *ptr;',
        output: '10'
      },
      {
        heading: '2. Pointer operations',
        points: [
          '& – Gets an address.',
          '* – Accesses the pointed-to value.',
          'nullptr – Represents a null pointer.',
          '-> – Accesses a member through a pointer to an object.'
        ]
      },
      {
        heading: '3. Dynamic allocation',
        code: 'int *ptr = new int(50);\ncout << *ptr;\ndelete ptr;\nptr = nullptr;',
        output: '50'
      },
      {
        heading: '4. Smart pointer introduction',
        content: 'Modern C++ provides smart pointers such as unique_ptr and shared_ptr to help manage dynamically allocated objects.'
      }
    ]
  },

  'Classes and Objects': {
    description: 'Classes define data and behaviour, while objects are instances of classes.',
    sections: [
      {
        heading: '1. Creating a class',
        code: '#include <iostream>\nusing namespace std;\nclass Student {\npublic:\n    string name = "Niharika";\n    void display() {\n        cout << name;\n    }\n};\nint main() {\n    Student s;\n    s.display();\n    return 0;\n}',
        output: 'Niharika'
      },
      {
        heading: '2. Access specifiers',
        points: [
          'public – Accessible from outside the class.',
          'private – Accessible only within the class and its friends.',
          'protected – Accessible within the class, its friends and derived classes.'
        ]
      },
      {
        heading: '3. Encapsulation',
        content: 'Encapsulation combines data and methods in a class and controls access to internal data.'
      },
      {
        heading: '4. Creating objects',
        code: 'class Car {\npublic:\n    string brand;\n};\nCar first;\nfirst.brand = "Toyota";\ncout << first.brand;',
        output: 'Toyota'
      }
    ]
  },

  'Constructors and Destructors': {
    description: 'Constructors initialise objects, while destructors perform cleanup when objects are destroyed.',
    sections: [
      {
        heading: '1. Constructor',
        code: 'class Student {\npublic:\n    Student() {\n        cout << "Created";\n    }\n};\nint main() {\n    Student s;\n}',
        output: 'Created'
      },
      {
        heading: '2. Parameterized constructor',
        code: 'class Student {\npublic:\n    string name;\n    Student(string n) {\n        name = n;\n    }\n};\nStudent s("Niharika");\ncout << s.name;',
        output: 'Niharika'
      },
      {
        heading: '3. Destructor',
        code: 'class Demo {\npublic:\n    ~Demo() {\n        cout << "Destroyed";\n    }\n};\nint main() {\n    Demo d;\n}',
        output: 'Destroyed'
      },
      {
        heading: '4. Important rules',
        points: [
          'Constructor name matches the class name.',
          'A constructor has no return type.',
          'A class has one destructor.',
          'A destructor has no parameters.',
          'Destructors are called when objects are destroyed.'
        ]
      }
    ]
  },

  'Inheritance': {
    description: 'Inheritance allows a derived class to reuse and extend the functionality of a base class.',
    sections: [
      {
        heading: '1. Basic inheritance',
        code: 'class Animal {\npublic:\n    void eat() {\n        cout << "Eating";\n    }\n};\nclass Dog : public Animal {};\nint main() {\n    Dog d;\n    d.eat();\n}',
        output: 'Eating'
      },
      {
        heading: '2. Types of inheritance',
        points: [
          'Single inheritance.',
          'Multilevel inheritance.',
          'Multiple inheritance.',
          'Hierarchical inheritance.',
          'Hybrid inheritance.'
        ]
      },
      {
        heading: '3. Access modes',
        points: [
          'Public inheritance.',
          'Protected inheritance.',
          'Private inheritance.'
        ]
      },
      {
        heading: '4. Benefits',
        points: [
          'Code reuse.',
          'Extensibility.',
          'Clear class relationships.',
          'Supports runtime polymorphism with virtual functions.'
        ]
      }
    ]
  },

  'Polymorphism': {
    description: 'Polymorphism allows the same interface to produce different behaviour depending on the object or arguments.',
    sections: [
      {
        heading: '1. Compile-time polymorphism',
        content: 'Function and operator overloading are examples of compile-time polymorphism.',
        code: 'int add(int a, int b) {\n    return a + b;\n}\ndouble add(double a, double b) {\n    return a + b;\n}\ncout << add(2, 3);',
        output: '5'
      },
      {
        heading: '2. Runtime polymorphism',
        content: 'Virtual functions allow a call through a base-class pointer or reference to use the derived class implementation.',
        code: 'class Animal {\npublic:\n    virtual void sound() {\n        cout << "Animal";\n    }\n};\nclass Dog : public Animal {\npublic:\n    void sound() override {\n        cout << "Bark";\n    }\n};\nDog d;\nAnimal &a = d;\na.sound();',
        output: 'Bark'
      },
      {
        heading: '3. Virtual functions',
        points: [
          'Declared using the virtual keyword.',
          'Support runtime method dispatch.',
          'Can be overridden in derived classes.',
          'Use override to express the intention to override.'
        ]
      }
    ]
  },

  // ================= C++ ADVANCED =================

  'Operator Overloading': {
    description: 'Operator overloading allows operators to work with user-defined types.',
    sections: [
      {
        heading: '1. Overloading the + operator',
        code: '#include <iostream>\nusing namespace std;\nclass Number {\npublic:\n    int value;\n    Number(int v) : value(v) {}\n    Number operator+(const Number &other) {\n        return Number(value + other.value);\n    }\n};\nint main() {\n    Number a(10), b(20);\n    Number c = a + b;\n    cout << c.value;\n    return 0;\n}',
        output: '30'
      },
      {
        heading: '2. Why overload operators?',
        points: [
          'Makes custom types easier to use.',
          'Can improve code readability.',
          'Allows natural expressions for objects.',
          'Should preserve intuitive operator meaning.'
        ]
      },
      {
        heading: '3. Restrictions',
        points: [
          'You cannot create a completely new operator symbol.',
          'At least one operand must be a user-defined type.',
          'Operator precedence and associativity cannot be changed.',
          'Some operators cannot be overloaded.'
        ]
      }
    ]
  },

  'Templates': {
    description: 'Templates allow reusable functions and classes to work with different data types.',
    sections: [
      {
        heading: '1. Function template',
        code: '#include <iostream>\nusing namespace std;\ntemplate <typename T>\nT add(T a, T b) {\n    return a + b;\n}\nint main() {\n    cout << add(10, 20) << endl;\n    cout << add(2.5, 3.5);\n    return 0;\n}',
        output: '30\n6'
      },
      {
        heading: '2. Class template',
        code: 'template <typename T>\nclass Box {\npublic:\n    T value;\n};\nBox<int> b;\nb.value = 100;\ncout << b.value;',
        output: '100'
      },
      {
        heading: '3. Benefits',
        points: [
          'Code reuse.',
          'Compile-time type checking.',
          'Less duplication.',
          'Useful for generic data structures and algorithms.'
        ]
      }
    ]
  },

  'Exception Handling': {
    description: 'C++ exception handling manages exceptional situations using try, throw and catch.',
    sections: [
      {
        heading: '1. try and catch',
        code: '#include <iostream>\nusing namespace std;\nint main() {\n    try {\n        throw 10;\n    } catch (int value) {\n        cout << "Error: " << value;\n    }\n    return 0;\n}',
        output: 'Error: 10'
      },
      {
        heading: '2. Multiple catch blocks',
        code: 'try {\n    throw 3.14;\n} catch (int e) {\n    cout << "Integer error";\n} catch (double e) {\n    cout << "Double error";\n}',
        output: 'Double error'
      },
      {
        heading: '3. Standard exceptions',
        points: [
          'std::exception – Common exception base class.',
          'std::runtime_error – Runtime-related error.',
          'std::out_of_range – Invalid range access.',
          'std::invalid_argument – Invalid argument.'
        ]
      },
      {
        heading: '4. Best practices',
        points: [
          'Catch exceptions by reference when appropriate.',
          'Use standard exception types.',
          'Avoid using exceptions for normal control flow.',
          'Keep resources safe using RAII.'
        ]
      }
    ]
  },

  'STL': {
    description: 'The Standard Template Library provides containers, algorithms and iterators for common programming tasks.',
    sections: [
      {
        heading: '1. vector',
        code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> numbers = {10, 20, 30};\n    numbers.push_back(40);\n    for (int n : numbers) cout << n << " ";\n    return 0;\n}',
        output: '10 20 30 40'
      },
      {
        heading: '2. set',
        code: '#include <set>\n#include <iostream>\nusing namespace std;\nint main() {\n    set<int> values = {3, 1, 3, 2};\n    for (int n : values) cout << n << " ";\n    return 0;\n}',
        output: '1 2 3'
      },
      {
        heading: '3. map',
        code: '#include <map>\n#include <iostream>\nusing namespace std;\nint main() {\n    map<string, int> marks;\n    marks["Anu"] = 90;\n    cout << marks["Anu"];\n    return 0;\n}',
        output: '90'
      },
      {
        heading: '4. Algorithms',
        code: '#include <algorithm>\n#include <vector>\n#include <iostream>\nusing namespace std;\nint main() {\n    vector<int> numbers = {3, 1, 2};\n    sort(numbers.begin(), numbers.end());\n    for (int n : numbers) cout << n << " ";\n    return 0;\n}',
        output: '1 2 3'
      },
      {
        heading: '5. Common STL components',
        points: [
          'vector – Dynamic array.',
          'list – Doubly linked list.',
          'set – Unique sorted elements.',
          'map – Sorted key-value pairs.',
          'queue – First-in, first-out structure.',
          'stack – Last-in, first-out structure.',
          'sort() – Sorts a range.'
        ]
      }
    ]
  },

  'File Handling': {
    description: 'C++ file handling uses stream classes to read and write files.',
    sections: [
      {
        heading: '1. Writing to a file',
        code: '#include <iostream>\n#include <fstream>\nusing namespace std;\nint main() {\n    ofstream file("data.txt");\n    file << "Hello C++";\n    file.close();\n    return 0;\n}',
        output: 'Creates data.txt containing Hello C++.'
      },
      {
        heading: '2. Reading a file',
        code: '#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\nint main() {\n    ifstream file("data.txt");\n    string line;\n    while (getline(file, line)) {\n        cout << line;\n    }\n    file.close();\n    return 0;\n}',
        output: 'Hello C++'
      },
      {
        heading: '3. File stream classes',
        points: [
          'ifstream – Reads from files.',
          'ofstream – Writes to files.',
          'fstream – Reads and writes files.'
        ]
      },
      {
        heading: '4. Best practices',
        points: [
          'Check whether a file opened successfully.',
          'Close files when finished, or use RAII.',
          'Handle missing files.',
          'Choose the correct file opening mode.'
        ]
      }
    ]
  },

  'Smart Pointers': {
    description: 'Smart pointers manage dynamically allocated objects automatically using ownership rules.',
    sections: [
      {
        heading: '1. unique_ptr',
        code: '#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    unique_ptr<int> ptr = make_unique<int>(100);\n    cout << *ptr;\n    return 0;\n}',
        output: '100'
      },
      {
        heading: '2. shared_ptr',
        code: '#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    shared_ptr<int> first = make_shared<int>(50);\n    shared_ptr<int> second = first;\n    cout << second.use_count();\n    return 0;\n}',
        output: '2'
      },
      {
        heading: '3. weak_ptr',
        content: 'weak_ptr observes an object managed by shared_ptr without increasing its ownership count. It can help prevent reference cycles.'
      },
      {
        heading: '4. Benefits',
        points: [
          'Automatic resource cleanup.',
          'Reduces memory leaks.',
          'Expresses ownership clearly.',
          'Helps write safer modern C++.'
        ]
      }
    ]
  },

  'C++ Projects': {
    description: 'Build practical C++ projects to apply object-oriented programming and STL concepts.',
    sections: [
      {
        heading: '1. Student management system',
        points: [
          'Create a Student class.',
          'Store student details and marks.',
          'Add search and update operations.',
          'Save records in a file.'
        ]
      },
      {
        heading: '2. Banking application',
        points: [
          'Create account objects.',
          'Implement deposit and withdrawal.',
          'Display account balances.',
          'Validate transactions.'
        ]
      },
      {
        heading: '3. Library management system',
        points: [
          'Store book details.',
          'Track issued and returned books.',
          'Search books by title.',
          'Use classes and file handling.'
        ]
      },
      {
        heading: '4. Skills to practise',
        points: [
          'Classes and objects.',
          'Inheritance and polymorphism.',
          'STL containers and algorithms.',
          'File handling.',
          'Exception handling.'
        ]
      }
    ]
  },

  // ================= JAVASCRIPT BEGINNER =================

  'Introduction to JavaScript': {
    description: 'JavaScript is a programming language used to make websites interactive and build web applications.',
    sections: [
      {
        heading: '1. What is JavaScript?',
        content: 'JavaScript runs in web browsers and other environments such as Node.js. It can respond to user actions, update web pages and communicate with servers.'
      },
      {
        heading: '2. Features',
        points: [
          'Dynamic programming language.',
          'Works with HTML and CSS.',
          'Supports event handling.',
          'Supports asynchronous programming.',
          'Can run in browsers and on servers.'
        ]
      },
      {
        heading: '3. First JavaScript program',
        code: 'console.log("Hello, World!");',
        output: 'Hello, World!'
      },
      {
        heading: '4. Applications',
        points: [
          'Interactive websites.',
          'Frontend development.',
          'Backend development using Node.js.',
          'Web applications.',
          'Mobile and desktop applications.'
        ]
      }
    ]
  },

  'Variables and Data Types': {
    description: 'JavaScript variables store values, and data types describe the kind of values being stored.',
    sections: [
      {
        heading: '1. Declaring variables',
        code: 'let name = "Niharika";\nconst age = 20;\nvar city = "Guntur";\n\nconsole.log(name);\nconsole.log(age);\nconsole.log(city);',
        output: 'Niharika\n20\nGuntur'
      },
      {
        heading: '2. let, const and var',
        points: [
          'let – Block-scoped variable that can be reassigned.',
          'const – Block-scoped binding that cannot be reassigned.',
          'var – Function-scoped or globally scoped variable.'
        ]
      },
      {
        heading: '3. Primitive data types',
        points: [
          'String – Text.',
          'Number – Numeric values.',
          'Boolean – true or false.',
          'Undefined – Variable declared without a value.',
          'Null – Intentional absence of a value.',
          'BigInt – Large integers.',
          'Symbol – Unique identifiers.'
        ]
      },
      {
        heading: '4. Checking data types',
        code: 'let age = 20;\nlet name = "Niharika";\nconsole.log(typeof age);\nconsole.log(typeof name);',
        output: 'number\nstring'
      }
    ]
  },

  'Operators': {
    description: 'JavaScript operators perform calculations, comparisons, assignments and logical operations.',
    sections: [
      {
        heading: '1. Arithmetic operators',
        code: 'let a = 10;\nlet b = 3;\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);\nconsole.log(a % b);',
        output: '13\n7\n30\n3.3333333333333335\n1'
      },
      {
        heading: '2. Comparison operators',
        points: [
          '== – Equality with type conversion.',
          '=== – Strict equality without type conversion.',
          '!= – Inequality with type conversion.',
          '!== – Strict inequality.',
          '> and < – Greater than and less than.',
          '>= and <= – Greater than or equal to and less than or equal to.'
        ]
      },
      {
        heading: '3. Logical operators',
        code: 'let age = 20;\nconsole.log(age > 18 && age < 30);\nconsole.log(age < 18 || age === 20);\nconsole.log(!(age < 18));',
        output: 'true\ntrue\ntrue'
      },
      {
        heading: '4. Assignment operators',
        code: 'let x = 10;\nx += 5;\nconsole.log(x);\nx *= 2;\nconsole.log(x);',
        output: '15\n30'
      }
    ]
  },

  'Input and Output': {
    description: 'JavaScript can receive user input and display information using browser and runtime features.',
    sections: [
      {
        heading: '1. Console output',
        code: 'console.log("Hello");\nconsole.warn("Warning");\nconsole.error("Error");',
        output: 'Displays a message, warning and error in the console.'
      },
      {
        heading: '2. Alert',
        code: 'alert("Welcome to SkillTrack!");',
        output: 'Displays a browser alert dialog.'
      },
      {
        heading: '3. Prompt',
        code: 'let name = prompt("Enter your name:");\nconsole.log("Hello " + name);',
        output: 'If the user enters Niharika:\nHello Niharika'
      },
      {
        heading: '4. Input from an HTML form',
        content: 'In web applications, JavaScript commonly reads input from HTML elements using the DOM and event listeners.'
      }
    ]
  },

  'Conditional Statements': {
    description: 'Conditional statements execute different code depending on whether a condition is true or false.',
    sections: [
      {
        heading: '1. if statement',
        code: 'let age = 20;\nif (age >= 18) {\n    console.log("Adult");\n}',
        output: 'Adult'
      },
      {
        heading: '2. if-else statement',
        code: 'let number = 7;\nif (number % 2 === 0) {\n    console.log("Even");\n} else {\n    console.log("Odd");\n}',
        output: 'Odd'
      },
      {
        heading: '3. else-if ladder',
        code: 'let marks = 85;\nif (marks >= 90) {\n    console.log("A");\n} else if (marks >= 75) {\n    console.log("B");\n} else {\n    console.log("C");\n}',
        output: 'B'
      },
      {
        heading: '4. switch statement',
        code: 'let day = 2;\nswitch (day) {\n    case 1:\n        console.log("Monday");\n        break;\n    case 2:\n        console.log("Tuesday");\n        break;\n    default:\n        console.log("Other day");\n}',
        output: 'Tuesday'
      }
    ]
  },

  'Loops': {
    description: 'Loops repeat a block of code while a condition is satisfied or while elements remain.',
    sections: [
      {
        heading: '1. for loop',
        code: 'for (let i = 1; i <= 5; i++) {\n    console.log(i);\n}',
        output: '1\n2\n3\n4\n5'
      },
      {
        heading: '2. while loop',
        code: 'let i = 1;\nwhile (i <= 3) {\n    console.log(i);\n    i++;\n}',
        output: '1\n2\n3'
      },
      {
        heading: '3. do-while loop',
        code: 'let i = 1;\ndo {\n    console.log(i);\n    i++;\n} while (i <= 3);',
        output: '1\n2\n3'
      },
      {
        heading: '4. for...of loop',
        code: 'let fruits = ["Apple", "Mango", "Orange"];\nfor (let fruit of fruits) {\n    console.log(fruit);\n}',
        output: 'Apple\nMango\nOrange'
      },
      {
        heading: '5. break and continue',
        code: 'for (let i = 1; i <= 5; i++) {\n    if (i === 3) continue;\n    if (i === 5) break;\n    console.log(i);\n}',
        output: '1\n2\n4'
      }
    ]
  },

  'Functions': {
    description: 'Functions are reusable blocks of code that perform specific tasks.',
    sections: [
      {
        heading: '1. Function declaration',
        code: 'function greet() {\n    console.log("Hello!");\n}\ngreet();',
        output: 'Hello!'
      },
      {
        heading: '2. Function parameters and return',
        code: 'function add(a, b) {\n    return a + b;\n}\nconsole.log(add(10, 20));',
        output: '30'
      },
      {
        heading: '3. Function expression',
        code: 'const multiply = function(a, b) {\n    return a * b;\n};\nconsole.log(multiply(4, 5));',
        output: '20'
      },
      {
        heading: '4. Arrow functions',
        code: 'const square = number => number * number;\nconsole.log(square(5));',
        output: '25'
      }
    ]
  },

  'Arrays': {
    description: 'Arrays store multiple values in an ordered collection.',
    sections: [
      {
        heading: '1. Creating an array',
        code: 'let fruits = ["Apple", "Mango", "Orange"];\nconsole.log(fruits[0]);\nconsole.log(fruits[1]);',
        output: 'Apple\nMango'
      },
      {
        heading: '2. Adding and removing elements',
        code: 'let numbers = [10, 20];\nnumbers.push(30);\nnumbers.pop();\nconsole.log(numbers);',
        output: '[10, 20]'
      },
      {
        heading: '3. Array length',
        code: 'let numbers = [10, 20, 30];\nconsole.log(numbers.length);',
        output: '3'
      },
      {
        heading: '4. Traversing arrays',
        code: 'let numbers = [1, 2, 3];\nnumbers.forEach(number => console.log(number));',
        output: '1\n2\n3'
      }
    ]
  },

  'Objects': {
    description: 'Objects store related information as key-value pairs.',
    sections: [
      {
        heading: '1. Creating an object',
        code: 'let student = {\n    name: "Niharika",\n    age: 20,\n    branch: "Data Science"\n};\nconsole.log(student.name);',
        output: 'Niharika'
      },
      {
        heading: '2. Accessing properties',
        code: 'let student = { name: "Anu", age: 20 };\nconsole.log(student["name"]);\nconsole.log(student.age);',
        output: 'Anu\n20'
      },
      {
        heading: '3. Adding and updating properties',
        code: 'let student = { name: "Anu" };\nstudent.age = 20;\nstudent.name = "Ravi";\nconsole.log(student);',
        output: '{ name: "Ravi", age: 20 }'
      },
      {
        heading: '4. Object methods',
        code: 'let person = {\n    name: "Niharika",\n    greet() {\n        return "Hello " + this.name;\n    }\n};\nconsole.log(person.greet());',
        output: 'Hello Niharika'
      }
    ]
  },

  // ================= JAVASCRIPT INTERMEDIATE =================

  'Array Methods': {
    description: 'JavaScript array methods help transform, search, filter and process arrays.',
    sections: [
      {
        heading: '1. map()',
        content: 'map() creates a new array by transforming every element.',
        code: 'let numbers = [1, 2, 3];\nlet doubled = numbers.map(n => n * 2);\nconsole.log(doubled);',
        output: '[2, 4, 6]'
      },
      {
        heading: '2. filter()',
        content: 'filter() creates a new array containing elements that satisfy a condition.',
        code: 'let numbers = [1, 2, 3, 4, 5];\nlet result = numbers.filter(n => n > 2);\nconsole.log(result);',
        output: '[3, 4, 5]'
      },
      {
        heading: '3. reduce()',
        content: 'reduce() combines array elements into one accumulated result.',
        code: 'let numbers = [10, 20, 30];\nlet total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total);',
        output: '60'
      },
      {
        heading: '4. find() and includes()',
        code: 'let numbers = [10, 20, 30];\nconsole.log(numbers.find(n => n > 15));\nconsole.log(numbers.includes(20));',
        output: '20\ntrue'
      }
    ]
  },

  'String Methods': {
    description: 'JavaScript string methods help search, modify and extract text.',
    sections: [
      {
        heading: '1. length and case conversion',
        code: 'let text = "SkillTrack";\nconsole.log(text.length);\nconsole.log(text.toUpperCase());\nconsole.log(text.toLowerCase());',
        output: '10\nSKILLTRACK\nskilltrack'
      },
      {
        heading: '2. Extracting text',
        code: 'let text = "JavaScript";\nconsole.log(text.slice(0, 4));\nconsole.log(text.substring(4, 10));',
        output: 'Java\nScript'
      },
      {
        heading: '3. Searching strings',
        code: 'let text = "Learn JavaScript";\nconsole.log(text.includes("Java"));\nconsole.log(text.indexOf("Script"));',
        output: 'true\n11'
      },
      {
        heading: '4. Replacing and trimming',
        code: 'let text = "  Hello World  ";\nconsole.log(text.trim());\nconsole.log(text.replace("World", "JavaScript"));',
        output: 'Hello World\n  Hello JavaScript  '
      }
    ]
  },

  'DOM Manipulation': {
    description: 'The Document Object Model allows JavaScript to access and change HTML page elements.',
    sections: [
      {
        heading: '1. Selecting elements',
        code: 'document.getElementById("title");\ndocument.querySelector(".message");\ndocument.querySelectorAll("p");'
      },
      {
        heading: '2. Changing content',
        code: '<h1 id="title">Old Text</h1>\n\nconst title = document.getElementById("title");\ntitle.textContent = "Welcome to SkillTrack";',
        output: 'The heading displays Welcome to SkillTrack.'
      },
      {
        heading: '3. Changing styles',
        code: 'const title = document.getElementById("title");\ntitle.style.color = "blue";\ntitle.style.fontSize = "30px";'
      },
      {
        heading: '4. Creating elements',
        code: 'const paragraph = document.createElement("p");\nparagraph.textContent = "New paragraph";\ndocument.body.appendChild(paragraph);'
      }
    ]
  },

  'Events': {
    description: 'Events allow JavaScript to respond to user actions such as clicks, typing and form submission.',
    sections: [
      {
        heading: '1. Click event',
        code: '<button id="btn">Click Me</button>\n\nconst button = document.getElementById("btn");\nbutton.addEventListener("click", () => {\n    alert("Button clicked!");\n});',
        output: 'An alert appears when the button is clicked.'
      },
      {
        heading: '2. Input event',
        code: '<input id="name" />\n\nconst input = document.getElementById("name");\ninput.addEventListener("input", event => {\n    console.log(event.target.value);\n});',
        output: 'Displays the typed value in the console.'
      },
      {
        heading: '3. Form submission',
        code: 'const form = document.querySelector("form");\nform.addEventListener("submit", event => {\n    event.preventDefault();\n    console.log("Form submitted");\n});'
      },
      {
        heading: '4. Common events',
        points: [
          'click – Mouse click.',
          'input – Input value changes.',
          'change – Value is committed.',
          'submit – Form submission.',
          'keydown – Keyboard key pressed.',
          'mouseover – Pointer enters an element.'
        ]
      }
    ]
  },

  'ES6 Features': {
    description: 'ES6 introduced modern JavaScript features that make code cleaner and easier to maintain.',
    sections: [
      {
        heading: '1. let and const',
        code: 'let age = 20;\nconst name = "Niharika";\nconsole.log(name, age);',
        output: 'Niharika 20'
      },
      {
        heading: '2. Arrow functions',
        code: 'const add = (a, b) => a + b;\nconsole.log(add(10, 20));',
        output: '30'
      },
      {
        heading: '3. Template literals',
        code: 'let name = "Niharika";\nconsole.log(`Hello ${name}`);',
        output: 'Hello Niharika'
      },
      {
        heading: '4. Other features',
        points: [
          'Destructuring.',
          'Spread and rest operators.',
          'Classes.',
          'Modules.',
          'Promises.',
          'Default parameters.'
        ]
      }
    ]
  },

  'Destructuring': {
    description: 'Destructuring extracts values from arrays and properties from objects into variables.',
    sections: [
      {
        heading: '1. Array destructuring',
        code: 'let colors = ["Red", "Blue", "Green"];\nlet [first, second] = colors;\nconsole.log(first);\nconsole.log(second);',
        output: 'Red\nBlue'
      },
      {
        heading: '2. Object destructuring',
        code: 'let student = { name: "Niharika", age: 20 };\nlet { name, age } = student;\nconsole.log(name);\nconsole.log(age);',
        output: 'Niharika\n20'
      },
      {
        heading: '3. Default values',
        code: 'let [a = 10, b = 20] = [5];\nconsole.log(a, b);',
        output: '5 20'
      },
      {
        heading: '4. Renaming properties',
        code: 'let student = { name: "Anu" };\nlet { name: studentName } = student;\nconsole.log(studentName);',
        output: 'Anu'
      }
    ]
  },

  'Promises': {
    description: 'Promises represent the eventual success or failure of an asynchronous operation.',
    sections: [
      {
        heading: '1. Creating a promise',
        code: 'const promise = new Promise((resolve, reject) => {\n    resolve("Task completed");\n});\npromise.then(result => console.log(result));',
        output: 'Task completed'
      },
      {
        heading: '2. Promise states',
        points: [
          'Pending – Operation is still running.',
          'Fulfilled – Operation completed successfully.',
          'Rejected – Operation failed.'
        ]
      },
      {
        heading: '3. then() and catch()',
        code: 'Promise.resolve(100)\n    .then(value => value * 2)\n    .then(result => console.log(result))\n    .catch(error => console.log(error));',
        output: '200'
      },
      {
        heading: '4. finally()',
        content: 'finally() runs after a promise settles, whether it is fulfilled or rejected.'
      }
    ]
  },

  // ================= JAVASCRIPT ADVANCED =================

  'Async and Await': {
    description: 'async and await provide a readable way to write asynchronous JavaScript code using promises.',
    sections: [
      {
        heading: '1. async function',
        code: 'async function greet() {\n    return "Hello!";\n}\ngreet().then(result => console.log(result));',
        output: 'Hello!'
      },
      {
        heading: '2. await keyword',
        code: 'function getData() {\n    return Promise.resolve("Data received");\n}\nasync function showData() {\n    const result = await getData();\n    console.log(result);\n}\nshowData();',
        output: 'Data received'
      },
      {
        heading: '3. Handling errors',
        code: 'async function run() {\n    try {\n        const result = await Promise.resolve("Success");\n        console.log(result);\n    } catch (error) {\n        console.log(error);\n    }\n}\nrun();',
        output: 'Success'
      },
      {
        heading: '4. Parallel operations',
        content: 'Promise.all() can run multiple independent promise operations concurrently and wait for all of them to complete.'
      }
    ]
  },

  'Fetch API': {
    description: 'The Fetch API allows JavaScript to send HTTP requests and receive data from servers.',
    sections: [
      {
        heading: '1. Fetching data',
        code: 'fetch("https://jsonplaceholder.typicode.com/users/1")\n    .then(response => response.json())\n    .then(data => console.log(data.name))\n    .catch(error => console.error(error));',
        output: 'Displays the returned user name when the request succeeds.'
      },
      {
        heading: '2. Using async and await',
        code: 'async function getUser() {\n    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");\n    const data = await response.json();\n    console.log(data.name);\n}\ngetUser();'
      },
      {
        heading: '3. HTTP methods',
        points: [
          'GET – Retrieve data.',
          'POST – Create or submit data.',
          'PUT – Replace a resource.',
          'PATCH – Partially update a resource.',
          'DELETE – Delete a resource.'
        ]
      },
      {
        heading: '4. Important checks',
        content: 'Fetch does not reject automatically for HTTP error statuses such as 404. Check response.ok before processing the response.'
      }
    ]
  },

  'Error Handling': {
    description: 'Error handling helps JavaScript applications detect and respond to unexpected problems.',
    sections: [
      {
        heading: '1. try and catch',
        code: 'try {\n    let result = riskyOperation();\n} catch (error) {\n    console.log("Something went wrong");\n}',
        output: 'The catch block runs if riskyOperation throws an error.'
      },
      {
        heading: '2. throw',
        code: 'function checkAge(age) {\n    if (age < 18) {\n        throw new Error("Not eligible");\n    }\n    return "Eligible";\n}\ntry {\n    console.log(checkAge(15));\n} catch (error) {\n    console.log(error.message);\n}',
        output: 'Not eligible'
      },
      {
        heading: '3. finally',
        content: 'finally executes after try and catch processing, whether an error occurs or not.'
      },
      {
        heading: '4. Common error types',
        points: [
          'SyntaxError – Invalid syntax.',
          'ReferenceError – Invalid or unavailable reference.',
          'TypeError – Operation on an incompatible value.',
          'RangeError – Value outside an allowed range.'
        ]
      }
    ]
  },

  'Closures': {
    description: 'A closure allows a function to remember variables from its outer lexical scope even after that outer function has finished.',
    sections: [
      {
        heading: '1. Creating a closure',
        code: 'function outer() {\n    let message = "Hello";\n    function inner() {\n        console.log(message);\n    }\n    return inner;\n}\nconst greet = outer();\ngreet();',
        output: 'Hello'
      },
      {
        heading: '2. Private data',
        code: 'function counter() {\n    let count = 0;\n    return function() {\n        count++;\n        return count;\n    };\n}\nconst next = counter();\nconsole.log(next());\nconsole.log(next());',
        output: '1\n2'
      },
      {
        heading: '3. Uses of closures',
        points: [
          'Maintaining private state.',
          'Creating function factories.',
          'Callbacks and event handlers.',
          'Preserving data between function calls.'
        ]
      }
    ]
  },

  'Callbacks': {
    description: 'A callback is a function passed to another function to be called later.',
    sections: [
      {
        heading: '1. Simple callback',
        code: 'function greet(name, callback) {\n    console.log("Hello " + name);\n    callback();\n}\nfunction done() {\n    console.log("Finished");\n}\ngreet("Niharika", done);',
        output: 'Hello Niharika\nFinished'
      },
      {
        heading: '2. Asynchronous callback',
        code: 'setTimeout(() => {\n    console.log("Task completed");\n}, 1000);',
        output: 'Task completed after approximately one second.'
      },
      {
        heading: '3. Callback uses',
        points: [
          'Event listeners.',
          'Timers.',
          'Asynchronous operations.',
          'Array methods such as map() and forEach().'
        ]
      },
      {
        heading: '4. Callback challenges',
        content: 'Deeply nested callbacks can become difficult to maintain. Promises and async/await often make asynchronous code easier to read.'
      }
    ]
  },

  'Local Storage': {
    description: 'Local Storage allows a browser to save string data that remains available across page reloads.',
    sections: [
      {
        heading: '1. Saving data',
        code: 'localStorage.setItem("username", "Niharika");'
      },
      {
        heading: '2. Reading data',
        code: 'const name = localStorage.getItem("username");\nconsole.log(name);',
        output: 'Niharika'
      },
      {
        heading: '3. Removing data',
        code: 'localStorage.removeItem("username");'
      },
      {
        heading: '4. Storing objects',
        code: 'const student = { name: "Niharika", age: 20 };\nlocalStorage.setItem("student", JSON.stringify(student));\nconst data = JSON.parse(localStorage.getItem("student"));\nconsole.log(data.name);',
        output: 'Niharika'
      },
      {
        heading: '5. Important points',
        points: [
          'Local Storage stores strings.',
          'Data normally remains after browser restart.',
          'It is specific to the website origin.',
          'Do not store passwords or sensitive authentication data in it.',
          'Use sessionStorage for data limited to a browser tab session.'
        ]
      }
    ]
  },

  'JavaScript Projects': {
    description: 'Build small JavaScript applications to practise programming, DOM manipulation and browser APIs.',
    sections: [
      {
        heading: '1. To-do list',
        points: [
          'Add new tasks.',
          'Mark tasks as completed.',
          'Delete tasks.',
          'Save tasks using Local Storage.'
        ]
      },
      {
        heading: '2. Weather application',
        points: [
          'Accept a city name.',
          'Call a weather API.',
          'Display temperature and conditions.',
          'Handle loading and error states.'
        ]
      },
      {
        heading: '3. Quiz application',
        points: [
          'Display questions and options.',
          'Check selected answers.',
          'Calculate the score.',
          'Show the final result.'
        ]
      },
      {
        heading: '4. Skills to practise',
        points: [
          'Functions and arrays.',
          'DOM manipulation.',
          'Events.',
          'Fetch API.',
          'Promises and async/await.',
          'Local Storage.'
        ]
      }
    ]
  },

  // ================= HTML & CSS BEGINNER =================

  'Introduction to HTML': {
    description: 'HTML stands for HyperText Markup Language. It defines the structure and content of web pages.',
    sections: [
      {
        heading: '1. What is HTML?',
        content: 'HTML uses elements and tags to organise text, images, links, forms and other content on a webpage.'
      },
      {
        heading: '2. Basic HTML example',
        code: '<!DOCTYPE html>\n<html>\n<head>\n    <title>My First Page</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n    <p>Welcome to SkillTrack!</p>\n</body>\n</html>'
      },
      {
        heading: '3. Features of HTML',
        points: [
          'Defines webpage structure.',
          'Supports images and links.',
          'Creates forms and tables.',
          'Works with CSS and JavaScript.',
          'Supports semantic elements.'
        ]
      },
      {
        heading: '4. HTML applications',
        points: [
          'Websites.',
          'Web applications.',
          'Online forms.',
          'Documentation pages.',
          'Email templates.'
        ]
      }
    ]
  },

  'HTML Document Structure': {
    description: 'An HTML document follows a standard structure that helps browsers understand and display webpage content.',
    sections: [
      {
        heading: '1. Basic document structure',
        code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>My Website</title>\n</head>\n<body>\n    <h1>Welcome</h1>\n</body>\n</html>'
      },
      {
        heading: '2. Main sections',
        points: [
          'DOCTYPE – Declares the HTML document type.',
          'html – Root element.',
          'head – Contains metadata and resource links.',
          'title – Sets the browser tab title.',
          'body – Contains visible webpage content.'
        ]
      },
      {
        heading: '3. Meta tags',
        content: 'Meta tags provide information about a webpage, such as character encoding, description and viewport settings.'
      }
    ]
  },

  'HTML Elements': {
    description: 'HTML elements define different parts of a webpage using tags and their content.',
    sections: [
      {
        heading: '1. Heading elements',
        code: '<h1>Main Heading</h1>\n<h2>Subheading</h2>\n<h3>Smaller Heading</h3>'
      },
      {
        heading: '2. Paragraph element',
        code: '<p>This is a paragraph.</p>'
      },
      {
        heading: '3. Common elements',
        points: [
          'h1 to h6 – Headings.',
          'p – Paragraph.',
          'div – Generic block container.',
          'span – Generic inline container.',
          'strong – Important text.',
          'em – Emphasised text.',
          'br – Line break.',
          'hr – Thematic break.'
        ]
      },
      {
        heading: '4. Block and inline elements',
        content: 'Block elements normally start on a new line and take available width. Inline elements flow within surrounding text.'
      }
    ]
  },

  'HTML Attributes': {
    description: 'HTML attributes provide additional information or configuration for HTML elements.',
    sections: [
      {
        heading: '1. Using attributes',
        code: '<a href="https://example.com" target="_blank">Visit Website</a>'
      },
      {
        heading: '2. Common attributes',
        points: [
          'id – Unique identifier.',
          'class – Class name for styling or scripting.',
          'href – Link destination.',
          'src – Resource location.',
          'alt – Alternative text for an image.',
          'title – Additional advisory information.',
          'style – Inline CSS.'
        ]
      },
      {
        heading: '3. Boolean attributes',
        code: '<input type="text" required>\n<button disabled>Submit</button>'
      },
      {
        heading: '4. Global attributes',
        content: 'Attributes such as id, class, title and hidden can be used on many HTML elements.'
      }
    ]
  },

  'Headings and Paragraphs': {
    description: 'Headings organise webpage content into sections, while paragraphs contain blocks of text.',
    sections: [
      {
        heading: '1. Heading levels',
        code: '<h1>Website Title</h1>\n<h2>About Us</h2>\n<h3>Our Team</h3>'
      },
      {
        heading: '2. Paragraphs',
        code: '<p>HTML helps structure web content.</p>\n<p>CSS controls its appearance.</p>'
      },
      {
        heading: '3. Text formatting',
        code: '<strong>Important text</strong>\n<em>Emphasised text</em>\n<mark>Highlighted text</mark>\n<small>Small text</small>'
      },
      {
        heading: '4. Best practices',
        points: [
          'Use headings in a logical hierarchy.',
          'Use one clear main page heading.',
          'Write meaningful paragraph content.',
          'Use semantic formatting elements.'
        ]
      }
    ]
  },

  'Links and Images': {
    description: 'HTML links connect webpages, while images display visual content.',
    sections: [
      {
        heading: '1. Creating a link',
        code: '<a href="https://www.example.com">Visit Example</a>'
      },
      {
        heading: '2. Opening a new tab',
        code: '<a href="https://www.example.com" target="_blank" rel="noopener noreferrer">Open Website</a>'
      },
      {
        heading: '3. Adding an image',
        code: '<img src="photo.jpg" alt="A beautiful landscape" width="300">'
      },
      {
        heading: '4. Image best practices',
        points: [
          'Use descriptive alt text.',
          'Use appropriate image dimensions.',
          'Optimise image file size.',
          'Provide a meaningful link destination.'
        ]
      }
    ]
  },

  'Lists and Tables': {
    description: 'HTML lists organise related items, and tables display structured information in rows and columns.',
    sections: [
      {
        heading: '1. Unordered list',
        code: '<ul>\n    <li>Python</li>\n    <li>Java</li>\n    <li>SQL</li>\n</ul>'
      },
      {
        heading: '2. Ordered list',
        code: '<ol>\n    <li>Learn HTML</li>\n    <li>Learn CSS</li>\n    <li>Build a website</li>\n</ol>'
      },
      {
        heading: '3. Creating a table',
        code: '<table>\n    <tr>\n        <th>Name</th>\n        <th>Marks</th>\n    </tr>\n    <tr>\n        <td>Anu</td>\n        <td>90</td>\n    </tr>\n</table>'
      },
      {
        heading: '4. Table elements',
        points: [
          'table – Creates a table.',
          'tr – Table row.',
          'th – Header cell.',
          'td – Data cell.',
          'thead – Header section.',
          'tbody – Main body section.',
          'tfoot – Footer section.'
        ]
      }
    ]
  },

  'Introduction to CSS': {
    description: 'CSS stands for Cascading Style Sheets. It controls the appearance and layout of HTML elements.',
    sections: [
      {
        heading: '1. What is CSS?',
        content: 'CSS controls colours, fonts, spacing, borders, positioning, layouts and responsive design.'
      },
      {
        heading: '2. CSS example',
        code: 'h1 {\n    color: blue;\n    font-size: 32px;\n}'
      },
      {
        heading: '3. Types of CSS',
        points: [
          'Inline CSS – Written in an element style attribute.',
          'Internal CSS – Written inside a style element.',
          'External CSS – Written in a separate .css file.'
        ]
      },
      {
        heading: '4. Benefits',
        points: [
          'Improves visual appearance.',
          'Separates content from presentation.',
          'Supports reusable styles.',
          'Makes responsive layouts possible.'
        ]
      }
    ]
  },

  'CSS Selectors': {
    description: 'CSS selectors identify HTML elements that should receive specific styles.',
    sections: [
      {
        heading: '1. Element selector',
        code: 'p {\n    color: blue;\n}'
      },
      {
        heading: '2. Class selector',
        code: '.highlight {\n    background-color: yellow;\n}'
      },
      {
        heading: '3. ID selector',
        code: '#main-title {\n    color: purple;\n}'
      },
      {
        heading: '4. Other selectors',
        code: '* {\n    box-sizing: border-box;\n}\na:hover {\n    color: red;\n}\ninput[type="text"] {\n    border: 1px solid gray;\n}'
      },
      {
        heading: '5. Selector types',
        points: [
          'Element selector.',
          'Class selector.',
          'ID selector.',
          'Universal selector.',
          'Attribute selector.',
          'Pseudo-class selector.',
          'Combinator selector.'
        ]
      }
    ]
  },

  // ================= HTML & CSS INTERMEDIATE =================

  'CSS Box Model': {
    description: 'The CSS box model explains how content, padding, borders and margins determine an element box.',
    sections: [
      {
        heading: '1. Four parts of the box model',
        points: [
          'Content – The actual text or image.',
          'Padding – Space around content inside the border.',
          'Border – Line surrounding padding and content.',
          'Margin – Space outside the border.'
        ]
      },
      {
        heading: '2. CSS example',
        code: '.box {\n    width: 200px;\n    padding: 20px;\n    border: 5px solid black;\n    margin: 10px;\n}'
      },
      {
        heading: '3. box-sizing',
        code: '* {\n    box-sizing: border-box;\n}'
      },
      {
        heading: '4. Why it matters',
        content: 'Understanding the box model helps control element dimensions, spacing and layout behaviour.'
      }
    ]
  },

  'Colors and Typography': {
    description: 'CSS colours and typography control the visual identity and readability of a website.',
    sections: [
      {
        heading: '1. Setting colours',
        code: 'h1 {\n    color: #2563eb;\n    background-color: #f0f4ff;\n}'
      },
      {
        heading: '2. Colour formats',
        points: [
          'Named colours – red, blue, black.',
          'Hexadecimal – #2563eb.',
          'RGB – rgb(37, 99, 235).',
          'RGBA – Includes alpha transparency.',
          'HSL – Hue, saturation and lightness.'
        ]
      },
      {
        heading: '3. Typography',
        code: 'p {\n    font-family: Arial, sans-serif;\n    font-size: 16px;\n    font-weight: 400;\n    line-height: 1.6;\n}'
      },
      {
        heading: '4. Good typography',
        points: [
          'Choose readable fonts.',
          'Use suitable font sizes.',
          'Maintain sufficient contrast.',
          'Use consistent heading styles.',
          'Keep comfortable line spacing.'
        ]
      }
    ]
  },

  'CSS Display': {
    description: 'The display property controls how an element participates in the layout.',
    sections: [
      {
        heading: '1. block',
        content: 'Block elements normally start on a new line and occupy the available width.',
        code: '.box {\n    display: block;\n}'
      },
      {
        heading: '2. inline',
        content: 'Inline elements flow within a line and do not normally accept width and height in the same way as block elements.',
        code: '.text {\n    display: inline;\n}'
      },
      {
        heading: '3. inline-block',
        content: 'inline-block elements flow inline while allowing width and height to be set.',
        code: '.item {\n    display: inline-block;\n    width: 100px;\n}'
      },
      {
        heading: '4. none and flex',
        code: '.hidden {\n    display: none;\n}\n.container {\n    display: flex;\n}'
      }
    ]
  },

  'Flexbox': {
    description: 'Flexbox is a CSS layout system used to arrange elements in a row or column.',
    sections: [
      {
        heading: '1. Creating a flex container',
        code: '.container {\n    display: flex;\n}'
      },
      {
        heading: '2. Main properties',
        points: [
          'flex-direction – Row or column direction.',
          'justify-content – Alignment along the main axis.',
          'align-items – Alignment along the cross axis.',
          'flex-wrap – Allows items to wrap.',
          'gap – Space between items.'
        ]
      },
      {
        heading: '3. Example',
        code: '.container {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 20px;\n}'
      },
      {
        heading: '4. Common uses',
        points: [
          'Navigation bars.',
          'Card layouts.',
          'Centered content.',
          'Responsive component layouts.'
        ]
      }
    ]
  },

  'CSS Grid': {
    description: 'CSS Grid is a two-dimensional layout system for arranging elements in rows and columns.',
    sections: [
      {
        heading: '1. Creating a grid',
        code: '.container {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n}'
      },
      {
        heading: '2. Grid properties',
        points: [
          'grid-template-columns – Defines columns.',
          'grid-template-rows – Defines rows.',
          'gap – Space between grid items.',
          'grid-column – Controls column placement.',
          'grid-row – Controls row placement.'
        ]
      },
      {
        heading: '3. Responsive grid',
        code: '.container {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n    gap: 16px;\n}'
      },
      {
        heading: '4. Flexbox vs Grid',
        content: 'Flexbox is mainly one-dimensional, while Grid is designed for two-dimensional layouts. Both can be used together.'
      }
    ]
  },

  'Forms': {
    description: 'HTML forms collect user information, while CSS styles form controls and their layout.',
    sections: [
      {
        heading: '1. Basic form',
        code: '<form>\n    <label for="name">Name</label>\n    <input id="name" name="name" type="text" required>\n    <button type="submit">Submit</button>\n</form>'
      },
      {
        heading: '2. Common form elements',
        points: [
          'input – Text, email, password and other fields.',
          'textarea – Multi-line text.',
          'select – Dropdown menu.',
          'option – Dropdown choice.',
          'label – Describes a control.',
          'button – Clickable action.'
        ]
      },
      {
        heading: '3. Form validation',
        code: '<input type="email" required>\n<input type="number" min="1" max="100">'
      },
      {
        heading: '4. Styling forms',
        code: 'input, textarea {\n    padding: 10px;\n    border: 1px solid #ccc;\n    border-radius: 6px;\n}\nbutton {\n    padding: 10px 20px;\n    cursor: pointer;\n}'
      }
    ]
  },

  'Positioning': {
    description: 'CSS positioning controls how elements are placed within a webpage.',
    sections: [
      {
        heading: '1. static',
        content: 'static is the default position. The element follows normal document flow.'
      },
      {
        heading: '2. relative',
        code: '.box {\n    position: relative;\n    top: 10px;\n    left: 20px;\n}'
      },
      {
        heading: '3. absolute',
        code: '.parent {\n    position: relative;\n}\n.child {\n    position: absolute;\n    top: 0;\n    right: 0;\n}'
      },
      {
        heading: '4. fixed and sticky',
        code: '.header {\n    position: sticky;\n    top: 0;\n}\n.button {\n    position: fixed;\n    bottom: 20px;\n    right: 20px;\n}'
      }
    ]
  },

  'Transitions': {
    description: 'CSS transitions create smooth changes when an element property changes.',
    sections: [
      {
        heading: '1. Basic transition',
        code: '.button {\n    background-color: blue;\n    transition: background-color 0.3s ease;\n}\n.button:hover {\n    background-color: purple;\n}'
      },
      {
        heading: '2. Transition properties',
        points: [
          'transition-property – Property to animate.',
          'transition-duration – Time taken.',
          'transition-timing-function – Speed curve.',
          'transition-delay – Waiting time before starting.'
        ]
      },
      {
        heading: '3. Multiple properties',
        code: '.card {\n    transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n.card:hover {\n    transform: translateY(-5px);\n    box-shadow: 0 8px 20px rgba(0,0,0,0.15);\n}'
      },
      {
        heading: '4. Best practices',
        points: [
          'Use smooth durations.',
          'Avoid excessive animation.',
          'Prefer efficient properties such as transform and opacity.',
          'Respect reduced-motion preferences.'
        ]
      }
    ]
  },

  // ================= HTML & CSS ADVANCED =================

  'Responsive Web Design': {
    description: 'Responsive web design makes websites adapt to different screen sizes and devices.',
    sections: [
      {
        heading: '1. What is responsive design?',
        content: 'Responsive design allows a website to remain usable on mobile phones, tablets, laptops and large screens.'
      },
      {
        heading: '2. Viewport meta tag',
        code: '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
      },
      {
        heading: '3. Flexible layouts',
        code: '.container {\n    width: min(100% - 32px, 1100px);\n    margin-inline: auto;\n}'
      },
      {
        heading: '4. Responsive techniques',
        points: [
          'Flexible grids.',
          'Relative units such as %, rem and vw.',
          'Flexible images.',
          'Media queries.',
          'Mobile-first design.'
        ]
      }
    ]
  },

  'Media Queries': {
    description: 'Media queries apply CSS styles based on screen size and other device characteristics.',
    sections: [
      {
        heading: '1. Basic media query',
        code: '@media (max-width: 600px) {\n    body {\n        font-size: 14px;\n    }\n}'
      },
      {
        heading: '2. Tablet layout',
        code: '@media (min-width: 601px) and (max-width: 900px) {\n    .container {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}'
      },
      {
        heading: '3. Mobile-first CSS',
        content: 'Start with styles for smaller screens and add media queries to enhance the layout on larger screens.'
      },
      {
        heading: '4. Common breakpoints',
        points: [
          'Small mobile screens.',
          'Larger mobile screens.',
          'Tablets.',
          'Laptops and desktops.',
          'Large desktop screens.'
        ]
      }
    ]
  },

  'CSS Animations': {
    description: 'CSS animations create visual effects by changing element styles over time.',
    sections: [
      {
        heading: '1. Creating keyframes',
        code: '@keyframes move {\n    from {\n        transform: translateX(0);\n    }\n    to {\n        transform: translateX(100px);\n    }\n}'
      },
      {
        heading: '2. Applying animation',
        code: '.box {\n    animation: move 2s ease infinite alternate;\n}'
      },
      {
        heading: '3. Animation properties',
        points: [
          'animation-name – Keyframe name.',
          'animation-duration – Animation length.',
          'animation-delay – Start delay.',
          'animation-iteration-count – Number of repetitions.',
          'animation-direction – Direction of playback.',
          'animation-timing-function – Speed curve.'
        ]
      },
      {
        heading: '4. Practical uses',
        points: [
          'Loading indicators.',
          'Hover effects.',
          'Notification highlights.',
          'Subtle page transitions.'
        ]
      }
    ]
  },

  'Advanced Selectors': {
    description: 'Advanced CSS selectors target elements based on relationships, states and attributes.',
    sections: [
      {
        heading: '1. Child selector',
        code: 'div > p {\n    color: blue;\n}'
      },
      {
        heading: '2. Descendant selector',
        code: 'div p {\n    color: green;\n}'
      },
      {
        heading: '3. Adjacent sibling selector',
        code: 'h2 + p {\n    margin-top: 0;\n}'
      },
      {
        heading: '4. Pseudo-classes',
        code: 'button:hover {\n    background: blue;\n}\ninput:focus {\n    border-color: green;\n}\nli:first-child {\n    font-weight: bold;\n}'
      },
      {
        heading: '5. Pseudo-elements',
        code: 'p::first-letter {\n    font-size: 24px;\n}\n.card::before {\n    content: "New";\n}'
      }
    ]
  },

  'CSS Variables': {
    description: 'CSS custom properties store reusable values such as colours, spacing and font sizes.',
    sections: [
      {
        heading: '1. Declaring variables',
        code: ':root {\n    --primary-color: #2563eb;\n    --spacing: 16px;\n}'
      },
      {
        heading: '2. Using variables',
        code: '.button {\n    background-color: var(--primary-color);\n    padding: var(--spacing);\n}'
      },
      {
        heading: '3. Fallback values',
        code: '.box {\n    color: var(--text-color, black);\n}'
      },
      {
        heading: '4. Benefits',
        points: [
          'Reusable values.',
          'Consistent design.',
          'Easier theme changes.',
          'Less repeated CSS.'
        ]
      }
    ]
  },

  'Website Optimization': {
    description: 'Website optimization improves loading speed, responsiveness, accessibility and overall user experience.',
    sections: [
      {
        heading: '1. Optimize images',
        points: [
          'Compress large images.',
          'Use modern formats where suitable.',
          'Specify image dimensions.',
          'Use lazy loading for suitable off-screen images.'
        ]
      },
      {
        heading: '2. Optimize CSS and JavaScript',
        points: [
          'Remove unused code.',
          'Minify production assets.',
          'Reduce unnecessary scripts.',
          'Load scripts efficiently.',
          'Avoid excessive DOM updates.'
        ]
      },
      {
        heading: '3. Improve accessibility',
        points: [
          'Use semantic HTML.',
          'Add meaningful image alt text.',
          'Provide keyboard navigation.',
          'Use readable colour contrast.',
          'Label form controls.'
        ]
      },
      {
        heading: '4. Performance tools',
        points: [
          'Browser developer tools.',
          'Lighthouse.',
          'PageSpeed Insights.',
          'Web performance metrics.'
        ]
      }
    ]
  },

  'Portfolio Website Project': {
    description: 'Create a personal portfolio website to showcase your skills, projects and contact information.',
    sections: [
      {
        heading: '1. Plan your portfolio',
        points: [
          'Introduction section.',
          'About section.',
          'Skills section.',
          'Projects section.',
          'Education section.',
          'Contact section.'
        ]
      },
      {
        heading: '2. Build the HTML structure',
        code: '<header>\n    <h1>Your Name</h1>\n    <nav>About | Skills | Projects | Contact</nav>\n</header>\n<main>\n    <section id="about">\n        <h2>About Me</h2>\n        <p>Welcome to my portfolio.</p>\n    </section>\n</main>\n<footer>Copyright 2026</footer>'
      },
      {
        heading: '3. Style with CSS',
        points: [
          'Choose a consistent colour palette.',
          'Use Flexbox or Grid.',
          'Create responsive layouts.',
          'Add subtle transitions.',
          'Use readable typography.'
        ]
      },
      {
        heading: '4. Final improvements',
        points: [
          'Test on mobile and desktop.',
          'Check all links.',
          'Add project descriptions.',
          'Check accessibility.',
          'Publish the website using a hosting service.'
        ]
      }
    ]
  },

  // ================= REACT BEGINNER =================

  'Introduction to React': {
    description: 'React is a JavaScript library used to build interactive user interfaces using reusable components.',
    sections: [
      {
        heading: '1. What is React?',
        content: 'React helps developers create dynamic web applications. It uses components to divide a user interface into smaller reusable parts.'
      },
      {
        heading: '2. Features of React',
        points: [
          'Component-based architecture.',
          'Reusable UI elements.',
          'Declarative programming.',
          'State and props.',
          'Virtual DOM concept.',
          'Large ecosystem.'
        ]
      },
      {
        heading: '3. Example component',
        code: 'function Welcome() {\n    return <h1>Welcome to SkillTrack!</h1>;\n}\n\nexport default Welcome;',
        output: 'Welcome to SkillTrack!'
      },
      {
        heading: '4. Where React is used',
        points: [
          'Dashboards.',
          'E-commerce websites.',
          'Learning platforms.',
          'Social media applications.',
          'Single-page applications.'
        ]
      }
    ]
  },

  'Setting Up React': {
    description: 'React projects can be created using modern development tools such as Vite.',
    sections: [
      {
        heading: '1. Install Node.js',
        content: 'Install Node.js and npm. Node.js allows JavaScript tools to run outside the browser.'
      },
      {
        heading: '2. Create a React project',
        code: 'npm create vite@latest my-react-app -- --template react\ncd my-react-app\nnpm install'
      },
      {
        heading: '3. Start the development server',
        code: 'npm run dev',
        output: 'Vite starts a local development server and displays a local URL.'
      },
      {
        heading: '4. Important files',
        points: [
          'src – Application source code.',
          'src/App.jsx – Main application component.',
          'src/main.jsx – Application entry point.',
          'package.json – Project dependencies and scripts.',
          'index.html – Main HTML document.'
        ]
      }
    ]
  },

  'JSX': {
    description: 'JSX is a JavaScript syntax extension that allows developers to describe UI using HTML-like syntax.',
    sections: [
      {
        heading: '1. JSX example',
        code: 'function App() {\n    return <h1>Hello React!</h1>;\n}',
        output: 'Hello React!'
      },
      {
        heading: '2. JavaScript expressions',
        code: 'function App() {\n    const name = "Niharika";\n    return <h1>Hello {name}</h1>;\n}',
        output: 'Hello Niharika'
      },
      {
        heading: '3. JSX rules',
        points: [
          'Return one parent element or a Fragment.',
          'Close all elements.',
          'Use className instead of class.',
          'Use camelCase for many event and style properties.',
          'Place JavaScript expressions inside curly braces.'
        ]
      },
      {
        heading: '4. Conditional JSX',
        code: 'function App() {\n    const isLoggedIn = true;\n    return <h1>{isLoggedIn ? "Welcome" : "Please login"}</h1>;\n}',
        output: 'Welcome'
      }
    ]
  },

  'Components': {
    description: 'Components are reusable independent parts of a React user interface.',
    sections: [
      {
        heading: '1. Creating a component',
        code: 'function Header() {\n    return <h1>SkillTrack</h1>;\n}\n\nexport default Header;'
      },
      {
        heading: '2. Using a component',
        code: 'function App() {\n    return (\n        <div>\n            <Header />\n            <p>Learn something new.</p>\n        </div>\n    );\n}'
      },
      {
        heading: '3. Component types',
        points: [
          'Function components – JavaScript functions that return UI.',
          'Class components – Older component style using ES6 classes.'
        ]
      },
      {
        heading: '4. Best practices',
        points: [
          'Use meaningful component names.',
          'Keep components focused.',
          'Reuse common UI elements.',
          'Split large components into smaller components.'
        ]
      }
    ]
  },

  'Props': {
    description: 'Props are read-only values passed from a parent component to a child component.',
    sections: [
      {
        heading: '1. Passing props',
        code: 'function Welcome(props) {\n    return <h1>Hello {props.name}</h1>;\n}\n\nfunction App() {\n    return <Welcome name="Niharika" />;\n}',
        output: 'Hello Niharika'
      },
      {
        heading: '2. Destructuring props',
        code: 'function Student({ name, branch }) {\n    return <p>{name} studies {branch}</p>;\n}\n\n<Student name="Anu" branch="Data Science" />',
        output: 'Anu studies Data Science'
      },
      {
        heading: '3. Passing different data',
        points: [
          'Strings.',
          'Numbers.',
          'Arrays.',
          'Objects.',
          'Functions.',
          'Boolean values.'
        ]
      },
      {
        heading: '4. Important rule',
        content: 'A child component should not directly modify its props. The parent owns the values it passes.'
      }
    ]
  },

  'Event Handling': {
    description: 'React event handling allows components to respond to user interactions.',
    sections: [
      {
        heading: '1. Click event',
        code: 'function App() {\n    function handleClick() {\n        alert("Button clicked!");\n    }\n    return <button onClick={handleClick}>Click Me</button>;\n}'
      },
      {
        heading: '2. Passing arguments',
        code: 'function App() {\n    function greet(name) {\n        alert("Hello " + name);\n    }\n    return <button onClick={() => greet("Niharika")}>Greet</button>;\n}'
      },
      {
        heading: '3. Common React events',
        points: [
          'onClick – Mouse click.',
          'onChange – Input value changes.',
          'onSubmit – Form submission.',
          'onMouseEnter – Pointer enters an element.',
          'onKeyDown – Keyboard key pressed.'
        ]
      },
      {
        heading: '4. Event object',
        code: 'function App() {\n    function handleChange(event) {\n        console.log(event.target.value);\n    }\n    return <input onChange={handleChange} />;\n}'
      }
    ]
  },

  'State with useState': {
    description: 'The useState Hook allows function components to store and update values that affect the UI.',
    sections: [
      {
        heading: '1. Import useState',
        code: 'import { useState } from "react";'
      },
      {
        heading: '2. Creating state',
        code: 'import { useState } from "react";\n\nfunction Counter() {\n    const [count, setCount] = useState(0);\n    return (\n        <div>\n            <p>{count}</p>\n            <button onClick={() => setCount(count + 1)}>Increase</button>\n        </div>\n    );\n}'
      },
      {
        heading: '3. Understanding useState',
        points: [
          'count – Current state value.',
          'setCount – Function used to update state.',
          'useState(0) – Initial state value.',
          'Updating state causes React to render the component again.'
        ]
      },
      {
        heading: '4. State with strings',
        code: 'const [name, setName] = useState("");\nsetName("Niharika");'
      }
    ]
  },

  'Conditional Rendering': {
    description: 'Conditional rendering displays different UI depending on the current state or conditions.',
    sections: [
      {
        heading: '1. Using if',
        code: 'function App() {\n    const isLoggedIn = true;\n    if (isLoggedIn) {\n        return <h1>Welcome!</h1>;\n    }\n    return <h1>Please login</h1>;\n}'
      },
      {
        heading: '2. Ternary operator',
        code: 'const isLoggedIn = true;\nreturn <div>{isLoggedIn ? "Welcome" : "Login"}</div>;',
        output: 'Welcome'
      },
      {
        heading: '3. Logical AND',
        code: 'const hasMessage = true;\nreturn <div>{hasMessage && <p>You have a message.</p>}</div>;'
      },
      {
        heading: '4. Uses',
        points: [
          'Show login or logout buttons.',
          'Display loading indicators.',
          'Show error messages.',
          'Display content based on user permissions.'
        ]
      }
    ]
  },

  // ================= REACT INTERMEDIATE =================

  'Lists and Keys': {
    description: 'React uses JavaScript array methods to display lists of elements. Keys help React identify list items.',
    sections: [
      {
        heading: '1. Rendering a list',
        code: 'const fruits = ["Apple", "Mango", "Orange"];\n\nfunction App() {\n    return (\n        <ul>\n            {fruits.map((fruit, index) => (\n                <li key={index}>{fruit}</li>\n            ))}\n        </ul>\n    );\n}'
      },
      {
        heading: '2. What are keys?',
        content: 'Keys are stable identifiers that help React track which list items were added, removed or changed.'
      },
      {
        heading: '3. Better keys',
        code: 'const students = [\n    { id: 1, name: "Anu" },\n    { id: 2, name: "Ravi" }\n];\n\nfunction App() {\n    return students.map(student => (\n        <p key={student.id}>{student.name}</p>\n    ));\n}'
      },
      {
        heading: '4. Best practices',
        points: [
          'Use unique and stable IDs when possible.',
          'Avoid generating random keys during rendering.',
          'Use array indexes only when the list is static and items never move.'
        ]
      }
    ]
  },

  'Forms in React': {
    description: 'React forms collect user input and commonly use state to control input values.',
    sections: [
      {
        heading: '1. Controlled input',
        code: 'import { useState } from "react";\n\nfunction App() {\n    const [name, setName] = useState("");\n    return (\n        <input\n            value={name}\n            onChange={event => setName(event.target.value)}\n        />\n    );\n}'
      },
      {
        heading: '2. Handling submission',
        code: 'function handleSubmit(event) {\n    event.preventDefault();\n    console.log("Form submitted");\n}'
      },
      {
        heading: '3. Common form controls',
        points: [
          'Text input.',
          'Email input.',
          'Password input.',
          'Checkbox.',
          'Radio button.',
          'Dropdown.',
          'Textarea.'
        ]
      },
      {
        heading: '4. Validation',
        content: 'Validate required fields and input formats before submitting data. Always validate important data again on the server.'
      }
    ]
  },

  'useEffect Hook': {
    description: 'The useEffect Hook performs side effects in function components, such as fetching data and managing subscriptions.',
    sections: [
      {
        heading: '1. Import useEffect',
        code: 'import { useEffect } from "react";'
      },
      {
        heading: '2. Run after rendering',
        code: 'import { useEffect, useState } from "react";\n\nfunction App() {\n    const [count, setCount] = useState(0);\n    useEffect(() => {\n        document.title = `Count: ${count}`;\n    }, [count]);\n    return <button onClick={() => setCount(count + 1)}>Increase</button>;\n}'
      },
      {
        heading: '3. Dependency array',
        points: [
          'No dependency array – Effect runs after every committed render.',
          'Empty array [] – Effect runs after the initial mount.',
          '[value] – Effect runs when value changes.'
        ]
      },
      {
        heading: '4. Cleanup',
        code: 'useEffect(() => {\n    const timer = setInterval(() => {\n        console.log("Running");\n    }, 1000);\n\n    return () => clearInterval(timer);\n}, []);',
        content: 'Cleanup prevents unnecessary timers, subscriptions and event listeners from remaining active.'
      }
    ]
  },

  'React Router': {
    description: 'React Router enables navigation between different pages or views in a React application.',
    sections: [
      {
        heading: '1. Install React Router',
        code: 'npm install react-router-dom'
      },
      {
        heading: '2. Create routes',
        code: 'import { BrowserRouter, Routes, Route } from "react-router-dom";\n\nfunction App() {\n    return (\n        <BrowserRouter>\n            <Routes>\n                <Route path="/" element={<Home />} />\n                <Route path="/about" element={<About />} />\n            </Routes>\n        </BrowserRouter>\n    );\n}'
      },
      {
        heading: '3. Navigation links',
        code: 'import { Link } from "react-router-dom";\n\n<Link to="/about">About</Link>'
      },
      {
        heading: '4. Route parameters',
        code: 'import { useParams } from "react-router-dom";\n\nfunction Profile() {\n    const { userId } = useParams();\n    return <h1>User: {userId}</h1>;\n}'
      }
    ]
  },

  'Component Communication': {
    description: 'React components communicate through props, callbacks and shared state.',
    sections: [
      {
        heading: '1. Parent to child',
        content: 'A parent passes information to a child using props.',
        code: 'function Child({ message }) {\n    return <p>{message}</p>;\n}\n\nfunction Parent() {\n    return <Child message="Hello from parent" />;\n}'
      },
      {
        heading: '2. Child to parent',
        content: 'A parent can pass a callback function to a child. The child calls it to send information upward.',
        code: 'function Child({ onSend }) {\n    return <button onClick={() => onSend("Hello Parent")}>Send</button>;\n}\n\nfunction Parent() {\n    function handleMessage(message) {\n        console.log(message);\n    }\n    return <Child onSend={handleMessage} />;\n}'
      },
      {
        heading: '3. Sharing state',
        content: 'When sibling components need the same state, move that state to their nearest common parent. This is called lifting state up.'
      },
      {
        heading: '4. Context',
        content: 'Context can share values with many components without passing props through every intermediate component.'
      }
    ]
  },

  'Context API': {
    description: 'React Context allows data to be shared across a component tree without passing props through every level.',
    sections: [
      {
        heading: '1. Creating context',
        code: 'import { createContext } from "react";\n\nconst ThemeContext = createContext("light");'
      },
      {
        heading: '2. Providing a value',
        code: 'import { createContext } from "react";\n\nconst ThemeContext = createContext("light");\n\nfunction App() {\n    return (\n        <ThemeContext.Provider value="dark">\n            <Page />\n        </ThemeContext.Provider>\n    );\n}'
      },
      {
        heading: '3. Reading context',
        code: 'import { useContext } from "react";\n\nfunction Page() {\n    const theme = useContext(ThemeContext);\n    return <p>Theme: {theme}</p>;\n}'
      },
      {
        heading: '4. Common uses',
        points: [
          'Theme settings.',
          'Authenticated user information.',
          'Language preferences.',
          'Shared application settings.'
        ]
      }
    ]
  },

  'API Integration': {
    description: 'API integration connects a React frontend with backend services to retrieve and submit information.',
    sections: [
      {
        heading: '1. Fetch data',
        code: 'async function getUsers() {\n    const response = await fetch("https://jsonplaceholder.typicode.com/users");\n    if (!response.ok) {\n        throw new Error("Request failed");\n    }\n    return await response.json();\n}'
      },
      {
        heading: '2. Use API data in React',
        code: 'import { useEffect, useState } from "react";\n\nfunction Users() {\n    const [users, setUsers] = useState([]);\n    const [loading, setLoading] = useState(true);\n\n    useEffect(() => {\n        fetch("https://jsonplaceholder.typicode.com/users")\n            .then(response => response.json())\n            .then(data => setUsers(data))\n            .finally(() => setLoading(false));\n    }, []);\n\n    if (loading) return <p>Loading...</p>;\n    return users.map(user => <p key={user.id}>{user.name}</p>);\n}'
      },
      {
        heading: '3. HTTP methods',
        points: [
          'GET – Read data.',
          'POST – Create data.',
          'PUT – Replace data.',
          'PATCH – Update part of data.',
          'DELETE – Remove data.'
        ]
      },
      {
        heading: '4. API best practices',
        points: [
          'Handle loading states.',
          'Handle request errors.',
          'Validate user input.',
          'Keep secrets on the backend.',
          'Use environment variables for configuration.'
        ]
      }
    ]
  },

  // ================= REACT ADVANCED =================

  'useRef Hook': {
    description: 'The useRef Hook stores a mutable value that persists between renders without causing a re-render when changed.',
    sections: [
      {
        heading: '1. Import useRef',
        code: 'import { useRef } from "react";'
      },
      {
        heading: '2. Accessing an HTML element',
        code: 'import { useRef } from "react";\n\nfunction App() {\n    const inputRef = useRef(null);\n    function focusInput() {\n        inputRef.current.focus();\n    }\n    return (\n        <>\n            <input ref={inputRef} />\n            <button onClick={focusInput}>Focus</button>\n        </>\n    );\n}'
      },
      {
        heading: '3. Storing values',
        content: 'A ref can store a timer ID or another mutable value that should persist without triggering a render.'
      },
      {
        heading: '4. useRef vs useState',
        points: [
          'useState – Updating it schedules a re-render.',
          'useRef – Updating its current value does not schedule a re-render.'
        ]
      }
    ]
  },

  'useMemo Hook': {
    description: 'The useMemo Hook caches the result of a calculation between renders until its dependencies change.',
    sections: [
      {
        heading: '1. Import useMemo',
        code: 'import { useMemo } from "react";'
      },
      {
        heading: '2. Example',
        code: 'import { useMemo, useState } from "react";\n\nfunction App({ numbers }) {\n    const [count, setCount] = useState(0);\n    const total = useMemo(() => {\n        return numbers.reduce((sum, number) => sum + number, 0);\n    }, [numbers]);\n\n    return <p>Total: {total}, Count: {count}</p>;\n}'
      },
      {
        heading: '3. Dependencies',
        content: 'React recalculates the memoized value when a dependency changes.'
      },
      {
        heading: '4. When to use',
        points: [
          'Expensive calculations.',
          'Avoiding unnecessary recalculations.',
          'Maintaining stable values for optimized child components.'
        ]
      }
    ]
  },

  'useCallback Hook': {
    description: 'The useCallback Hook caches a function definition between renders until its dependencies change.',
    sections: [
      {
        heading: '1. Import useCallback',
        code: 'import { useCallback } from "react";'
      },
      {
        heading: '2. Example',
        code: 'import { useCallback, useState } from "react";\n\nfunction App() {\n    const [count, setCount] = useState(0);\n    const handleClick = useCallback(() => {\n        console.log("Button clicked");\n    }, []);\n\n    return (\n        <button onClick={() => {\n            setCount(count + 1);\n            handleClick();\n        }}>\n            Count: {count}\n        </button>\n    );\n}'
      },
      {
        heading: '3. Dependencies',
        content: 'Include reactive values used by the callback in its dependency array.'
      },
      {
        heading: '4. useMemo vs useCallback',
        points: [
          'useMemo caches a calculated value.',
          'useCallback caches a function definition.'
        ]
      }
    ]
  },

  'Custom Hooks': {
    description: 'Custom Hooks are reusable JavaScript functions that use React Hooks to share stateful logic between components.',
    sections: [
      {
        heading: '1. Creating a custom Hook',
        code: 'import { useState } from "react";\n\nfunction useCounter() {\n    const [count, setCount] = useState(0);\n    const increase = () => setCount(value => value + 1);\n    return { count, increase };\n}'
      },
      {
        heading: '2. Using a custom Hook',
        code: 'function Counter() {\n    const { count, increase } = useCounter();\n    return <button onClick={increase}>Count: {count}</button>;\n}'
      },
      {
        heading: '3. Naming rules',
        points: [
          'Custom Hook names should begin with use.',
          'Call Hooks only at the top level of React functions.',
          'Do not call Hooks inside loops or conditions.'
        ]
      },
      {
        heading: '4. Common uses',
        points: [
          'Form handling.',
          'Fetching data.',
          'Window size tracking.',
          'Reusable state logic.'
        ]
      }
    ]
  },

  'Performance Optimization': {
    description: 'React performance optimization reduces unnecessary work and improves application responsiveness.',
    sections: [
      {
        heading: '1. Avoid unnecessary renders',
        content: 'Keep state close to the components that need it and avoid unnecessary state updates.'
      },
      {
        heading: '2. Memoization',
        points: [
          'React.memo – Can skip re-rendering a component when props are unchanged.',
          'useMemo – Caches a calculated value.',
          'useCallback – Caches a function definition.'
        ]
      },
      {
        heading: '3. Code splitting',
        code: 'import { lazy, Suspense } from "react";\n\nconst Dashboard = lazy(() => import("./Dashboard"));\n\nfunction App() {\n    return (\n        <Suspense fallback={<p>Loading...</p>}>\n            <Dashboard />\n        </Suspense>\n    );\n}'
      },
      {
        heading: '4. Performance practices',
        points: [
          'Use stable list keys.',
          'Optimize images and assets.',
          'Measure performance before optimizing.',
          'Load large routes when needed.',
          'Avoid unnecessary effects.'
        ]
      }
    ]
  },

  'Authentication': {
    description: "Authentication verifies a user's identity before allowing access to protected application features.",
    sections: [
      {
        heading: '1. Authentication flow',
        points: [
          'User enters login credentials.',
          'Frontend sends credentials securely to the backend.',
          'Backend verifies the credentials.',
          'Backend returns an appropriate session or token.',
          'Protected resources verify authentication.'
        ]
      },
      {
        heading: '2. Protected routes',
        code: 'import { Navigate } from "react-router-dom";\n\nfunction ProtectedRoute({ isAuthenticated, children }) {\n    if (!isAuthenticated) {\n        return <Navigate to="/login" replace />;\n    }\n    return children;\n}'
      },
      {
        heading: '3. Important security practices',
        points: [
          'Use HTTPS.',
          'Validate credentials on the backend.',
          'Never store plain-text passwords.',
          'Use secure session or token handling.',
          'Check permissions on the server.'
        ]
      },
      {
        heading: '4. Authentication vs authorization',
        content: 'Authentication confirms who the user is. Authorization determines what the user is allowed to do.'
      }
    ]
  },

  'React Projects': {
    description: 'Build complete React applications to practise components, state, routing and API integration.',
    sections: [
      {
        heading: '1. Task management application',
        points: [
          'Add and delete tasks.',
          'Mark tasks as completed.',
          'Filter tasks.',
          'Save tasks using a backend or Local Storage.'
        ]
      },
      {
        heading: '2. Learning dashboard',
        points: [
          'Display available courses.',
          'Show topic completion.',
          'Create lesson pages.',
          'Add topic quizzes.',
          'Track learning progress.'
        ]
      },
      {
        heading: '3. Weather application',
        points: [
          'Search by city.',
          'Fetch weather information from an API.',
          'Show loading and error states.',
          'Display weather details.'
        ]
      },
      {
        heading: '4. Skills practised',
        points: [
          'Components and props.',
          'State and Hooks.',
          'React Router.',
          'API integration.',
          'Forms and validation.',
          'Deployment.'
        ]
      }
    ]
  },

  // ================= DJANGO BEGINNER =================

  'Introduction to Django': {
    description: 'Django is a Python web framework used to build secure and maintainable web applications quickly.',
    sections: [
      {
        heading: '1. What is Django?',
        content: 'Django provides built-in tools for URL routing, database access, templates, authentication and administration.'
      },
      {
        heading: '2. Features',
        points: [
          'Python-based framework.',
          'Built-in authentication.',
          'Object Relational Mapper (ORM).',
          'Admin interface.',
          'Security features.',
          'Reusable applications.'
        ]
      },
      {
        heading: '3. Example use cases',
        points: [
          'Content management systems.',
          'E-commerce applications.',
          'Learning platforms.',
          'Business dashboards.',
          'Backend services.'
        ]
      },
      {
        heading: '4. Django architecture',
        content: 'Django follows an MTV pattern: Model handles data, Template handles presentation and View handles request processing.'
      }
    ]
  },

  'Installing Django': {
    description: 'Django can be installed using Python and pip, preferably inside a virtual environment.',
    sections: [
      {
        heading: '1. Create a project folder',
        code: 'mkdir myproject\ncd myproject'
      },
      {
        heading: '2. Create a virtual environment',
        code: 'python -m venv venv'
      },
      {
        heading: '3. Activate the environment',
        code: '# Windows\nvenv\\Scripts\\activate\n\n# macOS or Linux\nsource venv/bin/activate'
      },
      {
        heading: '4. Install Django',
        code: 'pip install django\npython -m django --version'
      },
      {
        heading: '5. Create a project',
        code: 'django-admin startproject config .\npython manage.py runserver'
      }
    ]
  },

  'Django Project Structure': {
    description: 'A Django project contains configuration files and one or more applications.',
    sections: [
      {
        heading: '1. Common structure',
        code: 'myproject/\n    manage.py\n    config/\n        __init__.py\n        settings.py\n        urls.py\n        asgi.py\n        wsgi.py\n    app/'
      },
      {
        heading: '2. Important files',
        points: [
          'manage.py – Runs project management commands.',
          'settings.py – Project configuration.',
          'urls.py – URL routing.',
          'asgi.py – ASGI application entry point.',
          'wsgi.py – WSGI application entry point.'
        ]
      },
      {
        heading: '3. Project vs app',
        content: 'A project contains the overall configuration. An app is a reusable module that implements a particular feature.'
      }
    ]
  },

  'Creating Apps': {
    description: 'Django applications organise related features into reusable modules.',
    sections: [
      {
        heading: '1. Create an app',
        code: 'python manage.py startapp students'
      },
      {
        heading: '2. App structure',
        code: 'students/\n    migrations/\n    __init__.py\n    admin.py\n    apps.py\n    models.py\n    tests.py\n    views.py'
      },
      {
        heading: '3. Register the app',
        code: 'INSTALLED_APPS = [\n    # Other installed apps\n    "students",\n]'
      },
      {
        heading: '4. Common app files',
        points: [
          'models.py – Database models.',
          'views.py – Request handling.',
          'admin.py – Admin registration.',
          'tests.py – Automated tests.',
          'migrations – Database schema changes.'
        ]
      }
    ]
  },

  'URL Routing': {
    description: 'Django URL routing maps requested URLs to the appropriate view functions or classes.',
    sections: [
      {
        heading: '1. Create a view',
        code: 'from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse("Welcome to Django")'
      },
      {
        heading: '2. Configure app URLs',
        code: 'from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path("", views.home, name="home"),\n]'
      },
      {
        heading: '3. Connect app URLs',
        code: 'from django.urls import include, path\n\nurlpatterns = [\n    path("", include("students.urls")),\n]'
      },
      {
        heading: '4. Dynamic URL parameters',
        code: 'path("student/<int:student_id>/", views.student_detail, name="student_detail")'
      }
    ]
  },

  'Views': {
    description: 'Django views process HTTP requests and return HTTP responses.',
    sections: [
      {
        heading: '1. Function-based view',
        code: 'from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse("Hello Django")'
      },
      {
        heading: '2. JSON response',
        code: 'from django.http import JsonResponse\n\ndef student(request):\n    data = {"name": "Niharika", "branch": "Data Science"}\n    return JsonResponse(data)'
      },
      {
        heading: '3. Rendering a template',
        code: 'from django.shortcuts import render\n\ndef home(request):\n    return render(request, "home.html")'
      },
      {
        heading: '4. Types of views',
        points: [
          'Function-based views.',
          'Class-based views.',
          'Views returning HTML.',
          'Views returning JSON responses.'
        ]
      }
    ]
  },

  'Templates': {
    description: 'Django templates generate dynamic HTML pages using data passed from views.',
    sections: [
      {
        heading: '1. Create a template',
        code: '<h1>Welcome {{ name }}</h1>'
      },
      {
        heading: '2. Pass data from a view',
        code: 'def home(request):\n    context = {"name": "Niharika"}\n    return render(request, "home.html", context)'
      },
      {
        heading: '3. Template conditions',
        code: '{% if user %}\n    <p>Welcome {{ user }}</p>\n{% else %}\n    <p>Please login</p>\n{% endif %}'
      },
      {
        heading: '4. Template loops',
        code: '{% for course in courses %}\n    <p>{{ course }}</p>\n{% endfor %}'
      }
    ]
  },

  'Static Files': {
    description: 'Django static files include CSS, JavaScript and images used by an application.',
    sections: [
      {
        heading: '1. Static folder',
        code: 'app/\n    static/\n        app/\n            style.css\n            script.js'
      },
      {
        heading: '2. Load static files',
        code: '{% load static %}\n<link rel="stylesheet" href="{% static \'app/style.css\' %}">'
      },
      {
        heading: '3. Configure static files',
        code: 'STATIC_URL = "static/"'
      },
      {
        heading: '4. Production collection',
        code: 'python manage.py collectstatic',
        content: 'collectstatic gathers static files into the configured collection directory for deployment.'
      }
    ]
  },

  // ================= DJANGO INTERMEDIATE =================

  'Models': {
    description: 'Django models define the structure of application data and map Python classes to database tables.',
    sections: [
      {
        heading: '1. Create a model',
        code: 'from django.db import models\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.IntegerField()\n    email = models.EmailField()'
      },
      {
        heading: '2. Common field types',
        points: [
          'CharField – Short text.',
          'TextField – Longer text.',
          'IntegerField – Whole numbers.',
          'DateField – Dates.',
          'BooleanField – True or false.',
          'EmailField – Email addresses.',
          'ForeignKey – Many-to-one relationship.'
        ]
      },
      {
        heading: '3. Model methods',
        code: 'class Student(models.Model):\n    name = models.CharField(max_length=100)\n\n    def __str__(self):\n        return self.name'
      },
      {
        heading: '4. Database mapping',
        content: 'Django ORM maps model classes and fields to database tables and columns.'
      }
    ]
  },

  'Django ORM': {
    description: 'Django ORM allows developers to interact with databases using Python objects and query methods.',
    sections: [
      {
        heading: '1. Create a record',
        code: 'Student.objects.create(name="Niharika", age=20)'
      },
      {
        heading: '2. Retrieve records',
        code: 'students = Student.objects.all()\nstudent = Student.objects.get(id=1)'
      },
      {
        heading: '3. Filter records',
        code: 'students = Student.objects.filter(age__gte=18)'
      },
      {
        heading: '4. Update and delete',
        code: 'student = Student.objects.get(id=1)\nstudent.age = 21\nstudent.save()\n\nstudent.delete()'
      },
      {
        heading: '5. QuerySets',
        content: 'A QuerySet represents a collection of database records. QuerySets are generally lazy and execute queries when their results are needed.'
      }
    ]
  },

  'Database Migrations': {
    description: 'Django migrations record and apply changes to database structure as models evolve.',
    sections: [
      {
        heading: '1. Create migrations',
        code: 'python manage.py makemigrations'
      },
      {
        heading: '2. Apply migrations',
        code: 'python manage.py migrate'
      },
      {
        heading: '3. View migrations',
        code: 'python manage.py showmigrations'
      },
      {
        heading: '4. Why migrations matter',
        points: [
          'Track model changes.',
          'Create or modify database tables.',
          'Share database schema changes with teammates.',
          'Maintain consistent application structure.'
        ]
      }
    ]
  },

  'Django Admin': {
    description: 'Django Admin provides a built-in interface to manage application data.',
    sections: [
      {
        heading: '1. Create an administrator',
        code: 'python manage.py createsuperuser'
      },
      {
        heading: '2. Register a model',
        code: 'from django.contrib import admin\nfrom .models import Student\n\nadmin.site.register(Student)'
      },
      {
        heading: '3. Customise admin display',
        code: '@admin.register(Student)\nclass StudentAdmin(admin.ModelAdmin):\n    list_display = ("name", "age")\n    search_fields = ("name",)'
      },
      {
        heading: '4. Open the admin site',
        code: 'python manage.py runserver\n\n# Visit /admin/ in your browser.'
      }
    ]
  },

  'Forms': {
    description: 'Django Forms simplify collecting, validating and processing user input.',
    sections: [
      {
        heading: '1. Create a form',
        code: 'from django import forms\n\nclass StudentForm(forms.Form):\n    name = forms.CharField(max_length=100)\n    email = forms.EmailField()'
      },
      {
        heading: '2. Validate submitted data',
        code: 'form = StudentForm(request.POST)\nif form.is_valid():\n    name = form.cleaned_data["name"]'
      },
      {
        heading: '3. ModelForm',
        code: 'from django.forms import ModelForm\nfrom .models import Student\n\nclass StudentForm(ModelForm):\n    class Meta:\n        model = Student\n        fields = ["name", "age", "email"]'
      },
      {
        heading: '4. Form benefits',
        points: [
          'Field validation.',
          'Error messages.',
          'Data cleaning.',
          'HTML form rendering.',
          'Model integration.'
        ]
      }
    ]
  },

  'User Authentication': {
    description: 'Django authentication manages user accounts, login, logout and password verification.',
    sections: [
      {
        heading: '1. Create a user',
        code: 'from django.contrib.auth.models import User\n\nuser = User.objects.create_user(\n    username="student1",\n    password="strong-password"\n)'
      },
      {
        heading: '2. Login',
        code: 'from django.contrib.auth import authenticate, login\n\nuser = authenticate(request, username=username, password=password)\nif user is not None:\n    login(request, user)'
      },
      {
        heading: '3. Logout',
        code: 'from django.contrib.auth import logout\n\nlogout(request)'
      },
      {
        heading: '4. Protect a view',
        code: 'from django.contrib.auth.decorators import login_required\n\n@login_required\ndef dashboard(request):\n    return render(request, "dashboard.html")'
      },
      {
        heading: '5. Security',
        points: [
          'Use Django password hashing.',
          'Protect sensitive views.',
          'Use CSRF protection.',
          'Validate permissions.',
          'Never store plain-text passwords.'
        ]
      }
    ]
  },

  'CRUD Operations': {
    description: 'CRUD stands for Create, Read, Update and Delete, the four basic operations for managing data.',
    sections: [
      {
        heading: '1. Create',
        code: 'Student.objects.create(name="Anu", age=20)'
      },
      {
        heading: '2. Read',
        code: 'students = Student.objects.all()\nstudent = Student.objects.get(id=1)'
      },
      {
        heading: '3. Update',
        code: 'student = Student.objects.get(id=1)\nstudent.name = "Ravi"\nstudent.save()'
      },
      {
        heading: '4. Delete',
        code: 'student = Student.objects.get(id=1)\nstudent.delete()'
      },
      {
        heading: '5. Real-world example',
        content: 'A student management application can create student records, display them, edit details and delete records when necessary.'
      }
    ]
  },

  // ================= DJANGO ADVANCED =================

  'Django REST Framework': {
    description: 'Django REST Framework (DRF) is a toolkit for building Web APIs using Django.',
    sections: [
      {
        heading: '1. Install DRF',
        code: 'pip install djangorestframework'
      },
      {
        heading: '2. Register the app',
        code: 'INSTALLED_APPS = [\n    # Other apps\n    "rest_framework",\n]'
      },
      {
        heading: '3. Create an API view',
        code: 'from rest_framework.decorators import api_view\nfrom rest_framework.response import Response\n\n@api_view(["GET"])\ndef hello(request):\n    return Response({"message": "Hello API"})'
      },
      {
        heading: '4. HTTP methods',
        points: [
          'GET – Retrieve resources.',
          'POST – Create resources.',
          'PUT – Replace resources.',
          'PATCH – Partially update resources.',
          'DELETE – Remove resources.'
        ]
      }
    ]
  },

  'Serializers': {
    description: 'Serializers convert complex data such as Django model instances into formats such as JSON and validate incoming data.',
    sections: [
      {
        heading: '1. Create a serializer',
        code: 'from rest_framework import serializers\nfrom .models import Student\n\nclass StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = ["id", "name", "age", "email"]'
      },
      {
        heading: '2. Serialize data',
        code: 'student = Student.objects.first()\nserializer = StudentSerializer(student)\nprint(serializer.data)'
      },
      {
        heading: '3. Validate input',
        code: 'serializer = StudentSerializer(data=request.data)\nif serializer.is_valid():\n    serializer.save()'
      },
      {
        heading: '4. Serializer benefits',
        points: [
          'Convert model data to JSON-compatible data.',
          'Validate incoming API data.',
          'Control exposed fields.',
          'Support create and update operations.'
        ]
      }
    ]
  },

  'API Development': {
    description: 'API development creates endpoints that allow frontend applications and other services to communicate with a backend.',
    sections: [
      {
        heading: '1. Create a simple API',
        code: 'from rest_framework.decorators import api_view\nfrom rest_framework.response import Response\n\n@api_view(["GET"])\ndef courses(request):\n    return Response({"courses": ["Python", "SQL", "React"]})'
      },
      {
        heading: '2. API endpoint design',
        points: [
          'Use meaningful resource names.',
          'Use suitable HTTP methods.',
          'Return appropriate status codes.',
          'Validate incoming data.',
          'Document API behaviour.'
        ]
      },
      {
        heading: '3. Example endpoints',
        code: 'GET    /api/courses/\nPOST   /api/courses/\nGET    /api/courses/1/\nPUT    /api/courses/1/\nDELETE /api/courses/1/'
      },
      {
        heading: '4. API testing',
        points: [
          'Use browser tools for simple GET requests.',
          'Use Postman or similar tools.',
          'Test valid and invalid inputs.',
          'Check status codes and response data.'
        ]
      }
    ]
  },

  'JWT Authentication': {
    description: 'JSON Web Token authentication allows a server to issue signed tokens that clients present when accessing protected resources.',
    sections: [
      {
        heading: '1. Install JWT support',
        code: 'pip install djangorestframework-simplejwt'
      },
      {
        heading: '2. Configure authentication',
        code: 'REST_FRAMEWORK = {\n    "DEFAULT_AUTHENTICATION_CLASSES": (\n        "rest_framework_simplejwt.authentication.JWTAuthentication",\n    ),\n}'
      },
      {
        heading: '3. Token endpoints',
        code: 'from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView\nfrom django.urls import path\n\nurlpatterns = [\n    path("token/", TokenObtainPairView.as_view()),\n    path("token/refresh/", TokenRefreshView.as_view()),\n]'
      },
      {
        heading: '4. Important concepts',
        points: [
          'Access token – Used to access protected resources.',
          'Refresh token – Used to obtain a new access token.',
          'Token expiry – Limits how long a token is valid.',
          'Signature – Helps verify token integrity.'
        ]
      },
      {
        heading: '5. Security',
        content: 'Use HTTPS, protect signing keys, set suitable expiry times and avoid exposing tokens in insecure storage.'
      }
    ]
  },

  'Permissions': {
    description: 'Django and Django REST Framework permissions determine which users can access particular resources or perform actions.',
    sections: [
      {
        heading: '1. Authentication and permissions',
        content: 'Authentication identifies the requester. Permissions decide whether the requester is allowed to perform an operation.'
      },
      {
        heading: '2. Built-in permissions',
        points: [
          'AllowAny – Allows unrestricted access.',
          'IsAuthenticated – Requires an authenticated user.',
          'IsAdminUser – Requires staff status.',
          'IsAuthenticatedOrReadOnly – Authenticated users can write; others can read.'
        ]
      },
      {
        heading: '3. Applying a permission',
        code: 'from rest_framework.permissions import IsAuthenticated\nfrom rest_framework.views import APIView\n\nclass ProfileView(APIView):\n    permission_classes = [IsAuthenticated]'
      },
      {
        heading: '4. Object-level permissions',
        content: 'Object-level permissions can restrict access to individual records, such as allowing users to edit only their own complaints.'
      }
    ]
  },

  'Deployment': {
    description: 'Deployment makes a Django application available on a production server.',
    sections: [
      {
        heading: '1. Prepare settings',
        points: [
          'Set DEBUG to False.',
          'Configure allowed hosts.',
          'Use environment variables for secrets.',
          'Configure a production database.',
          'Set up static file handling.'
        ]
      },
      {
        heading: '2. Install production dependencies',
        code: 'pip install gunicorn\npip freeze > requirements.txt'
      },
      {
        heading: '3. Run deployment checks',
        code: 'python manage.py check --deploy'
      },
      {
        heading: '4. Deployment steps',
        points: [
          'Choose a hosting provider.',
          'Upload or connect the source code.',
          'Configure environment variables.',
          'Install dependencies.',
          'Run database migrations.',
          'Collect static files.',
          'Configure the application server.',
          'Enable HTTPS.'
        ]
      }
    ]
  },

  'Django Projects': {
    description: 'Build a complete Django application to practise models, authentication, APIs and deployment.',
    sections: [
      {
        heading: '1. Student management system',
        points: [
          'Create student records.',
          'Display student information.',
          'Update student details.',
          'Delete records.',
          'Add search and filtering.'
        ]
      },
      {
        heading: '2. Learning management system',
        points: [
          'Create user accounts.',
          'Display courses and lessons.',
          'Track topic completion.',
          'Create quizzes.',
          'Store quiz results.'
        ]
      },
      {
        heading: '3. Complaint management system',
        points: [
          'Submit complaints.',
          'Store complaint details.',
          'Assign complaint categories.',
          'Track complaint status.',
          'Provide an administrator dashboard.'
        ]
      },
      {
        heading: '4. Skills practised',
        points: [
          'Django models and ORM.',
          'Authentication and permissions.',
          'CRUD operations.',
          'Django REST Framework.',
          'API integration.',
          'Deployment.'
        ]
      }
    ]
  },

  // ================= DSA BEGINNER =================

  'Introduction to DSA': {
    description: 'Data Structures and Algorithms help organise data and solve problems efficiently.',
    sections: [
      {
        heading: '1. What is a data structure?',
        content: 'A data structure is a way of organising and storing data so that it can be accessed and modified efficiently.'
      },
      {
        heading: '2. What is an algorithm?',
        content: 'An algorithm is a sequence of steps used to solve a particular problem.'
      },
      {
        heading: '3. Types of data structures',
        points: [
          'Array – Stores elements in indexed positions.',
          'Linked List – Stores elements as connected nodes.',
          'Stack – Follows Last In, First Out.',
          'Queue – Follows First In, First Out.',
          'Tree – Organises data hierarchically.',
          'Graph – Represents connections between objects.'
        ]
      },
      {
        heading: '4. Why learn DSA?',
        points: [
          'Improve problem-solving skills.',
          'Write efficient programs.',
          'Prepare for coding interviews.',
          'Understand how software stores and processes data.'
        ]
      }
    ]
  },

  'Time and Space Complexity': {
    description: 'Complexity analysis measures how an algorithm uses time and memory as input size grows.',
    sections: [
      {
        heading: '1. Time complexity',
        content: 'Time complexity describes how the number of operations grows as the input size increases.'
      },
      {
        heading: '2. Common complexities',
        points: [
          'O(1) – Constant time.',
          'O(log n) – Logarithmic time.',
          'O(n) – Linear time.',
          'O(n log n) – Linearithmic time.',
          'O(n²) – Quadratic time.'
        ]
      },
      {
        heading: '3. Example: O(n)',
        code: 'numbers = [10, 20, 30, 40]\n\nfor number in numbers:\n    print(number)',
        output: '10\n20\n30\n40'
      },
      {
        heading: '4. Space complexity',
        content: 'Space complexity describes the extra memory an algorithm needs as input size grows.'
      },
      {
        heading: '5. Why it matters',
        content: 'An efficient algorithm can process larger inputs using less time and memory.'
      }
    ]
  },

  'Arrays': {
    description: 'An array stores elements in an ordered collection that can be accessed using indexes.',
    sections: [
      {
        heading: '1. Creating an array',
        code: 'numbers = [10, 20, 30, 40]\nprint(numbers)'
      },
      {
        heading: '2. Accessing elements',
        code: 'numbers = [10, 20, 30]\nprint(numbers[0])\nprint(numbers[2])',
        output: '10\n30'
      },
      {
        heading: '3. Updating elements',
        code: 'numbers = [10, 20, 30]\nnumbers[1] = 50\nprint(numbers)',
        output: '[10, 50, 30]'
      },
      {
        heading: '4. Common operations',
        points: [
          'Access – Read an element by index.',
          'Update – Change an element.',
          'Traversal – Visit each element.',
          'Search – Find an element.',
          'Insertion and deletion – Add or remove elements.'
        ]
      },
      {
        heading: '5. Real-world uses',
        content: 'Arrays are useful for storing marks, prices, sensor readings and lists of values.'
      }
    ]
  },

  'Strings': {
    description: 'Strings are sequences of characters used to represent text.',
    sections: [
      {
        heading: '1. Creating strings',
        code: 'text = "SkillTrack"\nprint(text)',
        output: 'SkillTrack'
      },
      {
        heading: '2. Accessing characters',
        code: 'text = "Python"\nprint(text[0])\nprint(text[2])',
        output: 'P\nt'
      },
      {
        heading: '3. String traversal',
        code: 'text = "CAT"\nfor char in text:\n    print(char)',
        output: 'C\nA\nT'
      },
      {
        heading: '4. Common string problems',
        points: [
          'Reverse a string.',
          'Check whether a string is a palindrome.',
          'Count vowels and consonants.',
          'Find duplicate characters.',
          'Check whether two strings are anagrams.'
        ]
      }
    ]
  },

  'Searching': {
    description: 'Searching algorithms locate a required element in a collection of data.',
    sections: [
      {
        heading: '1. Linear search',
        content: 'Linear search checks elements one by one until the target is found or the collection ends.',
        code: 'numbers = [10, 20, 30, 40]\ntarget = 30\n\nfor index, number in enumerate(numbers):\n    if number == target:\n        print("Found at index", index)\n        break',
        output: 'Found at index 2'
      },
      {
        heading: '2. Binary search',
        content: 'Binary search repeatedly divides a sorted search range into two halves.',
        code: 'numbers = [10, 20, 30, 40, 50]\ntarget = 40\nleft = 0\nright = len(numbers) - 1\n\nwhile left <= right:\n    mid = (left + right) // 2\n    if numbers[mid] == target:\n        print("Found at index", mid)\n        break\n    elif numbers[mid] < target:\n        left = mid + 1\n    else:\n        right = mid - 1',
        output: 'Found at index 3'
      },
      {
        heading: '3. Complexity',
        points: [
          'Linear search – O(n) time.',
          'Binary search – O(log n) time on sorted data.'
        ]
      },
      {
        heading: '4. Important difference',
        content: 'Binary search requires sorted data. Linear search can work on unsorted data.'
      }
    ]
  },

  'Sorting': {
    description: 'Sorting algorithms arrange data in a particular order, such as ascending or descending.',
    sections: [
      {
        heading: '1. Bubble sort',
        content: 'Bubble sort repeatedly compares neighbouring elements and swaps them if they are in the wrong order.',
        code: 'numbers = [5, 3, 8, 1]\n\nfor i in range(len(numbers)):\n    for j in range(0, len(numbers) - i - 1):\n        if numbers[j] > numbers[j + 1]:\n            numbers[j], numbers[j + 1] = numbers[j + 1], numbers[j]\n\nprint(numbers)',
        output: '[1, 3, 5, 8]'
      },
      {
        heading: '2. Selection sort',
        content: 'Selection sort repeatedly selects the smallest remaining element and places it in the correct position.'
      },
      {
        heading: '3. Insertion sort',
        content: 'Insertion sort builds a sorted section by inserting each new element into its correct position.'
      },
      {
        heading: '4. Common sorting algorithms',
        points: [
          'Bubble Sort.',
          'Selection Sort.',
          'Insertion Sort.',
          'Merge Sort.',
          'Quick Sort.',
          'Heap Sort.'
        ]
      },
      {
        heading: '5. Complexity',
        content: 'Bubble, selection and insertion sort have O(n²) average or worst-case time. Merge sort has O(n log n) time.'
      }
    ]
  },

  'Linked Lists': {
    description: 'A linked list is a linear data structure in which nodes store data and references to other nodes.',
    sections: [
      {
        heading: '1. Structure of a node',
        content: 'A singly linked list node contains data and a reference to the next node.'
      },
      {
        heading: '2. Creating a linked list node',
        code: 'class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nfirst = Node(10)\nsecond = Node(20)\nfirst.next = second'
      },
      {
        heading: '3. Traversal',
        code: 'current = first\nwhile current:\n    print(current.data)\n    current = current.next',
        output: '10\n20'
      },
      {
        heading: '4. Types of linked lists',
        points: [
          'Singly linked list.',
          'Doubly linked list.',
          'Circular linked list.'
        ]
      },
      {
        heading: '5. Advantages and limitations',
        points: [
          'Nodes can be inserted without shifting all later elements.',
          'Dynamic size.',
          'Sequential access is required.',
          'Extra memory is used for links.'
        ]
      }
    ]
  },

  // ================= DSA INTERMEDIATE =================

  'Stacks': {
    description: 'A stack is a linear data structure that follows Last In, First Out (LIFO).',
    sections: [
      {
        heading: '1. Stack operations',
        points: [
          'Push – Add an element.',
          'Pop – Remove the top element.',
          'Peek – View the top element.',
          'isEmpty – Check whether the stack is empty.'
        ]
      },
      {
        heading: '2. Stack example',
        code: 'stack = []\nstack.append(10)\nstack.append(20)\nstack.append(30)\nprint(stack.pop())\nprint(stack)',
        output: '30\n[10, 20]'
      },
      {
        heading: '3. LIFO example',
        content: 'A stack of plates follows LIFO: the last plate placed on top is the first one removed.'
      },
      {
        heading: '4. Applications',
        points: [
          'Undo and redo operations.',
          'Function call management.',
          'Expression evaluation.',
          'Balanced parentheses checking.',
          'Browser history.'
        ]
      }
    ]
  },

  'Queues': {
    description: 'A queue is a linear data structure that follows First In, First Out (FIFO).',
    sections: [
      {
        heading: '1. Queue operations',
        points: [
          'Enqueue – Add an element at the rear.',
          'Dequeue – Remove an element from the front.',
          'Front – View the first element.',
          'isEmpty – Check whether the queue is empty.'
        ]
      },
      {
        heading: '2. Queue example',
        code: 'from collections import deque\n\nqueue = deque()\nqueue.append(10)\nqueue.append(20)\nqueue.append(30)\nprint(queue.popleft())\nprint(queue)',
        output: '10\ndeque([20, 30])'
      },
      {
        heading: '3. FIFO example',
        content: 'People waiting in a ticket queue are served in the order they arrive.'
      },
      {
        heading: '4. Queue types',
        points: [
          'Simple queue.',
          'Circular queue.',
          'Priority queue.',
          'Deque (double-ended queue).'
        ]
      },
      {
        heading: '5. Applications',
        points: [
          'Task scheduling.',
          'Printer queues.',
          'Request processing.',
          'Breadth-first search.'
        ]
      }
    ]
  },

  'Hashing': {
    description: 'Hashing uses a hash function to map keys to locations in a hash table.',
    sections: [
      {
        heading: '1. What is hashing?',
        content: 'Hashing transforms a key into a hash value that helps locate stored data efficiently.'
      },
      {
        heading: '2. Python dictionary example',
        code: 'student = {\n    "name": "Niharika",\n    "branch": "Data Science"\n}\n\nprint(student["name"])',
        output: 'Niharika'
      },
      {
        heading: '3. Hash collisions',
        content: 'A collision happens when different keys produce the same hash location. Hash tables use strategies such as chaining or open addressing to handle collisions.'
      },
      {
        heading: '4. Average complexity',
        content: 'Hash table search, insertion and deletion are typically O(1) on average, but can be O(n) in the worst case.'
      },
      {
        heading: '5. Applications',
        points: [
          'Dictionaries and maps.',
          'Database indexing.',
          'Caching.',
          'Checking duplicates.',
          'Fast lookups.'
        ]
      }
    ]
  },

  'Recursion': {
    description: 'Recursion is a technique where a function calls itself to solve smaller versions of a problem.',
    sections: [
      {
        heading: '1. Base case',
        content: 'A base case stops recursive calls. Without a correct base case, recursion may continue until the program runs out of stack space.'
      },
      {
        heading: '2. Factorial example',
        code: 'def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))',
        output: '120'
      },
      {
        heading: '3. How it works',
        points: [
          'factorial(5) calls factorial(4).',
          'factorial(4) calls factorial(3).',
          'Calls continue until factorial(0).',
          'Results return back through the calls.'
        ]
      },
      {
        heading: '4. Applications',
        points: [
          'Tree traversal.',
          'Graph traversal.',
          'Divide and conquer.',
          'Backtracking.',
          'Mathematical problems.'
        ]
      }
    ]
  },

  'Binary Search Trees': {
    description: 'A Binary Search Tree is a binary tree where values in the left subtree are smaller and values in the right subtree are larger than the node value, under the usual unique-key convention.',
    sections: [
      {
        heading: '1. BST properties',
        points: [
          'Each node has at most two children.',
          'Smaller values are stored on the left.',
          'Larger values are stored on the right.',
          'The property applies recursively to subtrees.'
        ]
      },
      {
        heading: '2. Example',
        code: '       50\n      /  \\\n    30    70\n   /  \\  /  \\\n  20  40 60  80'
      },
      {
        heading: '3. Search',
        content: 'Compare the target with the current node. Move left for a smaller value or right for a larger value.'
      },
      {
        heading: '4. Complexity',
        points: [
          'Average search in a balanced BST – O(log n).',
          'Worst-case search in an unbalanced BST – O(n).'
        ]
      },
      {
        heading: '5. Applications',
        points: [
          'Maintaining ordered data.',
          'Searching and insertion.',
          'Range queries.',
          'Building ordered sets and maps.'
        ]
      }
    ]
  },

  'Trees': {
    description: 'A tree is a hierarchical data structure made up of nodes connected by edges.',
    sections: [
      {
        heading: '1. Tree terminology',
        points: [
          'Root – Topmost node.',
          'Parent – A node with children.',
          'Child – A node connected below a parent.',
          'Leaf – A node with no children.',
          'Subtree – A node and its descendants.',
          'Height – Longest downward path to a leaf.'
        ]
      },
      {
        heading: '2. Binary tree',
        content: 'A binary tree is a tree in which each node has at most two children.'
      },
      {
        heading: '3. Tree traversals',
        points: [
          'Preorder – Root, Left, Right.',
          'Inorder – Left, Root, Right.',
          'Postorder – Left, Right, Root.',
          'Level order – Visit nodes level by level.'
        ]
      },
      {
        heading: '4. Applications',
        points: [
          'File systems.',
          'Organisation charts.',
          'Expression trees.',
          'Search structures.',
          'Decision trees.'
        ]
      }
    ]
  },

  'Heaps': {
    description: 'A heap is a complete binary tree that follows the heap property.',
    sections: [
      {
        heading: '1. Types of heaps',
        points: [
          'Min Heap – Parent is less than or equal to its children.',
          'Max Heap – Parent is greater than or equal to its children.'
        ]
      },
      {
        heading: '2. Min heap example',
        code: '       10\n      /  \\\n    20    30\n   /  \\\n  40  50'
      },
      {
        heading: '3. Python heap example',
        code: 'import heapq\n\nnumbers = [30, 10, 20]\nheapq.heapify(numbers)\nprint(heapq.heappop(numbers))',
        output: '10'
      },
      {
        heading: '4. Common operations',
        points: [
          'Peek minimum or maximum – O(1).',
          'Insert – O(log n).',
          'Remove root – O(log n).',
          'Build heap – O(n).'
        ]
      },
      {
        heading: '5. Applications',
        points: [
          'Priority queues.',
          'Scheduling.',
          'Heap sort.',
          'Finding top K elements.'
        ]
      }
    ]
  },

  // ================= DSA ADVANCED =================

  'Graphs': {
    description: 'A graph is a data structure made of vertices and edges that represents relationships or connections.',
    sections: [
      {
        heading: '1. Graph terminology',
        points: [
          'Vertex – A node.',
          'Edge – A connection between vertices.',
          'Directed graph – Edges have directions.',
          'Undirected graph – Edges have no direction.',
          'Weighted graph – Edges have values or costs.'
        ]
      },
      {
        heading: '2. Graph representation',
        code: 'graph = {\n    "A": ["B", "C"],\n    "B": ["A", "D"],\n    "C": ["A"],\n    "D": ["B"]\n}'
      },
      {
        heading: '3. Graph representations',
        points: [
          'Adjacency list.',
          'Adjacency matrix.',
          'Edge list.'
        ]
      },
      {
        heading: '4. Applications',
        points: [
          'Social networks.',
          'Road maps.',
          'Computer networks.',
          'Recommendation systems.',
          'Dependency management.'
        ]
      }
    ]
  },

  'Graph Traversal': {
    description: 'Graph traversal algorithms visit vertices in a graph in a systematic way.',
    sections: [
      {
        heading: '1. Breadth-First Search (BFS)',
        content: 'BFS explores neighbouring vertices first, usually using a queue.',
        code: 'from collections import deque\n\ngraph = {\n    "A": ["B", "C"],\n    "B": ["D"],\n    "C": [],\n    "D": []\n}\n\nvisited = set(["A"])\nqueue = deque(["A"])\n\nwhile queue:\n    node = queue.popleft()\n    print(node)\n    for neighbour in graph[node]:\n        if neighbour not in visited:\n            visited.add(neighbour)\n            queue.append(neighbour)',
        output: 'A\nB\nC\nD'
      },
      {
        heading: '2. Depth-First Search (DFS)',
        content: 'DFS explores one path as deeply as possible before backtracking.',
        code: 'graph = {\n    "A": ["B", "C"],\n    "B": ["D"],\n    "C": [],\n    "D": []\n}\n\nvisited = set()\n\ndef dfs(node):\n    if node in visited:\n        return\n    visited.add(node)\n    print(node)\n    for neighbour in graph[node]:\n        dfs(neighbour)\n\ndfs("A")',
        output: 'A\nB\nD\nC'
      },
      {
        heading: '3. BFS vs DFS',
        points: [
          'BFS uses a queue.',
          'DFS uses recursion or a stack.',
          'BFS finds shortest paths in unweighted graphs.',
          'DFS is useful for exploring paths and connected components.'
        ]
      }
    ]
  },

  'Dynamic Programming': {
    description: 'Dynamic Programming solves problems by storing results of overlapping subproblems instead of repeatedly calculating them.',
    sections: [
      {
        heading: '1. Main idea',
        content: 'Break a problem into smaller subproblems, solve each subproblem and reuse its stored result.'
      },
      {
        heading: '2. Fibonacci using memoization',
        code: 'def fib(n, memo={}):\n    if n <= 1:\n        return n\n    if n not in memo:\n        memo[n] = fib(n - 1, memo) + fib(n - 2, memo)\n    return memo[n]\n\nprint(fib(6))',
        output: '8'
      },
      {
        heading: '3. Two approaches',
        points: [
          'Memoization – Top-down recursion with stored results.',
          'Tabulation – Bottom-up solution using a table.'
        ]
      },
      {
        heading: '4. Common problems',
        points: [
          'Fibonacci sequence.',
          '0/1 Knapsack.',
          'Longest Common Subsequence.',
          'Coin Change.',
          'Longest Increasing Subsequence.'
        ]
      },
      {
        heading: '5. Benefits',
        content: 'Dynamic Programming can reduce repeated calculations and improve performance for problems with overlapping subproblems and optimal substructure.'
      }
    ]
  },

  'Greedy Algorithms': {
    description: 'Greedy algorithms make the best local choice at each step in the hope of finding a globally optimal solution.',
    sections: [
      {
        heading: '1. How greedy works',
        points: [
          'Identify available choices.',
          'Choose the best local option.',
          'Update the remaining problem.',
          'Repeat until the solution is complete.'
        ]
      },
      {
        heading: '2. Activity selection',
        content: 'A common greedy problem selects the maximum number of non-overlapping activities by repeatedly choosing the activity that finishes earliest.'
      },
      {
        heading: '3. Example',
        code: 'activities = [(1, 3), (2, 5), (4, 6), (6, 8)]\nactivities.sort(key=lambda item: item[1])\n\nselected = []\nlast_end = 0\n\nfor start, end in activities:\n    if start >= last_end:\n        selected.append((start, end))\n        last_end = end\n\nprint(selected)',
        output: '[(1, 3), (4, 6), (6, 8)]'
      },
      {
        heading: '4. Applications',
        points: [
          'Activity selection.',
          'Huffman coding.',
          'Minimum spanning trees.',
          'Certain shortest-path problems.',
          'Interval scheduling.'
        ]
      },
      {
        heading: '5. Important note',
        content: 'A greedy choice does not work for every optimisation problem. The strategy must be proven correct for the particular problem.'
      }
    ]
  },

  'Backtracking': {
    description: 'Backtracking explores possible solutions and abandons a path when it cannot lead to a valid solution.',
    sections: [
      {
        heading: '1. How it works',
        points: [
          'Choose an option.',
          'Check whether it is valid.',
          'Continue exploring.',
          'Undo the choice when it fails.',
          'Try another option.'
        ]
      },
      {
        heading: '2. Example: generating subsets',
        code: 'def subsets(numbers):\n    result = []\n\n    def backtrack(index, path):\n        if index == len(numbers):\n            result.append(path[:])\n            return\n\n        backtrack(index + 1, path)\n        path.append(numbers[index])\n        backtrack(index + 1, path)\n        path.pop()\n\n    backtrack(0, [])\n    return result\n\nprint(subsets([1, 2]))',
        output: '[[], [2], [1], [1, 2]]'
      },
      {
        heading: '3. Common problems',
        points: [
          'N-Queens.',
          'Sudoku solver.',
          'Maze solving.',
          'Generating permutations.',
          'Generating combinations.'
        ]
      },
      {
        heading: '4. Backtracking vs brute force',
        content: 'Backtracking can stop exploring a partial solution as soon as it violates a constraint, avoiding unnecessary work.'
      }
    ]
  },

  'Advanced Sorting': {
    description: 'Advanced sorting algorithms efficiently arrange large datasets using divide-and-conquer or other strategies.',
    sections: [
      {
        heading: '1. Merge sort',
        content: 'Merge sort divides an array into smaller parts, sorts them and merges the sorted parts.',
        code: 'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n\n    result = []\n    while left and right:\n        if left[0] < right[0]:\n            result.append(left.pop(0))\n        else:\n            result.append(right.pop(0))\n\n    return result + left + right\n\nprint(merge_sort([5, 2, 8, 1]))',
        output: '[1, 2, 5, 8]'
      },
      {
        heading: '2. Quick sort',
        content: 'Quick sort chooses a pivot and partitions values into groups around that pivot.'
      },
      {
        heading: '3. Heap sort',
        content: 'Heap sort uses a heap data structure to repeatedly select the next largest or smallest value.'
      },
      {
        heading: '4. Complexity comparison',
        points: [
          'Merge sort – O(n log n) time.',
          'Quick sort – O(n log n) average time, O(n²) worst case.',
          'Heap sort – O(n log n) time.'
        ]
      }
    ]
  },

  'Problem Solving Projects': {
    description: 'Apply DSA concepts to practical problems and strengthen coding interview skills.',
    sections: [
      {
        heading: '1. Contact management system',
        points: [
          'Store contact details.',
          'Search contacts.',
          'Update and delete records.',
          'Use dictionaries or hash tables.'
        ]
      },
      {
        heading: '2. Student ranking system',
        points: [
          'Store student marks.',
          'Sort students by marks.',
          'Search for a student.',
          'Use arrays and sorting algorithms.'
        ]
      },
      {
        heading: '3. Route finder',
        points: [
          'Represent locations as graph vertices.',
          'Represent roads as edges.',
          'Use BFS for unweighted shortest paths.',
          'Explore weighted shortest-path algorithms.'
        ]
      },
      {
        heading: '4. Interview practice',
        points: [
          'Array and string problems.',
          'Searching and sorting problems.',
          'Stack and queue problems.',
          'Tree and graph problems.',
          'Dynamic programming problems.'
        ]
      }
    ]
  },

  // ================= POWER BI BEGINNER =================

  'Introduction to Power BI': {
    description: 'Power BI is a business intelligence platform used to analyse data and create interactive reports and dashboards.',
    sections: [
      {
        heading: '1. What is Power BI?',
        content: 'Power BI helps transform raw data into meaningful information through charts, tables, reports and dashboards.'
      },
      {
        heading: '2. Main components',
        points: [
          'Power BI Desktop – Create reports.',
          'Power BI Service – Publish and share reports online.',
          'Power BI Mobile – View reports on mobile devices.',
          'Power Query – Clean and transform data.',
          'DAX – Create calculations and measures.'
        ]
      },
      {
        heading: '3. Example uses',
        points: [
          'Sales analysis.',
          'Financial reporting.',
          'Customer analysis.',
          'Business performance tracking.',
          'Student performance dashboards.'
        ]
      },
      {
        heading: '4. Typical workflow',
        content: 'Connect to data, clean it, create a data model, build visualisations and publish the report.'
      }
    ]
  },

  'Power BI Desktop': {
    description: 'Power BI Desktop is a Windows application used to connect to data, transform it and build reports.',
    sections: [
      {
        heading: '1. Main areas',
        points: [
          'Report view – Build visual reports.',
          'Table view – Inspect data tables.',
          'Model view – Manage relationships.',
          'Fields pane – Browse data fields.',
          'Visualisations pane – Configure charts.'
        ]
      },
      {
        heading: '2. Create a report',
        points: [
          'Open Power BI Desktop.',
          'Select Get Data.',
          'Choose a data source.',
          'Load or transform the data.',
          'Add charts to the report canvas.'
        ]
      },
      {
        heading: '3. Save a report',
        code: 'File → Save As → ReportName.pbix',
        content: 'The PBIX file stores the report and its model.'
      },
      {
        heading: '4. Best practices',
        points: [
          'Use clear report names.',
          'Organise related visuals.',
          'Keep layouts consistent.',
          'Use meaningful titles.'
        ]
      }
    ]
  },

  'Importing Data': {
    description: 'Power BI can import data from files, databases and online services for analysis.',
    sections: [
      {
        heading: '1. Common sources',
        points: [
          'Excel workbooks.',
          'CSV files.',
          'SQL databases.',
          'Web sources.',
          'SharePoint.',
          'Cloud data platforms.'
        ]
      },
      {
        heading: '2. Import a CSV',
        points: [
          'Open Power BI Desktop.',
          'Choose Get Data.',
          'Select Text/CSV.',
          'Choose the file.',
          'Preview the data.',
          'Select Load or Transform Data.'
        ]
      },
      {
        heading: '3. Import vs DirectQuery',
        content: 'Import loads data into the Power BI model. DirectQuery sends queries to the underlying data source when the report is used.'
      },
      {
        heading: '4. Data checks',
        points: [
          'Check column names.',
          'Verify data types.',
          'Look for missing values.',
          'Check duplicate records.',
          'Confirm date and number formats.'
        ]
      }
    ]
  },

  'Data Sources': {
    description: 'Data sources are the systems and files from which Power BI retrieves information.',
    sections: [
      {
        heading: '1. File sources',
        points: [
          'Excel.',
          'CSV.',
          'XML.',
          'JSON.',
          'Text files.'
        ]
      },
      {
        heading: '2. Database sources',
        points: [
          'SQL Server.',
          'MySQL through supported connectors.',
          'PostgreSQL through supported connectors.',
          'Other supported databases.'
        ]
      },
      {
        heading: '3. Cloud sources',
        points: [
          'Azure services.',
          'SharePoint Online.',
          'Supported online services.',
          'Cloud data warehouses.'
        ]
      },
      {
        heading: '4. Choosing a source',
        content: 'Choose based on data size, refresh needs, security, available connectors and performance requirements.'
      }
    ]
  },

  'Power Query Basics': {
    description: 'Power Query is a data preparation tool used to connect, clean and transform data before analysis.',
    sections: [
      {
        heading: '1. Open Power Query',
        content: 'In Power BI Desktop, choose Transform Data to open Power Query Editor.'
      },
      {
        heading: '2. Common transformations',
        points: [
          'Remove columns.',
          'Rename columns.',
          'Filter rows.',
          'Change data types.',
          'Split columns.',
          'Replace values.',
          'Remove duplicates.'
        ]
      },
      {
        heading: '3. Applied steps',
        content: 'Power Query records transformations as applied steps, allowing them to be reviewed and modified.'
      },
      {
        heading: '4. M language',
        content: 'Power Query uses the M language to describe data extraction and transformation operations.'
      }
    ]
  },

  'Data Cleaning': {
    description: 'Data cleaning identifies and corrects problems that could affect the accuracy of analysis.',
    sections: [
      {
        heading: '1. Common data problems',
        points: [
          'Missing values.',
          'Duplicate rows.',
          'Incorrect data types.',
          'Inconsistent spelling.',
          'Extra spaces.',
          'Invalid dates.'
        ]
      },
      {
        heading: '2. Remove duplicates',
        content: 'In Power Query, select the required columns and use Remove Duplicates when the chosen columns define duplicate records.'
      },
      {
        heading: '3. Handle missing values',
        points: [
          'Remove rows when appropriate.',
          'Replace values when justified.',
          'Keep missing values when they carry meaning.',
          'Document cleaning decisions.'
        ]
      },
      {
        heading: '4. Why cleaning matters',
        content: 'Clean data improves report accuracy, consistency and reliability.'
      }
    ]
  },

  'Basic Visualizations': {
    description: 'Power BI visualisations turn data into charts and tables that help users understand patterns.',
    sections: [
      {
        heading: '1. Common visuals',
        points: [
          'Bar chart – Compare categories.',
          'Column chart – Compare values vertically.',
          'Line chart – Show trends over time.',
          'Pie chart – Show parts of a whole.',
          'Table – Display detailed records.',
          'Card – Highlight a key number.',
          'Slicer – Filter report data.'
        ]
      },
      {
        heading: '2. Create a chart',
        points: [
          'Select a visual type.',
          'Add a category field.',
          'Add a numeric field.',
          'Configure labels and formatting.',
          'Add a clear title.'
        ]
      },
      {
        heading: '3. Example',
        content: 'A sales report can use a column chart to compare revenue by product category and a line chart to show monthly revenue trends.'
      },
      {
        heading: '4. Visualisation best practices',
        points: [
          'Choose visuals that match the question.',
          'Avoid unnecessary decoration.',
          'Use readable labels.',
          'Do not overload a page with charts.',
          'Highlight important comparisons.'
        ]
      }
    ]
  },

  // ================= POWER BI INTERMEDIATE =================

  'Data Transformation': {
    description: 'Data transformation converts source data into a suitable structure for reporting and analysis.',
    sections: [
      {
        heading: '1. Common transformations',
        points: [
          'Split and merge columns.',
          'Pivot and unpivot data.',
          'Group rows.',
          'Change data types.',
          'Create custom columns.',
          'Combine queries.'
        ]
      },
      {
        heading: '2. Custom column',
        code: 'In Power Query:\nAdd Column → Custom Column\n\nExample expression:\n[Quantity] * [UnitPrice]'
      },
      {
        heading: '3. Pivot and unpivot',
        content: 'Pivot turns values into columns. Unpivot turns selected columns into attribute-value rows.'
      },
      {
        heading: '4. Benefits',
        points: [
          'Consistent data structure.',
          'Simpler analysis.',
          'Reduced manual work.',
          'Repeatable transformations.'
        ]
      }
    ]
  },

  'Data Modeling': {
    description: 'Data modeling organises tables and relationships so that reports can answer business questions accurately.',
    sections: [
      {
        heading: '1. What is data modeling?',
        content: 'Data modeling defines how tables connect and how data is organised for analysis.'
      },
      {
        heading: '2. Fact tables',
        content: 'Fact tables store measurable events such as sales, quantities or transactions.'
      },
      {
        heading: '3. Dimension tables',
        content: 'Dimension tables store descriptive information such as customers, products, dates and locations.'
      },
      {
        heading: '4. Star schema',
        content: 'A star schema places a central fact table around related dimension tables. It is a common design for analytical models.'
      },
      {
        heading: '5. Benefits',
        points: [
          'Clear relationships.',
          'Reliable calculations.',
          'Better report performance.',
          'Easier analysis.'
        ]
      }
    ]
  },

  'Relationships': {
    description: 'Relationships connect tables using matching columns so that filters and calculations can work across tables.',
    sections: [
      {
        heading: '1. Relationship example',
        content: 'A Sales table can connect to a Products table using ProductID.'
      },
      {
        heading: '2. Relationship types',
        points: [
          'One-to-one.',
          'One-to-many.',
          'Many-to-one.',
          'Many-to-many.'
        ]
      },
      {
        heading: '3. Cardinality',
        content: 'Cardinality describes how many rows in one table can match rows in another table.'
      },
      {
        heading: '4. Cross-filter direction',
        content: 'Cross-filter direction controls how filters travel between related tables. Use single-direction filtering when possible unless the model requires otherwise.'
      },
      {
        heading: '5. Best practices',
        points: [
          'Use unique keys on the one side.',
          'Avoid unnecessary ambiguous relationships.',
          'Prefer a clear star schema.',
          'Check relationships before creating measures.'
        ]
      }
    ]
  },

  'DAX Introduction': {
    description: 'Data Analysis Expressions (DAX) is a formula language used in Power BI to create calculations.',
    sections: [
      {
        heading: '1. What is DAX?',
        content: 'DAX is used to create calculated columns, measures and calculated tables in a data model.'
      },
      {
        heading: '2. Basic measure',
        code: 'Total Sales = SUM(Sales[Amount])'
      },
      {
        heading: '3. Common DAX functions',
        points: [
          'SUM – Adds values.',
          'AVERAGE – Calculates an average.',
          'COUNT – Counts values.',
          'COUNTROWS – Counts rows.',
          'MIN – Finds the minimum.',
          'MAX – Finds the maximum.',
          'IF – Evaluates a condition.'
        ]
      },
      {
        heading: '4. DAX vs Power Query',
        content: 'Power Query prepares data before loading. DAX calculates values within the data model.'
      }
    ]
  },

  'Calculated Columns': {
    description: 'Calculated columns use DAX expressions to create a value for each row in a table.',
    sections: [
      {
        heading: '1. Example',
        code: 'Total Price = Sales[Quantity] * Sales[UnitPrice]'
      },
      {
        heading: '2. How they work',
        content: 'A calculated column is evaluated row by row and its results are stored in the model.'
      },
      {
        heading: '3. Uses',
        points: [
          'Create categories.',
          'Combine text fields.',
          'Calculate row-level values.',
          'Create columns for grouping.'
        ]
      },
      {
        heading: '4. Calculated column vs measure',
        content: 'Calculated columns store row-level results. Measures calculate results dynamically based on the current filter context.'
      }
    ]
  },

  'Measures': {
    description: 'Measures are DAX calculations evaluated dynamically according to the filters and context of a report.',
    sections: [
      {
        heading: '1. Create a measure',
        code: 'Total Sales = SUM(Sales[Amount])'
      },
      {
        heading: '2. Average sales',
        code: 'Average Sales = AVERAGE(Sales[Amount])'
      },
      {
        heading: '3. Count records',
        code: 'Total Orders = COUNTROWS(Sales)'
      },
      {
        heading: '4. Uses',
        points: [
          'Total revenue.',
          'Average order value.',
          'Total customers.',
          'Profit calculations.',
          'Year-to-date totals.'
        ]
      },
      {
        heading: '5. Benefits',
        content: 'Measures are calculated when used in a visual and respond to report filters.'
      }
    ]
  },

  'Filters and Slicers': {
    description: 'Filters and slicers allow report users to focus on selected parts of a dataset.',
    sections: [
      {
        heading: '1. Filter types',
        points: [
          'Visual-level filter – Affects one visual.',
          'Page-level filter – Affects a report page.',
          'Report-level filter – Affects the entire report.'
        ]
      },
      {
        heading: '2. Slicers',
        content: 'A slicer is an interactive visual that allows users to filter report data by choosing values.'
      },
      {
        heading: '3. Example',
        content: 'A sales dashboard can use a year slicer to show sales only for the selected year.'
      },
      {
        heading: '4. Best practices',
        points: [
          'Use clear slicer titles.',
          'Avoid too many slicers.',
          'Choose suitable single or multiple selection.',
          'Check how filters interact.'
        ]
      }
    ]
  },

  // ================= POWER BI ADVANCED =================

  'Advanced DAX': {
    description: 'Advanced DAX combines functions and filter context to build complex analytical calculations.',
    sections: [
      {
        heading: '1. CALCULATE',
        content: 'CALCULATE evaluates an expression in a modified filter context.',
        code: 'Sales 2025 =\nCALCULATE(\n    [Total Sales],\n    Sales[Year] = 2025\n)'
      },
      {
        heading: '2. FILTER',
        code: 'High Value Sales =\nCALCULATE(\n    [Total Sales],\n    FILTER(Sales, Sales[Amount] > 1000)\n)'
      },
      {
        heading: '3. Useful functions',
        points: [
          'CALCULATE – Changes filter context.',
          'FILTER – Returns rows matching a condition.',
          'ALL – Removes filters from a table or column.',
          'RELATED – Retrieves a related value.',
          'SUMX – Evaluates an expression row by row and sums it.'
        ]
      },
      {
        heading: '4. Context',
        content: 'Row context describes the current row. Filter context describes the filters affecting a calculation.'
      }
    ]
  },

  'Time Intelligence': {
    description: 'Time intelligence functions analyse data across dates and periods such as months, quarters and years.',
    sections: [
      {
        heading: '1. Date table',
        content: 'A dedicated date table with a continuous range of dates is important for reliable time-based calculations.'
      },
      {
        heading: '2. Year-to-date sales',
        code: 'YTD Sales =\nTOTALYTD(\n    [Total Sales],\n    DateTable[Date]\n)'
      },
      {
        heading: '3. Previous year sales',
        code: 'Previous Year Sales =\nCALCULATE(\n    [Total Sales],\n    SAMEPERIODLASTYEAR(DateTable[Date])\n)'
      },
      {
        heading: '4. Common analysis',
        points: [
          'Month-over-month comparison.',
          'Year-over-year growth.',
          'Quarterly performance.',
          'Year-to-date totals.',
          'Rolling periods.'
        ]
      }
    ]
  },

  'Row Level Security': {
    description: 'Row-Level Security (RLS) restricts which rows of data users can see in a Power BI report.',
    sections: [
      {
        heading: '1. Why RLS is used',
        content: 'A regional manager may need to see only sales data for their assigned region.'
      },
      {
        heading: '2. Static RLS',
        content: 'Static RLS uses fixed filter rules assigned to roles.'
      },
      {
        heading: '3. Dynamic RLS',
        content: 'Dynamic RLS uses information about the signed-in user, often through functions such as USERPRINCIPALNAME().'
      },
      {
        heading: '4. Example expression',
        code: 'Sales[Email] = USERPRINCIPALNAME()'
      },
      {
        heading: '5. Important note',
        content: 'Create roles, test them carefully and assign users to roles in the Power BI Service. Workspace permissions and model security must also be considered.'
      }
    ]
  },

  'Dashboard Design': {
    description: 'Dashboard design presents important business information clearly and helps users make decisions.',
    sections: [
      {
        heading: '1. Planning',
        points: [
          'Understand the target audience.',
          'Identify key business questions.',
          'Choose useful metrics.',
          'Organise related information.'
        ]
      },
      {
        heading: '2. Common dashboard elements',
        points: [
          'KPI cards.',
          'Trend charts.',
          'Category comparisons.',
          'Filters and slicers.',
          'Tables for details.'
        ]
      },
      {
        heading: '3. Design principles',
        points: [
          'Use a clear visual hierarchy.',
          'Keep layouts consistent.',
          'Choose readable colours.',
          'Avoid clutter.',
          'Use descriptive titles.'
        ]
      },
      {
        heading: '4. Example',
        content: 'A sales dashboard can show total revenue, profit, monthly trends and top-performing products.'
      }
    ]
  },

  'Power BI Service': {
    description: 'Power BI Service is the online platform used to publish, share, manage and collaborate on Power BI reports.',
    sections: [
      {
        heading: '1. Main features',
        points: [
          'Workspaces.',
          'Reports and dashboards.',
          'Semantic models.',
          'Scheduled refresh.',
          'Sharing and collaboration.',
          'Access management.'
        ]
      },
      {
        heading: '2. Publish a report',
        points: [
          'Open a report in Power BI Desktop.',
          'Select Publish.',
          'Choose a destination workspace.',
          'Open the published report in the Service.'
        ]
      },
      {
        heading: '3. Scheduled refresh',
        content: 'Scheduled refresh updates imported data from its source according to a configured schedule. Some sources require a gateway or additional configuration.'
      },
      {
        heading: '4. Workspaces',
        content: 'Workspaces help teams organise reports, dashboards and related content.'
      }
    ]
  },

  'Report Publishing': {
    description: 'Report publishing makes Power BI reports available to users through the Power BI Service or other supported methods.',
    sections: [
      {
        heading: '1. Publishing workflow',
        points: [
          'Complete the report in Power BI Desktop.',
          'Validate the data model.',
          'Publish to a workspace.',
          'Configure refresh.',
          'Set permissions.',
          'Share with intended users.'
        ]
      },
      {
        heading: '2. Sharing options',
        points: [
          'Share with individual users.',
          'Use workspace roles.',
          'Use supported organisational sharing options.',
          'Publish to web only when public access is appropriate.'
        ]
      },
      {
        heading: '3. Security',
        content: 'Never use Publish to web for confidential or private data because it makes the report publicly accessible.'
      },
      {
        heading: '4. Final checks',
        points: [
          'Check report layout.',
          'Test filters and slicers.',
          'Verify permissions.',
          'Check data refresh.',
          'Confirm the report works for its audience.'
        ]
      }
    ]
  },

  'Business Intelligence Project': {
    description: 'Build an end-to-end Power BI project using a real-world dataset and business questions.',
    sections: [
      {
        heading: '1. Sales analysis project',
        points: [
          'Import sales data from CSV or Excel.',
          'Clean missing and duplicate values.',
          'Create a star-schema data model.',
          'Create relationships.',
          'Build DAX measures.',
          'Create interactive reports.'
        ]
      },
      {
        heading: '2. Suggested KPIs',
        points: [
          'Total Revenue.',
          'Total Orders.',
          'Average Order Value.',
          'Total Profit.',
          'Monthly Sales Growth.'
        ]
      },
      {
        heading: '3. Suggested visuals',
        points: [
          'KPI cards.',
          'Monthly sales line chart.',
          'Category comparison bar chart.',
          'Regional sales map or chart.',
          'Product performance table.'
        ]
      },
      {
        heading: '4. Portfolio outcome',
        points: [
          'Save the PBIX file.',
          'Capture report screenshots.',
          'Write project documentation.',
          'Explain key business findings.',
          'Publish a portfolio-ready project when appropriate.'
        ]
      }
    ]
  },

  // ================= DATA SCIENCE BEGINNER =================

  'Introduction to Data Science': {
    description: 'Data Science combines programming, statistics and domain knowledge to extract useful insights from data.',
    sections: [
      {
        heading: '1. What is Data Science?',
        content: 'Data Science is the process of collecting, cleaning, analysing and interpreting data to solve real-world problems.'
      },
      {
        heading: '2. Data Science workflow',
        points: [
          'Collect data from different sources.',
          'Clean and prepare the data.',
          'Explore the data.',
          'Apply statistical or machine learning methods.',
          'Evaluate results.',
          'Communicate findings.'
        ]
      },
      {
        heading: '3. Important skills',
        points: [
          'Python programming.',
          'SQL and databases.',
          'Statistics and probability.',
          'Data visualisation.',
          'Machine Learning.',
          'Communication and problem-solving.'
        ]
      },
      {
        heading: '4. Applications',
        points: [
          'Healthcare analysis.',
          'Fraud detection.',
          'Sales forecasting.',
          'Recommendation systems.',
          'Customer behaviour analysis.'
        ]
      }
    ]
  },

  'Python for Data Science': {
    description: 'Python provides powerful libraries for data manipulation, numerical computing, visualisation and machine learning.',
    sections: [
      {
        heading: '1. Important libraries',
        points: [
          'NumPy – Numerical calculations.',
          'Pandas – Data manipulation.',
          'Matplotlib – Data visualisation.',
          'Seaborn – Statistical visualisation.',
          'Scikit-learn – Machine Learning.'
        ]
      },
      {
        heading: '2. Import libraries',
        code: 'import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt'
      },
      {
        heading: '3. Create a DataFrame',
        code: 'import pandas as pd\n\ndata = {\n    "Name": ["Anu", "Ravi", "Niharika"],\n    "Marks": [85, 90, 95]\n}\n\ndf = pd.DataFrame(data)\nprint(df)',
        output: '      Name  Marks\n0      Anu     85\n1     Ravi     90\n2  Niharika     95'
      },
      {
        heading: '4. Why Python?',
        content: 'Python has simple syntax and a large ecosystem of libraries, making it useful throughout the data science workflow.'
      }
    ]
  },

  'NumPy Basics': {
    description: 'NumPy is a Python library used for fast numerical computing with multidimensional arrays.',
    sections: [
      {
        heading: '1. Import NumPy',
        code: 'import numpy as np'
      },
      {
        heading: '2. Create an array',
        code: 'import numpy as np\n\nnumbers = np.array([10, 20, 30, 40])\nprint(numbers)',
        output: '[10 20 30 40]'
      },
      {
        heading: '3. Array operations',
        code: 'numbers = np.array([10, 20, 30])\nprint(numbers + 5)\nprint(numbers * 2)',
        output: '[15 25 35]\n[20 40 60]'
      },
      {
        heading: '4. Useful functions',
        points: [
          'np.array() – Create an array.',
          'np.zeros() – Create an array of zeros.',
          'np.ones() – Create an array of ones.',
          'np.arange() – Generate a range.',
          'np.mean() – Calculate mean.',
          'np.sum() – Calculate sum.',
          'np.max() – Find maximum.'
        ]
      },
      {
        heading: '5. Array shape',
        code: 'matrix = np.array([[1, 2], [3, 4]])\nprint(matrix.shape)',
        output: '(2, 2)'
      }
    ]
  },

  'Pandas Basics': {
    description: 'Pandas is a Python library used to organise, manipulate and analyse structured data.',
    sections: [
      {
        heading: '1. Import Pandas',
        code: 'import pandas as pd'
      },
      {
        heading: '2. Create a DataFrame',
        code: 'data = {\n    "Name": ["Anu", "Ravi", "Niharika"],\n    "Age": [20, 21, 20]\n}\n\ndf = pd.DataFrame(data)\nprint(df)'
      },
      {
        heading: '3. Read a CSV file',
        code: 'df = pd.read_csv("students.csv")'
      },
      {
        heading: '4. Important methods',
        points: [
          'head() – Display first rows.',
          'tail() – Display last rows.',
          'info() – Show column information.',
          'describe() – Show numerical summaries.',
          'shape – Show rows and columns.',
          'columns – Display column names.',
          'value_counts() – Count category values.'
        ]
      },
      {
        heading: '5. Selecting data',
        code: 'print(df["Name"])\nprint(df.iloc[0])\nprint(df.loc[0])'
      }
    ]
  },

  'Data Cleaning': {
    description: 'Data cleaning improves data quality by identifying missing, duplicated, inconsistent and incorrect values.',
    sections: [
      {
        heading: '1. Identify missing values',
        code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "Name": ["Anu", "Ravi", None],\n    "Marks": [80, None, 90]\n})\n\nprint(df.isnull().sum())'
      },
      {
        heading: '2. Remove missing values',
        code: 'cleaned_df = df.dropna()'
      },
      {
        heading: '3. Fill missing values',
        code: 'df["Marks"] = df["Marks"].fillna(df["Marks"].mean())'
      },
      {
        heading: '4. Remove duplicates',
        code: 'df = df.drop_duplicates()'
      },
      {
        heading: '5. Other cleaning tasks',
        points: [
          'Correct data types.',
          'Standardise text values.',
          'Remove unnecessary spaces.',
          'Handle invalid records.',
          'Check unusual values and outliers.'
        ]
      }
    ]
  },

  'Exploratory Data Analysis': {
    description: 'Exploratory Data Analysis (EDA) helps understand a dataset using summaries, statistics and visualisations.',
    sections: [
      {
        heading: '1. What is EDA?',
        content: 'EDA is performed before building models to understand patterns, relationships, distributions and unusual observations.'
      },
      {
        heading: '2. First inspection',
        code: 'print(df.head())\nprint(df.shape)\nprint(df.info())\nprint(df.describe())'
      },
      {
        heading: '3. Explore relationships',
        points: [
          'Compare numerical columns.',
          'Analyse category frequencies.',
          'Check correlations.',
          'Identify outliers.',
          'Study missing values.'
        ]
      },
      {
        heading: '4. Example questions',
        points: [
          'Which product has the highest sales?',
          'What is the average student mark?',
          'Which month has the highest revenue?',
          'Are two variables related?'
        ]
      },
      {
        heading: '5. Why EDA matters',
        content: 'EDA helps identify data problems and guides decisions about suitable features, visualisations and modelling techniques.'
      }
    ]
  },

  'Data Visualization': {
    description: 'Data visualisation presents information through charts and graphs to make patterns easier to understand.',
    sections: [
      {
        heading: '1. Matplotlib example',
        code: 'import matplotlib.pyplot as plt\n\nmonths = ["Jan", "Feb", "Mar"]\nsales = [100, 150, 120]\n\nplt.plot(months, sales, marker="o")\nplt.title("Monthly Sales")\nplt.xlabel("Month")\nplt.ylabel("Sales")\nplt.show()'
      },
      {
        heading: '2. Common chart types',
        points: [
          'Bar chart – Compare categories.',
          'Line chart – Show trends.',
          'Histogram – Show distributions.',
          'Scatter plot – Show relationships.',
          'Pie chart – Show proportions.',
          'Box plot – Show spread and potential outliers.'
        ]
      },
      {
        heading: '3. Seaborn example',
        code: 'import seaborn as sns\nimport matplotlib.pyplot as plt\n\nsns.histplot(data=df, x="Marks")\nplt.show()'
      },
      {
        heading: '4. Good visualisation practices',
        points: [
          'Use suitable chart types.',
          'Add clear titles.',
          'Label axes.',
          'Avoid misleading scales.',
          'Use readable legends.'
        ]
      }
    ]
  },

  // ================= DATA SCIENCE INTERMEDIATE =================

  'Statistics for Data Science': {
    description: 'Statistics provides methods to summarise data, understand variation and draw conclusions from observations.',
    sections: [
      {
        heading: '1. Descriptive statistics',
        points: [
          'Mean – Arithmetic average.',
          'Median – Middle value after sorting.',
          'Mode – Most frequent value.',
          'Variance – Measures spread.',
          'Standard deviation – Measures typical spread around the mean.'
        ]
      },
      {
        heading: '2. Example',
        code: 'import numpy as np\n\nmarks = [60, 70, 80, 90, 100]\nprint(np.mean(marks))\nprint(np.median(marks))',
        output: '80.0\n80.0'
      },
      {
        heading: '3. Population and sample',
        content: 'A population includes all members of interest. A sample is a subset selected from that population.'
      },
      {
        heading: '4. Applications',
        points: [
          'Summarising datasets.',
          'Comparing groups.',
          'Understanding uncertainty.',
          'Evaluating experiments.',
          'Supporting business decisions.'
        ]
      }
    ]
  },

  'Probability': {
    description: 'Probability measures how likely an event is to happen, using values from 0 to 1.',
    sections: [
      {
        heading: '1. Basic formula',
        content: 'For equally likely outcomes, probability of an event equals the number of favourable outcomes divided by the total number of outcomes.'
      },
      {
        heading: '2. Coin example',
        code: 'Probability of getting heads = 1 / 2 = 0.5'
      },
      {
        heading: '3. Important concepts',
        points: [
          'Experiment – An action with possible outcomes.',
          'Sample space – All possible outcomes.',
          'Event – A set of outcomes.',
          'Independent events – One event does not change the probability of the other.',
          'Conditional probability – Probability given that another event occurred.'
        ]
      },
      {
        heading: '4. Applications',
        points: [
          'Risk analysis.',
          'Forecasting.',
          'Machine Learning.',
          'A/B testing.',
          'Decision-making under uncertainty.'
        ]
      }
    ]
  },

  'Feature Engineering': {
    description: 'Feature engineering creates or transforms input variables to help machine learning models learn useful patterns.',
    sections: [
      {
        heading: '1. What is a feature?',
        content: 'A feature is an input variable used by a machine learning model to make predictions.'
      },
      {
        heading: '2. Common techniques',
        points: [
          'Scaling numerical features.',
          'Encoding categorical variables.',
          'Extracting date and time features.',
          'Creating interaction features.',
          'Selecting useful features.',
          'Handling missing values.'
        ]
      },
      {
        heading: '3. Example: create a feature',
        code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "BirthYear": [2000, 2002, 2004]\n})\n\ndf["ApproxAge"] = 2026 - df["BirthYear"]\nprint(df)'
      },
      {
        heading: '4. Avoid data leakage',
        content: 'Do not use information that would not be available at prediction time. Fit preprocessing steps on training data and apply them to validation and test data.'
      }
    ]
  },

  'Linear Regression': {
    description: 'Linear Regression is a supervised learning algorithm used to predict a numerical value based on one or more input features.',
    sections: [
      {
        heading: '1. Basic idea',
        content: 'Linear Regression models a relationship between input variables and a numerical target using a linear equation.'
      },
      {
        heading: '2. Equation',
        content: 'For one feature, the model can be written as y = mx + c, where m is the slope and c is the intercept.'
      },
      {
        heading: '3. Python example',
        code: 'from sklearn.linear_model import LinearRegression\n\nX = [[1], [2], [3], [4]]\ny = [2, 4, 6, 8]\n\nmodel = LinearRegression()\nmodel.fit(X, y)\n\nprint(model.predict([[5]]))',
        output: '[10.]'
      },
      {
        heading: '4. Applications',
        points: [
          'House price prediction.',
          'Sales forecasting.',
          'Demand estimation.',
          'Trend analysis.'
        ]
      },
      {
        heading: '5. Limitations',
        content: 'Linear Regression may perform poorly when the relationship is strongly non-linear or important assumptions are not satisfied.'
      }
    ]
  },

  'Logistic Regression': {
    description: 'Logistic Regression is a supervised learning algorithm commonly used for classification problems.',
    sections: [
      {
        heading: '1. What is classification?',
        content: 'Classification predicts a category or class, such as spam or not spam.'
      },
      {
        heading: '2. Sigmoid function',
        content: 'Logistic Regression commonly uses the sigmoid function to convert a linear score into a value between 0 and 1.'
      },
      {
        heading: '3. Python example',
        code: 'from sklearn.linear_model import LogisticRegression\n\nX = [[1], [2], [3], [4], [5], [6]]\ny = [0, 0, 0, 1, 1, 1]\n\nmodel = LogisticRegression()\nmodel.fit(X, y)\nprint(model.predict([[5]]))',
        output: '[1]'
      },
      {
        heading: '4. Applications',
        points: [
          'Spam detection.',
          'Customer churn prediction.',
          'Fraud classification.',
          'Disease risk classification.'
        ]
      },
      {
        heading: '5. Evaluation',
        content: 'Use suitable classification metrics such as precision, recall, F1-score and ROC-AUC, depending on the problem.'
      }
    ]
  },

  'Decision Trees': {
    description: 'Decision Trees make predictions by splitting data into smaller groups using feature-based rules.',
    sections: [
      {
        heading: '1. Tree structure',
        points: [
          'Root node – First decision.',
          'Internal node – A condition or test.',
          'Branch – Result of a decision.',
          'Leaf node – Final prediction.'
        ]
      },
      {
        heading: '2. Example',
        content: 'A loan approval tree may check income first, then credit score, and finally predict whether a loan should be approved.'
      },
      {
        heading: '3. Python example',
        code: 'from sklearn.tree import DecisionTreeClassifier\n\nX = [[20], [25], [30], [35], [40]]\ny = [0, 0, 0, 1, 1]\n\nmodel = DecisionTreeClassifier(random_state=42)\nmodel.fit(X, y)\nprint(model.predict([[38]]))',
        output: '[1]'
      },
      {
        heading: '4. Advantages and limitations',
        points: [
          'Easy to understand.',
          'Can model non-linear decision boundaries.',
          'Can overfit if not controlled.',
          'Small data changes can produce a different tree.'
        ]
      }
    ]
  },

  'Model Evaluation': {
    description: 'Model evaluation measures how well a machine learning model performs on data it has not learned from.',
    sections: [
      {
        heading: '1. Train-test split',
        code: 'from sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42\n)'
      },
      {
        heading: '2. Classification metrics',
        points: [
          'Accuracy – Overall proportion of correct predictions.',
          'Precision – Proportion of predicted positives that are correct.',
          'Recall – Proportion of actual positives correctly identified.',
          'F1-score – Harmonic mean of precision and recall.',
          'Confusion matrix – Counts prediction outcomes.'
        ]
      },
      {
        heading: '3. Regression metrics',
        points: [
          'MAE – Mean Absolute Error.',
          'MSE – Mean Squared Error.',
          'RMSE – Root Mean Squared Error.',
          'R² – Coefficient of determination.'
        ]
      },
      {
        heading: '4. Avoid overfitting',
        content: 'Use validation data or cross-validation for model selection. Keep the test set for final evaluation.'
      }
    ]
  },

  // ================= DATA SCIENCE ADVANCED =================

  'Random Forest': {
    description: 'Random Forest is an ensemble learning algorithm that combines multiple decision trees to improve predictive performance.',
    sections: [
      {
        heading: '1. How it works',
        points: [
          'Creates multiple decision trees.',
          'Uses random samples of training data.',
          'Uses random subsets of features.',
          'Combines predictions from the trees.'
        ]
      },
      {
        heading: '2. Classification and regression',
        content: 'For classification, trees vote for a class. For regression, their predictions are commonly averaged.'
      },
      {
        heading: '3. Python example',
        code: 'from sklearn.ensemble import RandomForestClassifier\n\nmodel = RandomForestClassifier(\n    n_estimators=100,\n    random_state=42\n)\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)'
      },
      {
        heading: '4. Advantages',
        points: [
          'Can model complex relationships.',
          'Combines many trees.',
          'Often performs well on tabular data.',
          'Can estimate feature importance.'
        ]
      },
      {
        heading: '5. Limitations',
        content: 'Random Forest models can use substantial memory and may be less interpretable than a single small decision tree.'
      }
    ]
  },

  'Clustering': {
    description: 'Clustering is an unsupervised learning technique that groups similar data points together.',
    sections: [
      {
        heading: '1. What is clustering?',
        content: 'Clustering discovers groups in data without using predefined target labels.'
      },
      {
        heading: '2. K-Means',
        content: 'K-Means divides data into a chosen number of clusters by assigning points to nearby cluster centres and updating those centres.'
      },
      {
        heading: '3. Python example',
        code: 'from sklearn.cluster import KMeans\n\nX = [[1, 2], [1, 3], [8, 8], [9, 8]]\n\nmodel = KMeans(n_clusters=2, random_state=42, n_init=10)\nmodel.fit(X)\nprint(model.labels_)'
      },
      {
        heading: '4. Other clustering algorithms',
        points: [
          'Hierarchical clustering.',
          'DBSCAN.',
          'Gaussian Mixture Models.'
        ]
      },
      {
        heading: '5. Applications',
        points: [
          'Customer segmentation.',
          'Grouping similar documents.',
          'Image segmentation.',
          'Finding unusual patterns.'
        ]
      }
    ]
  },

  'Dimensionality Reduction': {
    description: 'Dimensionality reduction reduces the number of input features while trying to preserve useful information.',
    sections: [
      {
        heading: '1. Why reduce dimensions?',
        points: [
          'Reduce computational cost.',
          'Remove redundant information.',
          'Support visualisation.',
          'Reduce noise in some datasets.',
          'Simplify models.'
        ]
      },
      {
        heading: '2. Principal Component Analysis',
        content: 'PCA transforms correlated features into a smaller set of uncorrelated components that capture as much variance as possible.'
      },
      {
        heading: '3. Python example',
        code: 'from sklearn.decomposition import PCA\n\npca = PCA(n_components=2)\nX_reduced = pca.fit_transform(X)'
      },
      {
        heading: '4. Other methods',
        points: [
          'PCA.',
          'Linear Discriminant Analysis.',
          't-SNE.',
          'UMAP.'
        ]
      },
      {
        heading: '5. Important note',
        content: 'Scale numerical features where appropriate before applying PCA. Fit transformations using training data only.'
      }
    ]
  },

  'Hyperparameter Tuning': {
    description: 'Hyperparameter tuning searches for model settings that improve performance on validation data.',
    sections: [
      {
        heading: '1. Parameters vs hyperparameters',
        content: 'Parameters are learned from training data. Hyperparameters are settings chosen before or during the training process.'
      },
      {
        heading: '2. Common methods',
        points: [
          'Grid Search – Tests specified combinations.',
          'Random Search – Tests randomly selected combinations.',
          'Bayesian optimisation – Uses previous evaluations to guide the search.'
        ]
      },
      {
        heading: '3. Grid Search example',
        code: 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\n\nparams = {\n    "n_estimators": [50, 100],\n    "max_depth": [None, 5, 10]\n}\n\nsearch = GridSearchCV(\n    RandomForestClassifier(random_state=42),\n    params,\n    cv=5\n)\nsearch.fit(X_train, y_train)\nprint(search.best_params_)'
      },
      {
        heading: '4. Best practices',
        points: [
          'Use cross-validation.',
          'Choose an appropriate scoring metric.',
          'Avoid tuning against the test set.',
          'Consider computational cost.'
        ]
      }
    ]
  },

  'Ensemble Learning': {
    description: 'Ensemble Learning combines predictions from multiple models to improve accuracy, stability or robustness.',
    sections: [
      {
        heading: '1. Bagging',
        content: 'Bagging trains models on different bootstrap samples and combines their predictions. Random Forest is a common example.'
      },
      {
        heading: '2. Boosting',
        content: 'Boosting builds models sequentially, with later models focusing on errors made by earlier models.'
      },
      {
        heading: '3. Stacking',
        content: 'Stacking combines predictions from multiple base models using another model called a meta-model.'
      },
      {
        heading: '4. Common algorithms',
        points: [
          'Random Forest.',
          'AdaBoost.',
          'Gradient Boosting.',
          'XGBoost.',
          'LightGBM.',
          'CatBoost.'
        ]
      },
      {
        heading: '5. Benefits',
        content: 'Ensembles can improve predictive performance, but they may increase training cost and reduce interpretability.'
      }
    ]
  },

  'Model Deployment': {
    description: 'Model deployment makes a trained machine learning model available for real-world predictions.',
    sections: [
      {
        heading: '1. Deployment workflow',
        points: [
          'Train and evaluate the model.',
          'Save the model and preprocessing steps.',
          'Create an API or application.',
          'Load the model in the serving environment.',
          'Accept input and return predictions.',
          'Monitor performance.'
        ]
      },
      {
        heading: '2. Save a model',
        code: 'import joblib\n\njoblib.dump(model, "model.pkl")'
      },
      {
        heading: '3. Load a model',
        code: 'import joblib\n\nmodel = joblib.load("model.pkl")\nprediction = model.predict([[5, 10]])'
      },
      {
        heading: '4. Common tools',
        points: [
          'FastAPI or Flask for APIs.',
          'Docker for packaging.',
          'Cloud platforms for hosting.',
          'Monitoring tools for tracking behaviour.'
        ]
      },
      {
        heading: '5. Production considerations',
        points: [
          'Validate incoming data.',
          'Version models.',
          'Protect endpoints.',
          'Monitor prediction quality.',
          'Plan model updates.'
        ]
      }
    ]
  },

  'Machine Learning Project': {
    description: 'Build a complete machine learning project from data collection to evaluation and deployment.',
    sections: [
      {
        heading: '1. Project idea: Student performance prediction',
        points: [
          'Collect a student performance dataset.',
          'Understand the columns.',
          'Clean missing and invalid values.',
          'Explore patterns and relationships.',
          'Select useful features.'
        ]
      },
      {
        heading: '2. Build the model',
        points: [
          'Split the dataset.',
          'Train a suitable model.',
          'Compare algorithms.',
          'Tune hyperparameters.',
          'Evaluate on unseen test data.'
        ]
      },
      {
        heading: '3. Deployment',
        points: [
          'Save the trained model.',
          'Build a FastAPI endpoint.',
          'Validate user input.',
          'Return predictions.',
          'Test the application.'
        ]
      },
      {
        heading: '4. Portfolio documentation',
        points: [
          'Problem statement.',
          'Dataset description.',
          'Data cleaning steps.',
          'Exploratory analysis.',
          'Model selection and evaluation.',
          'Screenshots and deployment instructions.'
        ]
      }
    ]
  },

  // ================= DATA ENGINEERING BEGINNER =================

  'Introduction to Data Engineering': {
    description: 'Data Engineering focuses on designing and maintaining systems that collect, transform, store and deliver data.',
    sections: [
      {
        heading: '1. What is Data Engineering?',
        content: 'Data Engineering builds reliable data pipelines and platforms so analysts, data scientists and applications can use data.'
      },
      {
        heading: '2. Responsibilities',
        points: [
          'Collect data from sources.',
          'Build ETL and ELT pipelines.',
          'Manage databases and warehouses.',
          'Ensure data quality.',
          'Automate data workflows.',
          'Monitor pipeline reliability.'
        ]
      },
      {
        heading: '3. Important skills',
        points: [
          'Python.',
          'SQL.',
          'Databases.',
          'Data modelling.',
          'Cloud platforms.',
          'Distributed processing.'
        ]
      },
      {
        heading: '4. Data Engineer vs Data Scientist',
        content: 'Data Engineers build the systems that make data available. Data Scientists use data to discover insights and build predictive models.'
      }
    ]
  },

  'Python for Data Engineering': {
    description: 'Python is widely used in Data Engineering to automate data extraction, transformation and loading tasks.',
    sections: [
      {
        heading: '1. Read a CSV file',
        code: 'import pandas as pd\n\ndf = pd.read_csv("sales.csv")\nprint(df.head())'
      },
      {
        heading: '2. Transform data',
        code: 'df["Total"] = df["Quantity"] * df["Price"]\ndf = df.dropna()'
      },
      {
        heading: '3. Save transformed data',
        code: 'df.to_csv("cleaned_sales.csv", index=False)'
      },
      {
        heading: '4. Useful Python skills',
        points: [
          'File handling.',
          'Working with JSON and CSV.',
          'API requests.',
          'Database connections.',
          'Exception handling.',
          'Logging and automation.'
        ]
      },
      {
        heading: '5. Real-world use',
        content: 'A Python pipeline can collect sales data, clean it, calculate totals and store the results in a database or data warehouse.'
      }
    ]
  },

  'SQL Fundamentals': {
    description: 'SQL is essential in Data Engineering for querying, transforming and managing data stored in relational databases.',
    sections: [
      {
        heading: '1. Read data',
        code: 'SELECT *\nFROM customers;'
      },
      {
        heading: '2. Filter data',
        code: 'SELECT *\nFROM orders\nWHERE amount > 1000;'
      },
      {
        heading: '3. Aggregate data',
        code: 'SELECT customer_id, SUM(amount)\nFROM orders\nGROUP BY customer_id;'
      },
      {
        heading: '4. Join tables',
        code: 'SELECT customers.name, orders.amount\nFROM customers\nJOIN orders\nON customers.id = orders.customer_id;'
      },
      {
        heading: '5. Why SQL matters',
        content: 'Data Engineers use SQL to extract, transform, validate and load structured data.'
      }
    ]
  },

  'Databases': {
    description: 'Databases store organised information so applications and data pipelines can retrieve and manage it.',
    sections: [
      {
        heading: '1. Relational databases',
        content: 'Relational databases organise data into tables containing rows and columns. Tables can be connected through keys.'
      },
      {
        heading: '2. Common database systems',
        points: [
          'PostgreSQL.',
          'MySQL.',
          'Microsoft SQL Server.',
          'Oracle Database.',
          'SQLite.'
        ]
      },
      {
        heading: '3. NoSQL databases',
        content: 'NoSQL databases support different data models, including document, key-value, wide-column and graph structures.'
      },
      {
        heading: '4. Important concepts',
        points: [
          'Tables and records.',
          'Primary and foreign keys.',
          'Indexes.',
          'Transactions.',
          'Normalisation.',
          'Backup and recovery.'
        ]
      }
    ]
  },

  'Data Formats': {
    description: 'Data formats define how information is structured and stored for exchange between applications and systems.',
    sections: [
      {
        heading: '1. CSV',
        content: 'CSV stores tabular data as rows of comma-separated values.',
        code: 'name,marks\nAnu,85\nRavi,90'
      },
      {
        heading: '2. JSON',
        content: 'JSON stores structured data using objects and arrays.',
        code: '{\n  "name": "Niharika",\n  "branch": "Data Science"\n}'
      },
      {
        heading: '3. XML',
        content: 'XML represents structured data using nested tags.',
        code: '<student>\n  <name>Niharika</name>\n  <marks>95</marks>\n</student>'
      },
      {
        heading: '4. Parquet',
        content: 'Parquet is a column-oriented storage format commonly used in analytical data systems.'
      },
      {
        heading: '5. Choosing a format',
        points: [
          'CSV – Simple tabular exchange.',
          'JSON – Nested application data.',
          'XML – Structured document exchange.',
          'Parquet – Efficient analytical storage.'
        ]
      }
    ]
  },

  'ETL and ELT': {
    description: 'ETL and ELT are data integration approaches that move data from sources into systems where it can be analysed.',
    sections: [
      {
        heading: '1. ETL',
        content: 'ETL means Extract, Transform, Load. Data is extracted from sources, transformed and then loaded into the destination.'
      },
      {
        heading: '2. ELT',
        content: 'ELT means Extract, Load, Transform. Raw data is first loaded into the destination and transformed there.'
      },
      {
        heading: '3. ETL workflow',
        points: [
          'Extract data from a source.',
          'Clean and transform it.',
          'Load the processed data into a destination.'
        ]
      },
      {
        heading: '4. ETL vs ELT',
        points: [
          'ETL transforms before loading.',
          'ELT loads before transforming.',
          'ELT is common in modern cloud data platforms.',
          'The best approach depends on tools, scale and requirements.'
        ]
      },
      {
        heading: '5. Example',
        content: 'A retail company can extract orders from its application, transform sales information and load the result into an analytical warehouse.'
      }
    ]
  },

  'Data Warehousing': {
    description: 'A data warehouse stores integrated historical data for reporting, analytics and decision-making.',
    sections: [
      {
        heading: '1. What is a data warehouse?',
        content: 'A data warehouse combines data from multiple sources and organises it for analytical queries.'
      },
      {
        heading: '2. Important concepts',
        points: [
          'Fact table – Stores measurable events.',
          'Dimension table – Stores descriptive information.',
          'Star schema – Fact table connected to dimensions.',
          'Data mart – Focused analytical data for a department or subject.'
        ]
      },
      {
        heading: '3. OLTP vs OLAP',
        points: [
          'OLTP – Supports everyday transactions.',
          'OLAP – Supports analytical queries and reporting.'
        ]
      },
      {
        heading: '4. Common platforms',
        points: [
          'Amazon Redshift.',
          'Google BigQuery.',
          'Snowflake.',
          'Azure Synapse Analytics.'
        ]
      },
      {
        heading: '5. Applications',
        content: 'Businesses use warehouses to analyse historical sales, customer activity, financial performance and operational trends.'
      }
    ]
  },

  // ================= DATA ENGINEERING INTERMEDIATE =================

  'Advanced SQL': {
    description: 'Advanced SQL includes complex querying techniques used to transform and analyse large datasets.',
    sections: [
      {
        heading: '1. Common Table Expressions',
        code: 'WITH HighSales AS (\n    SELECT *\n    FROM orders\n    WHERE amount > 1000\n)\nSELECT * FROM HighSales;'
      },
      {
        heading: '2. Window functions',
        code: 'SELECT\n    employee_id,\n    salary,\n    RANK() OVER (ORDER BY salary DESC) AS salary_rank\nFROM employees;'
      },
      {
        heading: '3. Subqueries',
        code: 'SELECT name\nFROM employees\nWHERE salary > (\n    SELECT AVG(salary) FROM employees\n);'
      },
      {
        heading: '4. Important topics',
        points: [
          'CTEs.',
          'Window functions.',
          'Subqueries.',
          'Complex joins.',
          'Query optimisation.',
          'Transactions.'
        ]
      }
    ]
  },

  'Data Pipelines': {
    description: 'A data pipeline is a sequence of automated steps that moves and processes data from source systems to destinations.',
    sections: [
      {
        heading: '1. Pipeline stages',
        points: [
          'Extract data.',
          'Validate incoming data.',
          'Transform records.',
          'Load data into storage.',
          'Monitor execution.'
        ]
      },
      {
        heading: '2. Example pipeline',
        content: 'An online store can collect order data, clean it using Python, load it into a database and provide reports through Power BI.'
      },
      {
        heading: '3. Pipeline components',
        points: [
          'Data sources.',
          'Processing logic.',
          'Storage systems.',
          'Scheduling tools.',
          'Logging and monitoring.'
        ]
      },
      {
        heading: '4. Reliability',
        points: [
          'Handle failures.',
          'Use retries carefully.',
          'Avoid duplicate processing.',
          'Validate output data.',
          'Track pipeline execution.'
        ]
      }
    ]
  },

  'Apache Spark Basics': {
    description: 'Apache Spark is a distributed data processing engine designed to process large datasets across multiple machines.',
    sections: [
      {
        heading: '1. What is Spark?',
        content: 'Spark provides tools for large-scale data processing, SQL analytics, streaming and machine learning.'
      },
      {
        heading: '2. PySpark',
        content: 'PySpark is the Python API for Apache Spark.'
      },
      {
        heading: '3. Create a Spark DataFrame',
        code: 'from pyspark.sql import SparkSession\n\nspark = SparkSession.builder.appName("Example").getOrCreate()\n\ndata = [(1, "Anu"), (2, "Ravi")]\ndf = spark.createDataFrame(data, ["id", "name"])\ndf.show()'
      },
      {
        heading: '4. Common operations',
        points: [
          'select() – Choose columns.',
          'filter() – Filter rows.',
          'groupBy() – Group records.',
          'join() – Combine DataFrames.',
          'count() – Count records.',
          'show() – Display data.'
        ]
      },
      {
        heading: '5. Applications',
        points: [
          'Large-scale data processing.',
          'Log analysis.',
          'Data transformation.',
          'Distributed analytics.'
        ]
      }
    ]
  },

  'Batch Processing': {
    description: 'Batch processing handles a collection of data records together, usually at scheduled intervals.',
    sections: [
      {
        heading: '1. What is batch processing?',
        content: 'Instead of processing each event immediately, a system collects data and processes it as a group.'
      },
      {
        heading: '2. Example',
        content: 'A company may process all sales transactions from the previous day every night to create a daily report.'
      },
      {
        heading: '3. Characteristics',
        points: [
          'Processes groups of records.',
          'Often runs on a schedule.',
          'Suitable for large historical datasets.',
          'Can be efficient for repeated workloads.'
        ]
      },
      {
        heading: '4. Batch vs streaming',
        points: [
          'Batch – Processes accumulated data.',
          'Streaming – Processes events continuously or in near real time.'
        ]
      },
      {
        heading: '5. Tools',
        points: [
          'Apache Spark.',
          'Apache Hadoop.',
          'Workflow schedulers.',
          'Cloud data processing services.'
        ]
      }
    ]
  },

  'Data Modeling': {
    description: 'Data modeling defines how data entities, attributes and relationships are structured for reliable storage and analytics.',
    sections: [
      {
        heading: '1. Conceptual model',
        content: 'A conceptual model describes the main business entities and their relationships at a high level.'
      },
      {
        heading: '2. Logical model',
        content: 'A logical model defines entities, attributes, keys and relationships in more detail.'
      },
      {
        heading: '3. Physical model',
        content: 'A physical model describes how data is implemented in a particular database, including tables, columns and indexes.'
      },
      {
        heading: '4. Analytical modelling',
        points: [
          'Fact tables.',
          'Dimension tables.',
          'Star schemas.',
          'Snowflake schemas.',
          'Slowly changing dimensions.'
        ]
      },
      {
        heading: '5. Why it matters',
        content: 'Good data models improve consistency, query performance and the usability of analytical data.'
      }
    ]
  },

  'Data Quality': {
    description: 'Data quality describes how suitable data is for its intended use.',
    sections: [
      {
        heading: '1. Dimensions of data quality',
        points: [
          'Accuracy – Data reflects reality.',
          'Completeness – Required values are present.',
          'Consistency – Data agrees across systems.',
          'Validity – Values follow expected rules.',
          'Uniqueness – Unwanted duplicates are absent.',
          'Timeliness – Data is available when needed.'
        ]
      },
      {
        heading: '2. Example checks',
        code: 'assert df["customer_id"].notnull().all()\nassert (df["amount"] >= 0).all()\nassert not df["order_id"].duplicated().any()'
      },
      {
        heading: '3. Data validation',
        content: 'Validate schemas, required columns, data types, value ranges and relationships before loading data into important systems.'
      },
      {
        heading: '4. Benefits',
        points: [
          'More trustworthy reports.',
          'Fewer pipeline errors.',
          'Better decisions.',
          'Easier debugging.'
        ]
      }
    ]
  },

  'Workflow Scheduling': {
    description: 'Workflow scheduling automates when data pipelines and dependent tasks should execute.',
    sections: [
      {
        heading: '1. What is scheduling?',
        content: 'Scheduling runs tasks automatically at specific times or when defined conditions are met.'
      },
      {
        heading: '2. Common scheduling needs',
        points: [
          'Run a daily data import.',
          'Process files when they arrive.',
          'Execute tasks in sequence.',
          'Retry failed tasks.',
          'Send completion notifications.'
        ]
      },
      {
        heading: '3. Apache Airflow',
        content: 'Apache Airflow is a platform for authoring, scheduling and monitoring workflows using directed acyclic graphs called DAGs.'
      },
      {
        heading: '4. Simple scheduling example',
        code: 'from datetime import datetime\nfrom airflow import DAG\nfrom airflow.operators.python import PythonOperator\n\ndef greet():\n    print("Pipeline started")\n\nwith DAG(\n    "sample_pipeline",\n    start_date=datetime(2026, 1, 1),\n    schedule="@daily",\n    catchup=False\n) as dag:\n    task = PythonOperator(\n        task_id="greet",\n        python_callable=greet\n    )'
      },
      {
        heading: '5. Monitoring',
        points: [
          'Check task status.',
          'Review execution logs.',
          'Configure retries.',
          'Monitor duration.',
          'Alert on failures.'
        ]
      }
    ]
  },

  // ================= DATA ENGINEERING ADVANCED =================

  'Apache Kafka': {
    description: 'Apache Kafka is a distributed event streaming platform used to publish, store and process event data.',
    sections: [
      {
        heading: '1. What is Kafka?',
        content: 'Kafka allows systems to send and receive streams of events reliably.'
      },
      {
        heading: '2. Important concepts',
        points: [
          'Producer – Sends events.',
          'Consumer – Reads events.',
          'Topic – Named event stream.',
          'Partition – Divides a topic.',
          'Broker – Kafka server.',
          'Consumer group – Consumers working together.'
        ]
      },
      {
        heading: '3. Event flow',
        content: 'A producer publishes an event to a topic. Kafka stores it in a partition, and consumers read it according to their offsets.'
      },
      {
        heading: '4. Example uses',
        points: [
          'Application activity tracking.',
          'Payment event processing.',
          'Log collection.',
          'Real-time analytics.',
          'Data integration.'
        ]
      },
      {
        heading: '5. Reliability concepts',
        points: [
          'Replication.',
          'Consumer offsets.',
          'Partition ordering.',
          'Delivery semantics.',
          'Fault tolerance.'
        ]
      }
    ]
  },

  'Stream Processing': {
    description: 'Stream processing analyses continuously arriving events with low latency.',
    sections: [
      {
        heading: '1. What is stream processing?',
        content: 'Stream processing works with data as it arrives instead of waiting for a complete batch.'
      },
      {
        heading: '2. Example',
        content: 'A payment platform can monitor incoming transactions and identify suspicious patterns while transactions are being processed.'
      },
      {
        heading: '3. Important concepts',
        points: [
          'Events – Individual records.',
          'Event time – When an event occurred.',
          'Processing time – When the system processes it.',
          'Windowing – Groups events over time.',
          'State – Information maintained between events.'
        ]
      },
      {
        heading: '4. Common tools',
        points: [
          'Apache Kafka.',
          'Apache Flink.',
          'Spark Structured Streaming.',
          'Cloud streaming services.'
        ]
      },
      {
        heading: '5. Applications',
        points: [
          'Fraud monitoring.',
          'Live dashboards.',
          'IoT monitoring.',
          'Application logs.',
          'Real-time recommendations.'
        ]
      }
    ]
  },

  'Cloud Data Engineering': {
    description: 'Cloud Data Engineering builds data storage and processing systems using cloud infrastructure and managed services.',
    sections: [
      {
        heading: '1. Cloud data services',
        points: [
          'Object storage.',
          'Managed databases.',
          'Data warehouses.',
          'Data processing services.',
          'Workflow orchestration.',
          'Monitoring services.'
        ]
      },
      {
        heading: '2. Example architecture',
        content: 'A data pipeline can collect files from applications, store them in cloud object storage, transform them and load them into a cloud warehouse.'
      },
      {
        heading: '3. Major platforms',
        points: [
          'Amazon Web Services.',
          'Microsoft Azure.',
          'Google Cloud Platform.'
        ]
      },
      {
        heading: '4. Important considerations',
        points: [
          'Access control.',
          'Data encryption.',
          'Cost management.',
          'Scalability.',
          'Reliability.',
          'Monitoring.'
        ]
      }
    ]
  },

  'Data Lakes': {
    description: 'A data lake stores large amounts of raw or processed data in different formats for analytics and other workloads.',
    sections: [
      {
        heading: '1. What is a data lake?',
        content: 'A data lake can store structured, semi-structured and unstructured data, often using low-cost object storage.'
      },
      {
        heading: '2. Common data types',
        points: [
          'CSV files.',
          'JSON files.',
          'Parquet files.',
          'Images.',
          'Logs.',
          'Application events.'
        ]
      },
      {
        heading: '3. Data lake zones',
        points: [
          'Raw zone – Original incoming data.',
          'Cleaned zone – Validated and cleaned data.',
          'Curated zone – Data prepared for analysis.'
        ]
      },
      {
        heading: '4. Data lake vs data warehouse',
        content: 'A data lake can store diverse data in its original formats. A data warehouse stores structured and modelled data optimised for analytics.'
      },
      {
        heading: '5. Important practices',
        points: [
          'Manage metadata.',
          'Control access.',
          'Validate data.',
          'Organise storage.',
          'Apply lifecycle policies.'
        ]
      }
    ]
  },

  'Distributed Systems': {
    description: 'Distributed systems consist of multiple computers working together to provide a shared service or process data.',
    sections: [
      {
        heading: '1. What is a distributed system?',
        content: 'A distributed system has components running on different machines that communicate over a network.'
      },
      {
        heading: '2. Key characteristics',
        points: [
          'Multiple machines.',
          'Network communication.',
          'Parallel processing.',
          'Fault handling.',
          'Coordination between components.'
        ]
      },
      {
        heading: '3. Challenges',
        points: [
          'Network failures.',
          'Data consistency.',
          'Latency.',
          'Partial failures.',
          'Duplicate messages.',
          'Coordination.'
        ]
      },
      {
        heading: '4. Examples',
        points: [
          'Distributed databases.',
          'Cloud platforms.',
          'Large-scale data processing.',
          'Microservice applications.'
        ]
      },
      {
        heading: '5. Why it matters',
        content: 'Distributed systems allow applications to scale across machines, but require careful design to handle failures and data coordination.'
      }
    ]
  },

  'Pipeline Optimization': {
    description: 'Pipeline optimization improves the speed, cost, reliability and resource efficiency of data workflows.',
    sections: [
      {
        heading: '1. Common bottlenecks',
        points: [
          'Slow source queries.',
          'Large data transfers.',
          'Inefficient transformations.',
          'Poor partitioning.',
          'Insufficient resources.',
          'Repeated processing.'
        ]
      },
      {
        heading: '2. Optimization techniques',
        points: [
          'Filter data early when appropriate.',
          'Select only required columns.',
          'Use efficient file formats such as Parquet.',
          'Partition large datasets appropriately.',
          'Avoid unnecessary data movement.',
          'Use incremental processing.'
        ]
      },
      {
        heading: '3. Monitoring',
        points: [
          'Measure task duration.',
          'Track memory and CPU usage.',
          'Monitor data volume.',
          'Review failed tasks.',
          'Track cloud costs.'
        ]
      },
      {
        heading: '4. Reliability improvements',
        points: [
          'Add validation checks.',
          'Use safe retries.',
          'Design idempotent tasks.',
          'Track pipeline versions.',
          'Create alerts.'
        ]
      }
    ]
  },

  'End-to-End Data Pipeline Project': {
    description: 'Build a complete data pipeline that extracts data, transforms it, stores it and makes it available for analysis.',
    sections: [
      {
        heading: '1. Project idea: Sales data pipeline',
        points: [
          'Collect sales data from CSV files or an API.',
          'Validate incoming records.',
          'Clean missing and duplicate values.',
          'Calculate sales metrics.',
          'Store the processed data in a database.'
        ]
      },
      {
        heading: '2. Build the workflow',
        points: [
          'Use Python for extraction.',
          'Use Pandas for smaller transformations.',
          'Use SQL for database operations.',
          'Schedule the pipeline.',
          'Add logging and error handling.'
        ]
      },
      {
        heading: '3. Analyse the results',
        points: [
          'Connect Power BI to the processed data.',
          'Create sales dashboards.',
          'Compare monthly revenue.',
          'Identify top products.',
          'Track data quality.'
        ]
      },
      {
        heading: '4. Portfolio documentation',
        points: [
          'Architecture diagram.',
          'Dataset description.',
          'Pipeline source code.',
          'Database schema.',
          'Screenshots of results.',
          'Setup and execution instructions.'
        ]
      }
    ]
  },

  // ================= CLOUD COMPUTING BEGINNER =================

  'Introduction to Cloud Computing': {
    description: 'Cloud Computing provides computing resources such as servers, storage, databases and networking over the internet.',
    sections: [
      {
        heading: '1. What is Cloud Computing?',
        content: 'Instead of purchasing and maintaining physical servers, organisations can rent computing resources from cloud providers.'
      },
      {
        heading: '2. Benefits',
        points: [
          'Scalability – Increase or decrease resources.',
          'Cost flexibility – Pay for resources used.',
          'Availability – Access services over the internet.',
          'Reliability – Use distributed infrastructure.',
          'Faster deployment – Create resources quickly.'
        ]
      },
      {
        heading: '3. Cloud providers',
        points: [
          'Amazon Web Services (AWS).',
          'Microsoft Azure.',
          'Google Cloud Platform (GCP).'
        ]
      },
      {
        heading: '4. Real-world examples',
        points: [
          'Hosting websites.',
          'Storing photos and documents.',
          'Running machine learning applications.',
          'Managing company databases.'
        ]
      }
    ]
  },

  'Cloud Service Models': {
    description: 'Cloud service models describe how much of the computing infrastructure is managed by the provider.',
    sections: [
      {
        heading: '1. IaaS – Infrastructure as a Service',
        content: 'Provides virtual machines, storage and networking. The customer manages the operating system and applications.',
        points: ['Example: Amazon EC2 and Azure Virtual Machines.']
      },
      {
        heading: '2. PaaS – Platform as a Service',
        content: 'Provides a managed platform for developing and deploying applications.',
        points: ['Example: Google App Engine and Azure App Service.']
      },
      {
        heading: '3. SaaS – Software as a Service',
        content: 'Provides ready-to-use software over the internet.',
        points: ['Example: Gmail, Microsoft 365 and Salesforce.']
      },
      {
        heading: '4. Comparison',
        points: [
          'IaaS – More infrastructure control.',
          'PaaS – Focus on application development.',
          'SaaS – Use the finished application.'
        ]
      }
    ]
  },

  'Cloud Deployment Models': {
    description: 'Cloud deployment models describe how cloud infrastructure is owned, managed and accessed.',
    sections: [
      {
        heading: '1. Public Cloud',
        content: 'Infrastructure is provided by a cloud provider and shared across customers with logically separated resources.'
      },
      {
        heading: '2. Private Cloud',
        content: 'Cloud infrastructure is dedicated to one organisation.'
      },
      {
        heading: '3. Hybrid Cloud',
        content: 'Combines private infrastructure with public cloud services.'
      },
      {
        heading: '4. Community Cloud',
        content: 'Infrastructure is shared by organisations with common requirements.'
      },
      {
        heading: '5. Choosing a model',
        content: 'Organisations consider security, compliance, cost, control and scalability when selecting a deployment model.'
      }
    ]
  },

  'Virtualization': {
    description: 'Virtualization allows multiple virtual computing environments to run on the same physical hardware.',
    sections: [
      {
        heading: '1. What is virtualization?',
        content: 'Virtualization creates virtual versions of resources such as servers, operating systems, storage and networks.'
      },
      {
        heading: '2. Hypervisor',
        content: 'A hypervisor creates and manages virtual machines.',
        points: [
          'Type 1 – Runs directly on physical hardware.',
          'Type 2 – Runs as software on a host operating system.'
        ]
      },
      {
        heading: '3. Virtual machine',
        content: 'A virtual machine behaves like a computer with its own operating system, virtual CPU, memory and storage.'
      },
      {
        heading: '4. Benefits',
        points: [
          'Better hardware utilisation.',
          'Isolation between environments.',
          'Flexible resource allocation.',
          'Simplified testing and development.'
        ]
      },
      {
        heading: '5. Virtualization vs containers',
        content: 'Virtual machines usually include a guest operating system. Containers share the host operating system kernel and package applications with their dependencies.'
      }
    ]
  },

  'Compute Services': {
    description: 'Compute services provide the processing resources required to run applications, scripts and workloads.',
    sections: [
      {
        heading: '1. Virtual machines',
        content: 'Virtual machines provide configurable CPU, memory, storage and operating system environments.'
      },
      {
        heading: '2. Serverless computing',
        content: 'Serverless services run code without requiring users to manage the underlying servers directly.'
      },
      {
        heading: '3. Containers',
        content: 'Containers package applications and their dependencies into portable execution environments.'
      },
      {
        heading: '4. Examples',
        points: [
          'AWS EC2.',
          'Azure Virtual Machines.',
          'Google Compute Engine.',
          'AWS Lambda.',
          'Azure Functions.'
        ]
      },
      {
        heading: '5. Choosing compute',
        content: 'Consider workload type, performance, scaling needs, operating system requirements and cost.'
      }
    ]
  },

  'Storage Services': {
    description: 'Cloud storage services store files, application data, backups and large datasets.',
    sections: [
      {
        heading: '1. Object storage',
        content: 'Stores data as objects with metadata. It is useful for images, backups, logs and data lake files.',
        points: ['Example: Amazon S3 and Azure Blob Storage.']
      },
      {
        heading: '2. Block storage',
        content: 'Provides storage volumes that can be attached to virtual machines and used like disks.'
      },
      {
        heading: '3. File storage',
        content: 'Provides shared file systems that applications and machines can access.'
      },
      {
        heading: '4. Storage comparison',
        points: [
          'Object – Files and unstructured data.',
          'Block – Disk volumes for workloads.',
          'File – Shared file-system access.'
        ]
      },
      {
        heading: '5. Important practices',
        points: [
          'Control permissions.',
          'Encrypt sensitive information.',
          'Create backups.',
          'Choose appropriate storage classes.',
          'Monitor storage costs.'
        ]
      }
    ]
  },

  'Networking Basics': {
    description: 'Cloud networking connects cloud resources and allows applications to communicate securely.',
    sections: [
      {
        heading: '1. Important concepts',
        points: [
          'IP address – Identifies a network interface.',
          'Subnet – Divides a network into smaller networks.',
          'Router – Forwards network traffic.',
          'DNS – Converts domain names into IP addresses.',
          'Firewall – Controls network traffic.',
          'Load balancer – Distributes incoming requests.'
        ]
      },
      {
        heading: '2. VPC',
        content: 'A Virtual Private Cloud provides an isolated logical network for resources within a cloud environment.'
      },
      {
        heading: '3. Public and private subnets',
        content: 'Public subnets can have routes to an internet gateway. Private subnets typically do not expose resources directly to the public internet.'
      },
      {
        heading: '4. Security',
        points: [
          'Restrict unnecessary ports.',
          'Use security groups or firewall rules.',
          'Use private connectivity where appropriate.',
          'Monitor network traffic.'
        ]
      }
    ]
  },

  // ================= CLOUD COMPUTING INTERMEDIATE =================

  'AWS Fundamentals': {
    description: 'Amazon Web Services (AWS) is a cloud platform offering computing, storage, databases, networking and many other services.',
    sections: [
      {
        heading: '1. Important AWS services',
        points: [
          'EC2 – Virtual servers.',
          'S3 – Object storage.',
          'RDS – Managed relational databases.',
          'Lambda – Serverless computing.',
          'VPC – Virtual networking.',
          'IAM – Identity and access management.'
        ]
      },
      {
        heading: '2. AWS Management Console',
        content: 'The AWS Management Console is a web interface used to create, configure and manage AWS resources.'
      },
      {
        heading: '3. AWS Regions and Availability Zones',
        content: 'A Region is a separate geographic area. Availability Zones are isolated locations within a Region.'
      },
      {
        heading: '4. Getting started',
        points: [
          'Learn the AWS global infrastructure.',
          'Understand the shared responsibility model.',
          'Explore the free learning resources.',
          'Practise with safe, low-cost configurations.',
          'Set billing alerts before creating resources.'
        ]
      }
    ]
  },

  'Azure Fundamentals': {
    description: 'Microsoft Azure is a cloud computing platform that provides infrastructure, application and data services.',
    sections: [
      {
        heading: '1. Important Azure services',
        points: [
          'Azure Virtual Machines – Compute.',
          'Azure Blob Storage – Object storage.',
          'Azure SQL Database – Managed relational database.',
          'Azure Functions – Serverless computing.',
          'Azure Virtual Network – Networking.',
          'Microsoft Entra ID – Identity management.'
        ]
      },
      {
        heading: '2. Azure Portal',
        content: 'The Azure Portal is a web-based interface for creating and managing Azure resources.'
      },
      {
        heading: '3. Resource groups',
        content: 'A resource group is a logical container for resources that belong to an Azure solution.'
      },
      {
        heading: '4. Azure learning path',
        points: [
          'Understand cloud concepts.',
          'Explore core Azure services.',
          'Learn identity and security.',
          'Understand pricing and governance.',
          'Practise resource management.'
        ]
      }
    ]
  },

  'Google Cloud Basics': {
    description: 'Google Cloud Platform provides cloud infrastructure, data analytics, machine learning and application hosting services.',
    sections: [
      {
        heading: '1. Important Google Cloud services',
        points: [
          'Compute Engine – Virtual machines.',
          'Cloud Storage – Object storage.',
          'BigQuery – Data analytics warehouse.',
          'Cloud Run – Managed application platform.',
          'Cloud Functions – Event-driven functions.',
          'Google Kubernetes Engine – Managed Kubernetes.'
        ]
      },
      {
        heading: '2. Google Cloud projects',
        content: 'A Google Cloud project organises resources, APIs, billing and permissions.'
      },
      {
        heading: '3. BigQuery example',
        code: 'SELECT name, marks\nFROM `project.dataset.students`\nWHERE marks > 80;'
      },
      {
        heading: '4. Learning path',
        points: [
          'Understand Regions and Zones.',
          'Explore compute and storage.',
          'Learn IAM.',
          'Practise BigQuery.',
          'Understand monitoring and billing.'
        ]
      }
    ]
  },

  'Virtual Machines': {
    description: 'Virtual Machines provide software-based computers that run their own operating systems and applications.',
    sections: [
      {
        heading: '1. VM components',
        points: [
          'Virtual CPU.',
          'Virtual memory.',
          'Virtual disk.',
          'Network interface.',
          'Guest operating system.'
        ]
      },
      {
        heading: '2. VM lifecycle',
        points: [
          'Create a virtual machine.',
          'Choose an operating system image.',
          'Configure CPU and memory.',
          'Set network and security rules.',
          'Connect and install applications.',
          'Stop or delete resources when no longer needed.'
        ]
      },
      {
        heading: '3. Common uses',
        points: [
          'Hosting web applications.',
          'Running databases.',
          'Development environments.',
          'Testing different operating systems.'
        ]
      },
      {
        heading: '4. Security',
        content: 'Use secure authentication, restrict remote access, apply updates and avoid exposing unnecessary services.'
      }
    ]
  },

  'Cloud Databases': {
    description: 'Cloud databases are managed or self-managed database systems hosted on cloud infrastructure.',
    sections: [
      {
        heading: '1. Relational databases',
        content: 'Relational cloud databases organise information into tables and support SQL.',
        points: ['Examples: Amazon RDS, Azure SQL Database and Cloud SQL.']
      },
      {
        heading: '2. NoSQL databases',
        content: 'NoSQL cloud databases support document, key-value and other data models.',
        points: ['Examples: Amazon DynamoDB, Azure Cosmos DB and Firestore.']
      },
      {
        heading: '3. Managed database benefits',
        points: [
          'Automated backups.',
          'Maintenance support.',
          'Monitoring.',
          'Scaling options.',
          'High availability features.'
        ]
      },
      {
        heading: '4. Important considerations',
        points: [
          'Database security.',
          'Backup and recovery.',
          'Performance.',
          'Network access.',
          'Cost and storage limits.'
        ]
      }
    ]
  },

  'Identity and Access Management': {
    description: 'Identity and Access Management (IAM) controls who can access cloud resources and what actions they can perform.',
    sections: [
      {
        heading: '1. Main concepts',
        points: [
          'Identity – A user, service or application.',
          'Authentication – Verifying identity.',
          'Authorisation – Deciding permitted actions.',
          'Policy – Rules that define access.',
          'Role – A set of permissions that can be assigned or assumed.'
        ]
      },
      {
        heading: '2. Least privilege',
        content: 'Give users and services only the permissions they need to perform their tasks.'
      },
      {
        heading: '3. Best practices',
        points: [
          'Use multi-factor authentication.',
          'Avoid sharing credentials.',
          'Prefer temporary credentials where possible.',
          'Review permissions regularly.',
          'Protect administrative accounts.'
        ]
      },
      {
        heading: '4. Examples',
        points: [
          'AWS IAM.',
          'Microsoft Entra ID.',
          'Google Cloud IAM.'
        ]
      }
    ]
  },

  'Cloud Networking': {
    description: 'Cloud networking designs secure communication between virtual machines, applications, databases and external users.',
    sections: [
      {
        heading: '1. Important components',
        points: [
          'Virtual networks.',
          'Subnets.',
          'Route tables.',
          'Internet gateways.',
          'NAT gateways.',
          'Firewalls and security groups.'
        ]
      },
      {
        heading: '2. Network segmentation',
        content: 'Divide resources into separate network areas to control communication and reduce unnecessary exposure.'
      },
      {
        heading: '3. Load balancing',
        content: 'Load balancers distribute incoming requests across multiple backend resources.'
      },
      {
        heading: '4. Secure design',
        points: [
          'Keep databases private.',
          'Restrict inbound and outbound traffic.',
          'Use encrypted connections.',
          'Monitor network activity.',
          'Review routing rules.'
        ]
      }
    ]
  },

  // ================= CLOUD COMPUTING ADVANCED =================

  'Serverless Computing': {
    description: 'Serverless computing allows developers to run code without directly managing the underlying servers.',
    sections: [
      {
        heading: '1. How it works',
        content: 'The cloud provider manages the infrastructure and executes functions or applications when triggered.'
      },
      {
        heading: '2. Common examples',
        points: [
          'AWS Lambda.',
          'Azure Functions.',
          'Google Cloud Run functions.'
        ]
      },
      {
        heading: '3. Example function',
        code: 'def handler(event, context):\n    name = event.get("name", "Student")\n    return {\n        "message": f"Hello, {name}!"\n    }'
      },
      {
        heading: '4. Benefits and limitations',
        points: [
          'Automatic infrastructure management.',
          'Can scale with incoming requests.',
          'Useful for event-driven workloads.',
          'Execution limits may apply.',
          'Cold starts can affect latency.'
        ]
      }
    ]
  },

  'Containers': {
    description: 'Containers package applications and their dependencies into portable environments that run consistently across systems.',
    sections: [
      {
        heading: '1. What is a container?',
        content: 'A container isolates an application process and packages the libraries and configuration it needs.'
      },
      {
        heading: '2. Container components',
        points: [
          'Image – Application package template.',
          'Container – Running instance of an image.',
          'Registry – Stores and distributes images.',
          'Runtime – Runs containers.'
        ]
      },
      {
        heading: '3. Benefits',
        points: [
          'Portability.',
          'Consistent environments.',
          'Fast startup.',
          'Efficient resource usage.',
          'Simplified deployment.'
        ]
      },
      {
        heading: '4. Container tools',
        points: [
          'Docker.',
          'Podman.',
          'Container registries.',
          'Kubernetes.'
        ]
      }
    ]
  },

  'Docker': {
    description: 'Docker is a platform used to build, package and run applications in containers.',
    sections: [
      {
        heading: '1. Important Docker concepts',
        points: [
          'Dockerfile – Instructions to build an image.',
          'Image – Packaged application template.',
          'Container – Running image instance.',
          'Volume – Persistent storage.',
          'Network – Container communication.'
        ]
      },
      {
        heading: '2. Example Dockerfile',
        code: 'FROM python:3.12-slim\n\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\n\nCMD ["python", "app.py"]'
      },
      {
        heading: '3. Common commands',
        code: 'docker build -t myapp .\ndocker images\ndocker run -p 8000:8000 myapp\ndocker ps\ndocker stop CONTAINER_ID'
      },
      {
        heading: '4. Docker Compose',
        content: 'Docker Compose defines and runs multi-container applications using a YAML configuration file.'
      },
      {
        heading: '5. Best practices',
        points: [
          'Use small trusted base images.',
          'Do not store secrets in images.',
          'Use .dockerignore.',
          'Keep containers updated.',
          'Run with limited permissions.'
        ]
      }
    ]
  },

  'Kubernetes Basics': {
    description: 'Kubernetes is a container orchestration platform that automates deploying, scaling and managing containerised applications.',
    sections: [
      {
        heading: '1. Important components',
        points: [
          'Cluster – Group of machines managed by Kubernetes.',
          'Node – Machine in the cluster.',
          'Pod – Smallest deployable unit.',
          'Deployment – Manages application replicas.',
          'Service – Provides stable network access.',
          'ConfigMap – Stores non-secret configuration.'
        ]
      },
      {
        heading: '2. Kubernetes architecture',
        content: 'The control plane manages the cluster. Worker nodes run application workloads inside Pods.'
      },
      {
        heading: '3. Example commands',
        code: 'kubectl get nodes\nkubectl get pods\nkubectl get deployments\nkubectl describe pod POD_NAME'
      },
      {
        heading: '4. Benefits',
        points: [
          'Automated scheduling.',
          'Scaling.',
          'Self-healing behaviour.',
          'Service discovery.',
          'Rolling updates.'
        ]
      },
      {
        heading: '5. When to use it',
        content: 'Kubernetes is useful for managing containerised applications across multiple machines, but it adds operational complexity.'
      }
    ]
  },

  'Cloud Security': {
    description: 'Cloud security protects cloud infrastructure, applications and data from unauthorised access and threats.',
    sections: [
      {
        heading: '1. Main security areas',
        points: [
          'Identity and access management.',
          'Network security.',
          'Data encryption.',
          'Application security.',
          'Logging and monitoring.',
          'Backup and recovery.'
        ]
      },
      {
        heading: '2. Shared responsibility',
        content: 'Cloud providers and customers have different security responsibilities. The exact division depends on the service model.'
      },
      {
        heading: '3. Security best practices',
        points: [
          'Enable multi-factor authentication.',
          'Use least-privilege permissions.',
          'Encrypt sensitive data.',
          'Keep software updated.',
          'Store secrets securely.',
          'Monitor suspicious activity.'
        ]
      },
      {
        heading: '4. Common threats',
        points: [
          'Misconfigured storage.',
          'Stolen credentials.',
          'Unpatched software.',
          'Exposed services.',
          'Insecure application interfaces.'
        ]
      }
    ]
  },

  'Monitoring and Scaling': {
    description: 'Monitoring observes cloud resources and applications, while scaling adjusts resources to meet workload demands.',
    sections: [
      {
        heading: '1. Important metrics',
        points: [
          'CPU utilisation.',
          'Memory usage.',
          'Network traffic.',
          'Request latency.',
          'Error rate.',
          'Storage usage.'
        ]
      },
      {
        heading: '2. Monitoring',
        content: 'Monitoring tools collect metrics, logs and traces to help identify problems and understand application behaviour.'
      },
      {
        heading: '3. Scaling types',
        points: [
          'Vertical scaling – Increase resources on one machine.',
          'Horizontal scaling – Add more machines or instances.'
        ]
      },
      {
        heading: '4. Auto scaling',
        content: 'Auto scaling automatically adds or removes resources according to configured rules and workload demand.'
      },
      {
        heading: '5. Example tools',
        points: [
          'Amazon CloudWatch.',
          'Azure Monitor.',
          'Google Cloud Monitoring.',
          'Prometheus.',
          'Grafana.'
        ]
      }
    ]
  },

  'Cloud Deployment Project': {
    description: 'Deploy a working application to a cloud platform and learn how to configure, secure and monitor it.',
    sections: [
      {
        heading: '1. Project idea: Deploy a Python web application',
        points: [
          'Build a simple Python or Django application.',
          'Store the source code in GitHub.',
          'Prepare dependencies.',
          'Configure environment variables.',
          'Select a cloud hosting service.'
        ]
      },
      {
        heading: '2. Deployment steps',
        points: [
          'Create a cloud account.',
          'Choose an appropriate hosting service.',
          'Configure application settings.',
          'Deploy the application.',
          'Connect a database if needed.',
          'Test the public application endpoint.'
        ]
      },
      {
        heading: '3. Security and monitoring',
        points: [
          'Use HTTPS.',
          'Keep secrets outside source code.',
          'Configure access permissions.',
          'Review application logs.',
          'Set usage and billing alerts.'
        ]
      },
      {
        heading: '4. Portfolio documentation',
        points: [
          'Project overview.',
          'Architecture diagram.',
          'Cloud services used.',
          'Deployment steps.',
          'Application screenshots.',
          'GitHub repository link.'
        ]
      }
    ]
  },

  // ================= SYSTEM DESIGN BEGINNER =================

  'Introduction to System Design': {
    description: 'System Design is the process of planning the architecture and components of a software system to meet its requirements.',
    sections: [
      {
        heading: '1. What is System Design?',
        content: 'System Design explains how different components such as applications, databases, servers and networks work together.'
      },
      {
        heading: '2. Types of requirements',
        points: [
          'Functional requirements – What the system must do.',
          'Non-functional requirements – How well the system must work, including performance, reliability and security.'
        ]
      },
      {
        heading: '3. Important concepts',
        points: [
          'Scalability.',
          'Availability.',
          'Reliability.',
          'Performance.',
          'Security.',
          'Maintainability.'
        ]
      },
      {
        heading: '4. Example',
        content: 'A food delivery system needs customer accounts, restaurant listings, order management, payment processing and delivery tracking.'
      }
    ]
  },

  'Client Server Architecture': {
    description: 'Client-server architecture separates systems into clients that request services and servers that process requests.',
    sections: [
      {
        heading: '1. Client',
        content: 'A client is an application or device that sends requests, such as a web browser or mobile app.'
      },
      {
        heading: '2. Server',
        content: 'A server receives requests, processes them and sends responses.'
      },
      {
        heading: '3. Request-response flow',
        points: [
          'The client sends a request.',
          'The server receives it.',
          'The server performs required processing.',
          'The server returns a response.',
          'The client displays the result.'
        ]
      },
      {
        heading: '4. Example',
        content: 'When you open a website, your browser requests a page from a server and displays the returned content.'
      },
      {
        heading: '5. Benefits',
        points: [
          'Centralised data management.',
          'Separation of responsibilities.',
          'Multiple clients can use shared services.'
        ]
      }
    ]
  },

  'HTTP and HTTPS': {
    description: 'HTTP and HTTPS are application-layer protocols used for communication between clients and web servers.',
    sections: [
      {
        heading: '1. HTTP',
        content: 'HTTP defines how web clients send requests and servers return responses.'
      },
      {
        heading: '2. HTTPS',
        content: 'HTTPS is HTTP protected by TLS, which provides encryption and helps authenticate the server.'
      },
      {
        heading: '3. Common HTTP methods',
        points: [
          'GET – Retrieve information.',
          'POST – Submit data.',
          'PUT – Replace a resource.',
          'PATCH – Partially update a resource.',
          'DELETE – Remove a resource.'
        ]
      },
      {
        heading: '4. Common status codes',
        points: [
          '200 – OK.',
          '201 – Created.',
          '400 – Bad Request.',
          '401 – Unauthenticated.',
          '403 – Forbidden.',
          '404 – Not Found.',
          '500 – Internal Server Error.'
        ]
      },
      {
        heading: '5. Example',
        code: 'GET /api/students HTTP/1.1\nHost: example.com'
      }
    ]
  },

    'System Design::APIs': {
    description: 'An API allows different software applications to communicate through defined interfaces.',
    sections: [
      {
        heading: '1. What is an API?',
        content: 'An API defines how one application can request data or functionality from another application.'
      },
      {
        heading: '2. REST API',
        content: 'REST APIs commonly use HTTP methods and resource-based URLs to expose application functionality.'
      },
      {
        heading: '3. Example request',
        code: 'GET https://example.com/api/students'
      },
      {
        heading: '4. JSON response',
        code: '{\n  "id": 1,\n  "name": "Anu",\n  "branch": "Data Science"\n}'
      },
      {
        heading: '5. Important API concepts',
        points: [
          'Endpoints.',
          'Methods.',
          'Headers.',
          'Request bodies.',
          'Response codes.',
          'Authentication.',
          'Rate limiting.'
        ]
      }
    ]
  },

   'System Design::Databases': {
    description: 'Databases store and organise application information so it can be retrieved, updated and managed.',
    sections: [
      {
        heading: '1. Relational databases',
        content: 'Relational databases store structured information in tables and use SQL to query and manage it.'
      },
      {
        heading: '2. NoSQL databases',
        content: 'NoSQL databases support different models such as document, key-value, graph and wide-column storage.'
      },
      {
        heading: '3. Database considerations',
        points: [
          'Data consistency.',
          'Query performance.',
          'Transactions.',
          'Indexes.',
          'Backup and recovery.',
          'Scaling.'
        ]
      },
      {
        heading: '4. Choosing a database',
        content: 'Choose a database based on the data model, access patterns, consistency requirements, scale and operational needs.'
      }
    ]
  },

  'SQL vs NoSQL': {
    description: 'SQL and NoSQL databases differ in data models, query approaches and typical use cases.',
    sections: [
      {
        heading: '1. SQL databases',
        points: [
          'Use relational tables.',
          'Usually have a predefined schema.',
          'Support SQL queries.',
          'Often provide strong transaction guarantees.',
          'Examples: PostgreSQL and MySQL.'
        ]
      },
      {
        heading: '2. NoSQL databases',
        points: [
          'Support document, key-value and other models.',
          'May support flexible schemas.',
          'Can suit particular large-scale access patterns.',
          'Examples: MongoDB, Redis and Cassandra.'
        ]
      },
      {
        heading: '3. Comparison',
        content: 'SQL is often a good choice for structured relational data and complex queries. NoSQL can be useful for flexible data models and specialised access patterns.'
      },
      {
        heading: '4. Important note',
        content: 'Neither type is always better. Select a database according to application requirements rather than popularity.'
      }
    ]
  },

  'Basic Networking': {
    description: 'Networking enables computers and services to communicate and exchange information.',
    sections: [
      {
        heading: '1. Important concepts',
        points: [
          'IP address – Identifies a device or interface.',
          'DNS – Resolves domain names.',
          'Router – Forwards packets between networks.',
          'Switch – Connects devices in a local network.',
          'Port – Identifies an application endpoint.',
          'Protocol – Defines communication rules.'
        ]
      },
      {
        heading: '2. TCP and UDP',
        points: [
          'TCP – Connection-oriented and reliable delivery.',
          'UDP – Connectionless communication with lower overhead.'
        ]
      },
      {
        heading: '3. Common ports',
        points: [
          'HTTP – 80.',
          'HTTPS – 443.',
          'SSH – 22.',
          'DNS – 53.'
        ]
      },
      {
        heading: '4. Why networking matters',
        content: 'Understanding networking helps design systems that communicate securely and efficiently across devices and services.'
      }
    ]
  },

  // ================= SYSTEM DESIGN INTERMEDIATE =================

  'Load Balancing': {
    description: 'Load balancing distributes incoming requests across multiple servers or service instances.',
    sections: [
      {
        heading: '1. Why use load balancing?',
        points: [
          'Distribute traffic.',
          'Avoid overloading one server.',
          'Improve availability.',
          'Support horizontal scaling.'
        ]
      },
      {
        heading: '2. Common algorithms',
        points: [
          'Round Robin – Distributes requests in sequence.',
          'Least Connections – Selects a server with fewer active connections.',
          'Weighted Round Robin – Gives servers different traffic shares.',
          'IP Hash – Uses client IP information to select a server.'
        ]
      },
      {
        heading: '3. Types',
        points: [
          'Layer 4 – Uses transport-layer information.',
          'Layer 7 – Uses application-layer information such as HTTP requests.'
        ]
      },
      {
        heading: '4. Health checks',
        content: 'Load balancers can check whether backend servers are healthy and avoid sending traffic to unhealthy instances.'
      }
    ]
  },

  'Caching': {
    description: 'Caching stores frequently accessed data temporarily so future requests can be served faster.',
    sections: [
      {
        heading: '1. What is caching?',
        content: 'A cache keeps copies of data close to the application that needs it, reducing repeated work.'
      },
      {
        heading: '2. Common caching locations',
        points: [
          'Browser cache.',
          'Application cache.',
          'Database query cache.',
          'Content delivery network.',
          'Distributed cache.'
        ]
      },
      {
        heading: '3. Common strategies',
        points: [
          'Cache-aside – Application checks cache before the database.',
          'Write-through – Updates cache and storage together.',
          'Write-behind – Updates cache first and storage later.'
        ]
      },
      {
        heading: '4. Cache invalidation',
        content: 'Cached information can become outdated. Expiration times, explicit invalidation and update strategies help keep it accurate.'
      },
      {
        heading: '5. Common tools',
        points: [
          'Redis.',
          'Memcached.',
          'CDNs.'
        ]
      }
    ]
  },

  'Database Indexing': {
    description: 'Database indexes help queries locate rows more efficiently without scanning an entire table in many cases.',
    sections: [
      {
        heading: '1. What is an index?',
        content: 'An index is an additional data structure maintained by a database to speed up certain data retrieval operations.'
      },
      {
        heading: '2. Example',
        code: 'CREATE INDEX idx_student_email\nON students(email);'
      },
      {
        heading: '3. Common index types',
        points: [
          'B-tree index.',
          'Hash index.',
          'Composite index.',
          'Unique index.'
        ]
      },
      {
        heading: '4. Advantages',
        points: [
          'Faster lookups for suitable queries.',
          'Can improve sorting and joins.',
          'Can enforce uniqueness.'
        ]
      },
      {
        heading: '5. Disadvantages',
        points: [
          'Uses additional storage.',
          'Can slow down inserts and updates.',
          'Requires careful selection.'
        ]
      }
    ]
  },

  'Replication': {
    description: 'Database replication copies data from one database server to one or more other servers.',
    sections: [
      {
        heading: '1. Primary-replica model',
        content: 'A primary database accepts writes and sends changes to replica databases, which can serve read requests depending on the design.'
      },
      {
        heading: '2. Benefits',
        points: [
          'Improved read capacity.',
          'Additional copies of data.',
          'Support for recovery strategies.',
          'Geographic distribution.'
        ]
      },
      {
        heading: '3. Synchronous replication',
        content: 'The system waits for specified replicas to confirm changes before acknowledging a write.'
      },
      {
        heading: '4. Asynchronous replication',
        content: 'The primary acknowledges a write before all replicas have received it, which can introduce replication lag.'
      },
      {
        heading: '5. Challenges',
        points: [
          'Replication lag.',
          'Failover handling.',
          'Conflicting writes in some designs.',
          'Consistency management.'
        ]
      }
    ]
  },

  'Sharding': {
    description: 'Sharding divides a large dataset across multiple database servers or partitions.',
    sections: [
      {
        heading: '1. What is sharding?',
        content: 'Instead of keeping all records on one database server, records are distributed across multiple shards.'
      },
      {
        heading: '2. Sharding strategies',
        points: [
          'Range-based – Split data by ranges.',
          'Hash-based – Use a hash function.',
          'Directory-based – Use a lookup system to locate records.'
        ]
      },
      {
        heading: '3. Example',
        content: 'A customer database may distribute customers across shards based on a hash of customer ID.'
      },
      {
        heading: '4. Benefits',
        points: [
          'Distributes storage.',
          'Can increase write capacity.',
          'Supports horizontal scaling.'
        ]
      },
      {
        heading: '5. Challenges',
        points: [
          'Choosing a shard key.',
          'Cross-shard queries.',
          'Rebalancing data.',
          'Maintaining consistency.'
        ]
      }
    ]
  },

  'Message Queues': {
    description: 'Message queues allow applications to communicate asynchronously by sending messages through a queue or broker.',
    sections: [
      {
        heading: '1. How it works',
        points: [
          'A producer creates a message.',
          'The message is placed in a queue.',
          'A consumer receives the message.',
          'The consumer processes it.',
          'The message is acknowledged according to the system design.'
        ]
      },
      {
        heading: '2. Benefits',
        points: [
          'Loose coupling.',
          'Asynchronous processing.',
          'Traffic buffering.',
          'Improved resilience.'
        ]
      },
      {
        heading: '3. Common technologies',
        points: [
          'RabbitMQ.',
          'Amazon SQS.',
          'Azure Service Bus.',
          'Apache Kafka.'
        ]
      },
      {
        heading: '4. Important concepts',
        points: [
          'Acknowledgements.',
          'Retries.',
          'Dead-letter queues.',
          'Message ordering.',
          'Idempotent consumers.'
        ]
      }
    ]
  },

  'Monolithic Architecture': {
    description: 'A monolithic architecture builds an application as one deployable unit, even when it contains multiple internal modules.',
    sections: [
      {
        heading: '1. How it works',
        content: 'The user interface, business logic and data access components are commonly packaged and deployed together.'
      },
      {
        heading: '2. Advantages',
        points: [
          'Simple initial development.',
          'Straightforward deployment.',
          'Easy local testing.',
          'Less distributed-system complexity.'
        ]
      },
      {
        heading: '3. Disadvantages',
        points: [
          'Large codebases can become difficult to maintain.',
          'Parts may need to scale together.',
          'Changes can require redeploying the whole application.',
          'Teams can become tightly coupled.'
        ]
      },
      {
        heading: '4. When it is suitable',
        content: 'A monolith can be a practical choice for small and medium applications, especially when the system is still evolving.'
      }
    ]
  },

  // ================= SYSTEM DESIGN ADVANCED =================

  'Microservices': {
    description: 'Microservices architecture structures an application as a collection of smaller, independently deployable services.',
    sections: [
      {
        heading: '1. What are microservices?',
        content: 'Each service focuses on a specific business capability and communicates with other services through defined interfaces.'
      },
      {
        heading: '2. Example: E-commerce',
        points: [
          'User service.',
          'Product service.',
          'Order service.',
          'Payment service.',
          'Delivery service.'
        ]
      },
      {
        heading: '3. Communication',
        points: [
          'Synchronous – HTTP or gRPC calls.',
          'Asynchronous – Events and message queues.'
        ]
      },
      {
        heading: '4. Advantages',
        points: [
          'Independent deployment.',
          'Independent scaling.',
          'Clear service ownership.',
          'Technology flexibility.'
        ]
      },
      {
        heading: '5. Challenges',
        points: [
          'Network failures.',
          'Distributed transactions.',
          'Monitoring complexity.',
          'Service communication.',
          'Data consistency.'
        ]
      }
    ]
  },

   'System Design::Distributed Systems': {
    description: 'Distributed systems coordinate multiple computers to provide services, store data or process workloads.',
    sections: [
      {
        heading: '1. Core characteristics',
        points: [
          'Multiple independent machines.',
          'Communication through networks.',
          'Concurrent operations.',
          'Partial failures.',
          'Coordination and shared state.'
        ]
      },
      {
        heading: '2. Common challenges',
        points: [
          'Network latency.',
          'Machine failures.',
          'Message duplication.',
          'Data consistency.',
          'Clock synchronisation.',
          'Split-brain scenarios.'
        ]
      },
      {
        heading: '3. Fault handling',
        content: 'Distributed systems use techniques such as retries, timeouts, replication, health checks and circuit breakers to handle failures.'
      },
      {
        heading: '4. Examples',
        points: [
          'Distributed databases.',
          'Cloud applications.',
          'Large-scale search systems.',
          'Streaming platforms.'
        ]
      }
    ]
  },

  'Scalability': {
    description: 'Scalability is the ability of a system to handle increasing workload by adding or improving resources.',
    sections: [
      {
        heading: '1. Vertical scaling',
        content: 'Vertical scaling increases the resources of one machine, such as CPU, memory or storage.'
      },
      {
        heading: '2. Horizontal scaling',
        content: 'Horizontal scaling adds more machines or application instances to share the workload.'
      },
      {
        heading: '3. Techniques',
        points: [
          'Load balancing.',
          'Caching.',
          'Database replication.',
          'Database sharding.',
          'Asynchronous processing.',
          'CDNs.'
        ]
      },
      {
        heading: '4. Bottlenecks',
        content: 'A system may stop scaling efficiently when a database, network, storage system or shared service becomes overloaded.'
      },
      {
        heading: '5. Example',
        content: 'A website can handle more users by adding application instances behind a load balancer and using caching to reduce repeated database queries.'
      }
    ]
  },

  'Consistency and Availability': {
    description: 'Consistency and availability describe important properties of distributed data systems.',
    sections: [
      {
        heading: '1. Consistency',
        content: 'Consistency concerns whether clients observe data that follows the system’s defined rules after updates.'
      },
      {
        heading: '2. Availability',
        content: 'Availability concerns whether a system continues to respond to requests.'
      },
      {
        heading: '3. Strong consistency',
        content: 'Strong consistency aims for reads to reflect completed writes according to the system’s consistency guarantees.'
      },
      {
        heading: '4. Eventual consistency',
        content: 'Eventual consistency allows replicas to temporarily differ, with the expectation that they converge if updates stop and communication continues.'
      },
      {
        heading: '5. Example',
        content: 'A banking balance may require strong consistency for important transactions, while a social media like count may tolerate temporary differences.'
      }
    ]
  },

  'CAP Theorem': {
    description: 'The CAP theorem describes trade-offs involving consistency, availability and partition tolerance in distributed data systems.',
    sections: [
      {
        heading: '1. Consistency',
        content: 'Every read receives the latest successful write or an error, according to the formal CAP consistency definition.'
      },
      {
        heading: '2. Availability',
        content: 'Every request to a non-failing node receives a response, even if that response may not contain the latest data.'
      },
      {
        heading: '3. Partition tolerance',
        content: 'The system continues operating despite communication failures between parts of the distributed network.'
      },
      {
        heading: '4. Main trade-off',
        content: 'When a network partition occurs, a distributed system must trade off between providing strong consistency and responding to every request.'
      },
      {
        heading: '5. Important note',
        content: 'CAP does not mean a system simply chooses any two properties all the time. The trade-off becomes important when a network partition occurs.'
      }
    ]
  },

  'Fault Tolerance': {
    description: 'Fault tolerance is the ability of a system to continue providing acceptable service when components fail.',
    sections: [
      {
        heading: '1. Common failures',
        points: [
          'Server failure.',
          'Network failure.',
          'Database outage.',
          'Software errors.',
          'Power or infrastructure problems.'
        ]
      },
      {
        heading: '2. Fault-tolerance techniques',
        points: [
          'Replication.',
          'Redundancy.',
          'Automatic failover.',
          'Health checks.',
          'Retries with backoff.',
          'Circuit breakers.'
        ]
      },
      {
        heading: '3. Circuit breaker',
        content: 'A circuit breaker temporarily stops calls to a failing service, helping prevent repeated requests from making the problem worse.'
      },
      {
        heading: '4. Recovery planning',
        points: [
          'Create backups.',
          'Test recovery procedures.',
          'Monitor failures.',
          'Define recovery objectives.',
          'Document incident procedures.'
        ]
      }
    ]
  },

  'System Design Case Studies': {
    description: 'Apply system design concepts to practical applications by identifying requirements, components, data flows and trade-offs.',
    sections: [
      {
        heading: '1. Case study: URL Shortener',
        points: [
          'Accept a long URL.',
          'Generate a unique short code.',
          'Store the mapping in a database.',
          'Redirect users when the short URL is opened.',
          'Cache popular mappings.'
        ]
      },
      {
        heading: '2. Case study: Chat Application',
        points: [
          'User authentication.',
          'Conversation and message storage.',
          'Real-time communication.',
          'Message delivery status.',
          'Notifications.',
          'Scalable connection management.'
        ]
      },
      {
        heading: '3. Case study: Food Delivery',
        points: [
          'Customer and restaurant services.',
          'Order management.',
          'Payment integration.',
          'Delivery assignment.',
          'Location updates.',
          'Notifications.'
        ]
      },
      {
        heading: '4. A design interview approach',
        points: [
          'Clarify functional requirements.',
          'Estimate traffic and storage.',
          'Define APIs.',
          'Design the data model.',
          'Draw high-level architecture.',
          'Identify bottlenecks.',
          'Discuss scalability and reliability.',
          'Explain trade-offs.'
        ]
      }
    ]
  },

}

// GENERAL LESSON FALLBACK
function createFallbackLesson(courseName, topicName) {
  return {
    description: `Learn ${topicName} as part of your ${courseName} learning journey.`,
    sections: [
      {
        heading: 'Lesson unavailable',
        content: `A detailed lesson for ${topicName} is not available yet. Please choose another topic or check back later.`
      }
    ]
  }
}

function Lesson() {
  const { courseId, topicId } = useParams()
  const navigate = useNavigate()

  const courseName = decodeURIComponent(courseId || '')
  const topicName = decodeURIComponent(topicId || '')

  const lesson =
    lessonContent[`${courseName}::${topicName}`] ||
    lessonContent[topicName] ||
    createFallbackLesson(courseName, topicName)

  return (
    <div className="lesson-page">
      <header className="lesson-header">
        <Link to={`/roadmap/${encodeURIComponent(courseName)}`}>
          ← Back to Roadmap
        </Link>

        <h2>SkillTrack.</h2>
        <span>{courseName}</span>
      </header>

      <main className="lesson-container">
        <p className="lesson-label">LEARNING MODULE</p>

        <h1>{topicName}</h1>

        <p className="lesson-description">
          {lesson.description}
        </p>

        <div className="lesson-content">
          {lesson.sections.map((section, index) => (
            <section className="lesson-section" key={index}>
              <h2>{section.heading}</h2>

              {section.content && (
                <p>{section.content}</p>
              )}

              {section.points && (
                <ul>
                  {section.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}

              {section.code && (
                <pre>
                  <code>{section.code}</code>
                </pre>
              )}

              {section.output && (
                <div className="output-box">
                  <strong>Output</strong>
                  <pre>{section.output}</pre>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="lesson-bottom">
          <p>Finished learning this topic?</p>

          <button
            onClick={() =>
              navigate(
                `/quiz/${encodeURIComponent(courseName)}/${encodeURIComponent(topicName)}`
              )
            }
          >
            Take Topic Quiz →
          </button>
        </div>
      </main>
    </div>
  )
}

export default Lesson
