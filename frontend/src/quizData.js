export const quizData = {
  Python: {
    'Introduction to Python': [
      {
        question: 'What is Python?',
        options: ['Programming language', 'Operating system', 'Database', 'Web browser'],
        answer: 0,
        explanation: 'Python is a high-level programming language.'
      },
      {
        question: 'Who created Python?',
        options: ['James Gosling', 'Guido van Rossum', 'Dennis Ritchie', 'Tim Berners-Lee'],
        answer: 1,
        explanation: 'Guido van Rossum created Python.'
      },
      {
        question: 'Which symbol starts a Python comment?',
        options: ['//', '#', '/*', '--'],
        answer: 1,
        explanation: 'Python uses # for single-line comments.'
      },
      {
        question: 'Which extension is used for Python files?',
        options: ['.java', '.py', '.html', '.sql'],
        answer: 1,
        explanation: 'Python files commonly use the .py extension.'
      },
      {
        question: 'Is Python case-sensitive?',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Python treats uppercase and lowercase names differently.'
      }
    ],

    'Variables and Data Types': [
      {
        question: 'Which symbol assigns a value to a variable?',
        options: ['==', '=', ':', '!='],
        answer: 1,
        explanation: '= assigns a value to a variable.'
      },
      {
        question: 'Which data type stores whole numbers?',
        options: ['str', 'float', 'int', 'bool'],
        answer: 2,
        explanation: 'int stores integer values.'
      },
      {
        question: 'What is the data type of "Hello"?',
        options: ['int', 'str', 'float', 'bool'],
        answer: 1,
        explanation: 'Text inside quotes is a string.'
      },
      {
        question: 'What is the output of type(10)?',
        options: ["<class 'str'>", "<class 'float'>", "<class 'int'>", "<class 'bool'>"],
        answer: 2,
        explanation: '10 is an integer.'
      },
      {
        question: 'Which is a Boolean value?',
        options: ['"True"', '1.5', 'True', '"1"'],
        answer: 2,
        explanation: 'True without quotes is a Boolean value.'
      }
    ],

    'Operators': [
      {
        question: 'Which operator performs addition?',
        options: ['-', '+', '*', '/'],
        answer: 1,
        explanation: '+ performs addition.'
      },
      {
        question: 'What is 10 % 3?',
        options: ['3', '1', '0', '10'],
        answer: 1,
        explanation: '% returns the remainder.'
      },
      {
        question: 'Which operator checks equality?',
        options: ['=', '==', '!=', '>='],
        answer: 1,
        explanation: '== checks whether two values are equal.'
      },
      {
        question: 'What is 2 ** 3?',
        options: ['6', '8', '9', '5'],
        answer: 1,
        explanation: '** performs exponentiation.'
      },
      {
        question: 'Which keyword represents logical AND?',
        options: ['or', 'not', 'and', '&'],
        answer: 2,
        explanation: 'and returns True when both conditions are True.'
      }
    ],

    'Input and Output': [
      {
        question: 'Which function accepts user input?',
        options: ['print()', 'input()', 'type()', 'range()'],
        answer: 1,
        explanation: 'input() reads information entered by the user.'
      },
      {
        question: 'Which function displays output?',
        options: ['input()', 'read()', 'print()', 'write()'],
        answer: 2,
        explanation: 'print() displays output.'
      },
      {
        question: 'What does input() return by default?',
        options: ['int', 'float', 'str', 'bool'],
        answer: 2,
        explanation: 'input() returns a string.'
      },
      {
        question: 'Which converts a string into an integer?',
        options: ['str()', 'int()', 'float()', 'bool()'],
        answer: 1,
        explanation: 'int() converts a valid numeric string into an integer.'
      },
      {
        question: 'What does print("Hello", "World") display?',
        options: ['HelloWorld', 'Hello World', 'Error', 'Hello,World'],
        answer: 1,
        explanation: 'print() separates multiple values with a space by default.'
      }
    ],

    'Conditional Statements': [
      {
        question: 'Which keyword starts a conditional statement?',
        options: ['for', 'if', 'while', 'def'],
        answer: 1,
        explanation: 'if starts a conditional statement.'
      },
      {
        question: 'Which keyword checks another condition?',
        options: ['elseif', 'else if', 'elif', 'then'],
        answer: 2,
        explanation: 'Python uses elif for additional conditions.'
      },
      {
        question: 'What runs when an if condition is False and an else block exists?',
        options: ['if block', 'else block', 'Both blocks', 'Neither block'],
        answer: 1,
        explanation: 'The else block runs when the if condition is False.'
      },
      {
        question: 'What is the output?\nx = 5\nif x > 3:\n    print("Yes")',
        options: ['No', 'Yes', '5', 'Error'],
        answer: 1,
        explanation: '5 is greater than 3, so Yes is printed.'
      },
      {
        question: 'Which operator checks inequality?',
        options: ['==', '=', '!=', '<='],
        answer: 2,
        explanation: '!= checks whether values are different.'
      }
    ],

    'Loops': [
      {
        question: 'Which loop iterates over a sequence?',
        options: ['if', 'for', 'def', 'class'],
        answer: 1,
        explanation: 'A for loop iterates over sequence items.'
      },
      {
        question: 'Which loop runs while a condition is True?',
        options: ['for', 'if', 'while', 'else'],
        answer: 2,
        explanation: 'A while loop repeats while its condition remains True.'
      },
      {
        question: 'What does break do?',
        options: ['Skips an iteration', 'Stops the loop', 'Restarts the loop', 'Creates a loop'],
        answer: 1,
        explanation: 'break terminates the nearest enclosing loop.'
      },
      {
        question: 'What does continue do?',
        options: ['Ends the program', 'Exits the loop', 'Skips to the next iteration', 'Restarts the program'],
        answer: 2,
        explanation: 'continue skips the rest of the current iteration.'
      },
      {
        question: 'What does range(3) generate?',
        options: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '3, 2, 1'],
        answer: 1,
        explanation: 'range(3) generates 0, 1 and 2.'
      }
    ],

    'Strings': [
      {
        question: 'Which data type represents text?',
        options: ['int', 'str', 'float', 'bool'],
        answer: 1,
        explanation: 'str represents strings or text.'
      },
      {
        question: 'What is the output of "Python"[0]?',
        options: ['P', 'y', 'n', 'Error'],
        answer: 0,
        explanation: 'String indexing starts at 0.'
      },
      {
        question: 'Which method converts text to uppercase?',
        options: ['lower()', 'upper()', 'capitalize_all()', 'uppercase()'],
        answer: 1,
        explanation: 'upper() converts string characters to uppercase.'
      },
      {
        question: 'What does len("Hello") return?',
        options: ['4', '5', '6', 'Hello'],
        answer: 1,
        explanation: 'Hello contains five characters.'
      },
      {
        question: 'Which operator joins two strings?',
        options: ['+', '-', '/', '%'],
        answer: 0,
        explanation: '+ concatenates strings.'
      }
    ],

    'Lists and Tuples': [
      {
        question: 'Which brackets create a Python list?',
        options: ['()', '{}', '[]', '<>'],
        answer: 2,
        explanation: 'Lists use square brackets.'
      },
      {
        question: 'Are Python lists mutable?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Lists can be modified after creation.'
      },
      {
        question: 'Which brackets create a tuple?',
        options: ['[]', '{}', '()', '<>'],
        answer: 2,
        explanation: 'Tuples commonly use parentheses.'
      },
      {
        question: 'Which method adds an item to a list?',
        options: ['add()', 'append()', 'insert_end()', 'push()'],
        answer: 1,
        explanation: 'append() adds an item to the end of a list.'
      },
      {
        question: 'Can a tuple be modified after creation?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'Tuples are immutable.'
      }
    ],

    'Functions': [
      {
        question: 'Which keyword defines a function?',
        options: ['function', 'def', 'fun', 'define'],
        answer: 1,
        explanation: 'Python uses def to define functions.'
      },
      {
        question: 'Which keyword sends a value back from a function?',
        options: ['print', 'return', 'break', 'yield'],
        answer: 1,
        explanation: 'return sends a result back to the caller.'
      },
      {
        question: 'What is a parameter?',
        options: ['A function name', 'A variable in a function definition', 'An output statement', 'A loop'],
        answer: 1,
        explanation: 'A parameter receives a value passed to a function.'
      },
      {
        question: 'What does a function call do?',
        options: ['Deletes a function', 'Executes a function', 'Creates a variable only', 'Stops Python'],
        answer: 1,
        explanation: 'Calling a function executes its code.'
      },
      {
        question: 'What is the output?\ndef add(a, b):\n    return a + b\nprint(add(2, 3))',
        options: ['2', '3', '5', '23'],
        answer: 2,
        explanation: 'The function returns 2 + 3, which is 5.'
      }
    ],

    'Decorators': [
      {
        question: 'What is a decorator?',
        options: ['A function that modifies or extends another function', 'A loop', 'A data type', 'A database'],
        answer: 0,
        explanation: 'A decorator wraps a function to add or change behaviour.'
      },
      {
        question: 'Which symbol is used for decorator syntax?',
        options: ['#', '@', '$', '&'],
        answer: 1,
        explanation: 'Python uses @ before a decorator name.'
      },
      {
        question: 'What does a function decorator commonly receive?',
        options: ['A function', 'Only an integer', 'A database', 'An operating system'],
        answer: 0,
        explanation: 'A function decorator commonly receives a function as its argument.'
      },
      {
        question: 'Which decorator creates a static method?',
        options: ['@classmethod', '@staticmethod', '@property', '@abstractmethod'],
        answer: 1,
        explanation: '@staticmethod defines a static method.'
      },
      {
        question: 'Can decorators be used to add logging?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Decorators can add logging without changing the original function body.'
      }
    ],

    'Generators': [
      {
        question: 'Which keyword produces a value from a generator?',
        options: ['return', 'yield', 'print', 'break'],
        answer: 1,
        explanation: 'yield produces a value and pauses generator execution.'
      },
      {
        question: 'What does calling a generator function return?',
        options: ['An iterator', 'A database', 'A class only', 'A file'],
        answer: 0,
        explanation: 'Calling a generator function returns a generator iterator.'
      },
      {
        question: 'Do generators normally produce all values at once?',
        options: ['Yes', 'No'],
        answer: 1,
                explanation: 'Generators produce values lazily, one at a time.'
      },
      {
        question: 'Which function retrieves the next generator value?',
        options: ['next()', 'following()', 'step()', 'get()'],
        answer: 0,
        explanation: 'next() requests the next value from an iterator.'
      },
      {
        question: 'Which exception indicates an iterator is exhausted?',
        options: ['ValueError', 'StopIteration', 'TypeError', 'KeyError'],
        answer: 1,
        explanation: 'StopIteration signals that no more values are available.'
      }
    ],

    'Iterators': [
      {
        question: 'What is an iterator?',
        options: ['An object that returns values one at a time', 'A database', 'A string method', 'A class keyword'],
        answer: 0,
        explanation: 'An iterator provides values one at a time.'
      },
      {
        question: 'Which function creates an iterator from an iterable?',
        options: ['next()', 'iter()', 'list()', 'range()'],
        answer: 1,
        explanation: 'iter() returns an iterator from an iterable.'
      },
      {
        question: 'Which function gets the next item?',
        options: ['next()', 'get()', 'read()', 'item()'],
        answer: 0,
        explanation: 'next() retrieves the next item from an iterator.'
      },
      {
        question: 'Which method makes a custom object iterable?',
        options: ['__start__()', '__iter__()', '__create__()', '__loop__()'],
        answer: 1,
        explanation: '__iter__() returns an iterator.'
      },
      {
        question: 'Which exception indicates no more iterator values?',
        options: ['IndexError', 'StopIteration', 'NameError', 'SyntaxError'],
        answer: 1,
        explanation: 'StopIteration signals iterator exhaustion.'
      }
    ],

    'Regular Expressions': [
      {
        question: 'Which module supports regular expressions?',
        options: ['math', 're', 'os', 'sys'],
        answer: 1,
        explanation: 'The re module provides regular expression operations.'
      },
      {
        question: 'What does re.search() do?',
        options: ['Searches for a match anywhere in a string', 'Deletes a string', 'Sorts a list', 'Creates a file'],
        answer: 0,
        explanation: 're.search() looks for the first match anywhere in the string.'
      },
      {
        question: 'Which pattern matches a digit?',
        options: ['\\d', '\\s', '\\w', '\\D'],
        answer: 0,
        explanation: '\\d matches a digit.'
      },
      {
        question: 'Which symbol means zero or more repetitions?',
        options: ['+', '*', '?', '^'],
        answer: 1,
        explanation: '* matches zero or more repetitions.'
      },
      {
        question: 'What does re.findall() return?',
        options: ['All matching results', 'Only a number', 'A database', 'A Boolean always'],
        answer: 0,
        explanation: 'findall() returns all non-overlapping matches as a list.'
      }
    ],

    'Working with APIs': [
      {
        question: 'What does API stand for?',
        options: ['Application Programming Interface', 'Advanced Python Integration', 'Application Process Internet', 'Automated Program Input'],
        answer: 0,
        explanation: 'API stands for Application Programming Interface.'
      },
      {
        question: 'Which HTTP method commonly retrieves data?',
        options: ['POST', 'GET', 'DELETE', 'PATCH'],
        answer: 1,
        explanation: 'GET is commonly used to retrieve a resource.'
      },
      {
        question: 'Which format is commonly used for API data?',
        options: ['JSON', 'MP3', 'EXE', 'PNG'],
        answer: 0,
        explanation: 'JSON is a common format for exchanging API data.'
      },
      {
        question: 'Which Python library is commonly used to make HTTP requests?',
        options: ['requests', 'math', 'turtle', 'random'],
        answer: 0,
        explanation: 'The requests library makes HTTP requests.'
      },
      {
        question: 'What does HTTP status code 404 mean?',
        options: ['Success', 'Not Found', 'Unauthorized', 'Server Started'],
        answer: 1,
        explanation: '404 indicates that the requested resource was not found.'
      }
    ],

    'Python Projects': [
      {
        question: 'What is the first step in building a project?',
        options: ['Understand the problem', 'Delete the code', 'Skip planning', 'Deploy immediately'],
        answer: 0,
        explanation: 'Understanding the problem helps define project requirements.'
      },
      {
        question: 'Why do developers test their projects?',
        options: ['To find errors', 'To increase file size', 'To remove features', 'To avoid users'],
        answer: 0,
        explanation: 'Testing helps find errors and verify expected behaviour.'
      },
      {
        question: 'What is Git commonly used for?',
        options: ['Version control', 'Image editing', 'Video playback', 'Operating systems'],
        answer: 0,
        explanation: 'Git tracks changes in source code.'
      },
      {
        question: 'What does debugging mean?',
        options: ['Finding and fixing errors', 'Deleting all code', 'Changing a computer', 'Creating a database only'],
        answer: 0,
        explanation: 'Debugging identifies and fixes problems in a program.'
      },
      {
        question: 'Why should a project include a README file?',
        options: ['To explain the project', 'To hide the code', 'To delete files', 'To replace Python'],
        answer: 0,
        explanation: 'A README explains the project, setup and usage.'
      }
    ]
  },

  SQL: {
    'Introduction to Databases': [
      {
        question: 'What is a database?',
        options: ['Organized collection of data', 'Programming language', 'Web browser', 'Operating system'],
        answer: 0,
        explanation: 'A database stores organized information.'
      },
      {
        question: 'What does DBMS stand for?',
        options: ['Database Management System', 'Data Backup Main Service', 'Database Memory Software', 'Digital Base Management'],
        answer: 0,
        explanation: 'DBMS means Database Management System.'
      },
      {
        question: 'Which is an example of a relational database?',
        options: ['MySQL', 'HTML', 'CSS', 'Python'],
        answer: 0,
        explanation: 'MySQL is a relational database management system.'
      },
      {
        question: 'What is a table made up of?',
        options: ['Rows and columns', 'Slides and pages', 'Images only', 'Folders only'],
        answer: 0,
        explanation: 'Database tables organize information into rows and columns.'
      },
      {
        question: 'What does a primary key identify?',
        options: ['A row uniquely', 'A database server', 'A column type only', 'A password'],
        answer: 0,
        explanation: 'A primary key uniquely identifies each row in a table.'
      }
    ],

    'Introduction to SQL': [
      {
        question: 'What does SQL stand for?',
        options: ['Structured Query Language', 'Simple Question Language', 'System Query Logic', 'Standard Quick Language'],
        answer: 0,
        explanation: 'SQL stands for Structured Query Language.'
      },
      {
        question: 'What is SQL used for?',
        options: ['Managing relational databases', 'Editing videos', 'Creating operating systems', 'Designing hardware'],
        answer: 0,
        explanation: 'SQL is used to query and manage relational databases.'
      },
      {
        question: 'Which command retrieves data?',
        options: ['INSERT', 'SELECT', 'DELETE', 'UPDATE'],
        answer: 1,
        explanation: 'SELECT retrieves records from a table.'
      },
      {
        question: 'Which command creates a table?',
        options: ['CREATE TABLE', 'GET TABLE', 'OPEN TABLE', 'SHOW TABLE'],
        answer: 0,
        explanation: 'CREATE TABLE defines a new table.'
      },
      {
        question: 'Is SQL used with relational databases?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'SQL is the standard language for working with relational databases.'
      }
    ],

    'SELECT Statement': [
      {
        question: 'Which command retrieves records?',
        options: ['SELECT', 'INSERT', 'DELETE', 'UPDATE'],
        answer: 0,
        explanation: 'SELECT retrieves data from database tables.'
      },
      {
        question: 'What does SELECT * return?',
        options: ['All columns', 'Only first column', 'No columns', 'Only primary key'],
        answer: 0,
        explanation: '* selects all columns.'
      },
      {
        question: 'Which keyword specifies the table?',
        options: ['FROM', 'WHERE', 'ORDER', 'GROUP'],
        answer: 0,
        explanation: 'FROM specifies the source table.'
      },
      {
        question: 'Which query retrieves the name column?',
        options: ['SELECT name FROM students;', 'GET name students;', 'SHOW students.name;', 'READ name FROM students;'],
        answer: 0,
        explanation: 'SELECT name FROM students retrieves the name column.'
      },
      {
        question: 'Does SELECT modify stored data?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'SELECT reads data without changing it.'
      }
    ],

    'WHERE Clause': [
      {
        question: 'What is WHERE used for?',
        options: ['Filtering records', 'Creating a table', 'Deleting a database', 'Sorting all records'],
        answer: 0,
        explanation: 'WHERE filters records using a condition.'
      },
      {
        question: 'Which operator checks equality in SQL?',
        options: ['=', '==', '===', ':='],
        answer: 0,
        explanation: 'SQL uses = to compare equality.'
      },
      {
        question: 'Which operator checks a range?',
        options: ['BETWEEN', 'LIKE', 'ORDER', 'JOIN'],
        answer: 0,
        explanation: 'BETWEEN checks whether a value is within a range.'
      },
      {
        question: 'Which operator matches a pattern?',
        options: ['LIKE', 'MATCHES ONLY', 'PATTERN', 'FIND'],
        answer: 0,
        explanation: 'LIKE performs pattern matching.'
      },
      {
        question: 'Which condition selects ages above 18?',
        options: ['age > 18', 'age < 18', 'age = 18', 'age != 18'],
        answer: 0,
        explanation: 'The greater-than operator selects ages above 18.'
      }
    ],

    'ORDER BY': [
      {
        question: 'What does ORDER BY do?',
        options: ['Sorts query results', 'Deletes rows', 'Creates columns', 'Joins tables'],
        answer: 0,
        explanation: 'ORDER BY sorts returned records.'
      },
      {
        question: 'What is the default sorting order?',
        options: ['Ascending', 'Descending', 'Random', 'None'],
        answer: 0,
        explanation: 'Ascending order is the default.'
      },
      {
        question: 'Which keyword sorts in descending order?',
        options: ['DESC', 'ASC', 'DOWN', 'REVERSE'],
        answer: 0,
        explanation: 'DESC sorts values from highest to lowest.'
      },
      {
        question: 'Which clause sorts names alphabetically?',
        options: ['ORDER BY name ASC', 'GROUP BY name', 'WHERE name', 'JOIN name'],
        answer: 0,
        explanation: 'ORDER BY name ASC sorts names alphabetically.'
      },
      {
        question: 'Can ORDER BY sort using multiple columns?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Multiple columns can be listed in ORDER BY.'
      }
    ],
        'DISTINCT': [
      {
        question: 'What does DISTINCT do?',
        options: ['Removes duplicate result values', 'Deletes a table', 'Adds new records', 'Sorts records'],
        answer: 0,
        explanation: 'DISTINCT returns unique combinations of selected columns.'
      },
      {
        question: 'Where is DISTINCT placed?',
        options: ['After SELECT', 'After FROM', 'After WHERE', 'Before SELECT'],
        answer: 0,
        explanation: 'DISTINCT appears immediately after SELECT.'
      },
      {
        question: 'Does DISTINCT modify the original table?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'DISTINCT changes the query result, not stored table data.'
      },
      {
        question: 'Which query returns unique cities?',
        options: ['SELECT DISTINCT city FROM students;', 'SELECT city UNIQUE students;', 'GET DISTINCT city;', 'REMOVE DUPLICATES city;'],
        answer: 0,
        explanation: 'SELECT DISTINCT city returns unique city values.'
      },
      {
        question: 'Can DISTINCT be used with multiple columns?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'DISTINCT can return unique combinations of multiple columns.'
      }
    ],

    'INSERT, UPDATE and DELETE': [
      {
        question: 'Which command adds new records?',
        options: ['INSERT', 'SELECT', 'UPDATE', 'DROP'],
        answer: 0,
        explanation: 'INSERT adds new rows to a table.'
      },
      {
        question: 'Which command modifies existing records?',
        options: ['UPDATE', 'INSERT', 'CREATE', 'SELECT'],
        answer: 0,
        explanation: 'UPDATE changes existing rows.'
      },
      {
        question: 'Which command removes selected rows?',
        options: ['DELETE', 'DROP', 'ALTER', 'SELECT'],
        answer: 0,
        explanation: 'DELETE removes rows from a table.'
      },
      {
        question: 'What may happen if UPDATE has no WHERE clause?',
        options: ['All rows may be updated', 'No rows are updated', 'The database is deleted', 'A new table is created'],
        answer: 0,
        explanation: 'Without WHERE, UPDATE can affect every row.'
      },
      {
        question: 'What may happen if DELETE has no WHERE clause?',
        options: ['All rows may be deleted', 'Only one row is deleted', 'A new row is inserted', 'Nothing happens'],
        answer: 0,
        explanation: 'Without WHERE, DELETE can remove every row.'
      }
    ],

    'Aggregate Functions': [
      {
        question: 'Which function counts rows?',
        options: ['COUNT()', 'SUM()', 'AVG()', 'MAX()'],
        answer: 0,
        explanation: 'COUNT() counts rows or non-NULL values depending on its argument.'
      },
      {
        question: 'Which function calculates an average?',
        options: ['AVG()', 'SUM()', 'MIN()', 'COUNT()'],
        answer: 0,
        explanation: 'AVG() calculates the average of numeric values.'
      },
      {
        question: 'Which function finds the largest value?',
        options: ['MAX()', 'MIN()', 'TOP()', 'HIGH()'],
        answer: 0,
        explanation: 'MAX() returns the largest value.'
      },
      {
        question: 'Which function adds numeric values?',
        options: ['SUM()', 'COUNT()', 'AVG()', 'MIN()'],
        answer: 0,
        explanation: 'SUM() calculates the total.'
      },
      {
        question: 'Which function finds the smallest value?',
        options: ['MIN()', 'MAX()', 'SUM()', 'AVG()'],
        answer: 0,
        explanation: 'MIN() returns the smallest value.'
      }
    ],

    'GROUP BY': [
      {
        question: 'What does GROUP BY do?',
        options: ['Groups rows with matching values', 'Deletes duplicate rows', 'Sorts columns only', 'Creates a database'],
        answer: 0,
        explanation: 'GROUP BY creates groups for aggregate calculations.'
      },
      {
        question: 'Which functions are commonly used with GROUP BY?',
        options: ['COUNT() and SUM()', 'PRINT() and INPUT()', 'OPEN() and CLOSE()', 'CREATE() and DROP()'],
        answer: 0,
        explanation: 'Aggregate functions calculate results for each group.'
      },
      {
        question: 'Which clause filters groups?',
        options: ['HAVING', 'WHERE', 'ORDER BY', 'FROM'],
        answer: 0,
        explanation: 'HAVING filters grouped results.'
      },
      {
        question: 'Can GROUP BY be used with multiple columns?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'You can group by more than one column.'
      },
      {
        question: 'Which clause normally appears before GROUP BY?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        answer: 0,
        explanation: 'WHERE filters rows before grouping.'
      }
    ],

    'HAVING': [
      {
        question: 'What does HAVING filter?',
        options: ['Groups', 'Database names', 'Column definitions', 'Indexes'],
        answer: 0,
        explanation: 'HAVING filters grouped results.'
      },
      {
        question: 'Which clause filters individual rows?',
        options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'],
        answer: 0,
        explanation: 'WHERE filters individual rows before grouping.'
      },
      {
        question: 'Can HAVING be used with aggregate functions?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'HAVING commonly filters groups using aggregate conditions.'
      },
      {
        question: 'Which query filters groups with more than five students?',
        options: [
          'SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 5;',
          'SELECT city WHERE COUNT(*) > 5;',
          'DELETE GROUP city;',
          'ORDER BY COUNT(*) > 5;'
        ],
        answer: 0,
        explanation: 'HAVING filters grouped results based on aggregate values.'
      },
      {
        question: 'Can WHERE replace HAVING for filtering aggregate results?',
        options: ['Yes, always', 'No'],
        answer: 1,
        explanation: 'WHERE filters rows before grouping; HAVING filters groups.'
      }
    ],
        'Joins': [
      {
        question: 'What is a JOIN used for?',
        options: ['Combining rows from tables', 'Deleting databases', 'Creating indexes only', 'Sorting files'],
        answer: 0,
        explanation: 'JOIN combines related records from tables.'
      },
      {
        question: 'Which JOIN returns matching rows from both tables?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'FULL JOIN'],
        answer: 0,
        explanation: 'INNER JOIN returns rows with matching join conditions.'
      },
      {
        question: 'Which JOIN keeps all rows from the left table?',
        options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'RIGHT JOIN'],
        answer: 0,
        explanation: 'LEFT JOIN preserves all left-table rows.'
      },
      {
        question: 'What does a CROSS JOIN produce?',
        options: ['Cartesian product', 'Only matching rows', 'Only unique rows', 'No rows'],
        answer: 0,
        explanation: 'CROSS JOIN combines every row from one table with every row from the other.'
      },
      {
        question: 'Can tables be joined using related columns?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'JOIN conditions commonly match primary and foreign key columns.'
      }
    ],

    'Subqueries': [
      {
        question: 'What is a subquery?',
        options: ['A query inside another query', 'A database server', 'A table constraint', 'A data type'],
        answer: 0,
        explanation: 'A subquery is nested inside another SQL statement.'
      },
      {
        question: 'Where can a subquery appear?',
        options: ['WHERE clause', 'SELECT clause', 'FROM clause', 'All of these'],
        answer: 3,
        explanation: 'Subqueries can appear in several parts of SQL statements.'
      },
      {
        question: 'Which operator checks whether a value matches any value in a list?',
        options: ['IN', 'LIKE', 'ORDER', 'GROUP'],
        answer: 0,
        explanation: 'IN checks whether a value is in a set of values.'
      },
      {
        question: 'Can a subquery return multiple rows?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Some subqueries return multiple rows.'
      },
      {
        question: 'What is a correlated subquery?',
        options: ['A subquery that refers to the outer query', 'A query without a table', 'A deleted query', 'A database backup'],
        answer: 0,
        explanation: 'A correlated subquery references columns from the outer query.'
      }
    ],

    'Constraints': [
      {
        question: 'What is a constraint?',
        options: ['A rule applied to table data', 'A database backup', 'A query result', 'A programming language'],
        answer: 0,
        explanation: 'Constraints enforce rules on data.'
      },
      {
        question: 'Which constraint uniquely identifies a row?',
        options: ['PRIMARY KEY', 'DEFAULT', 'CHECK', 'NOT NULL'],
        answer: 0,
        explanation: 'PRIMARY KEY uniquely identifies each row.'
      },
      {
        question: 'Which constraint prevents NULL values?',
        options: ['NOT NULL', 'UNIQUE', 'DEFAULT', 'CHECK'],
        answer: 0,
        explanation: 'NOT NULL prevents a column from storing NULL.'
      },
      {
        question: 'Which constraint links tables?',
        options: ['FOREIGN KEY', 'DEFAULT', 'CHECK', 'UNIQUE'],
        answer: 0,
        explanation: 'FOREIGN KEY establishes a relationship between tables.'
      },
      {
        question: 'Which constraint requires unique values?',
        options: ['UNIQUE', 'DEFAULT', 'CHECK', 'NOT NULL'],
        answer: 0,
        explanation: 'UNIQUE prevents duplicate values in the constrained column or columns.'
      }
    ],

    'Views': [
      {
        question: 'What is a SQL view?',
        options: ['A virtual table based on a query', 'A physical computer screen', 'A database password', 'A programming loop'],
        answer: 0,
        explanation: 'A view presents query results as a virtual table.'
      },
      {
        question: 'Which command creates a view?',
        options: ['CREATE VIEW', 'MAKE VIEW', 'INSERT VIEW', 'OPEN VIEW'],
        answer: 0,
        explanation: 'CREATE VIEW defines a view.'
      },
      {
        question: 'Does a normal view store its query definition?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A normal view stores a query definition, not a separate copy of its results.'
      },
      {
        question: 'Can views simplify complex queries?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Views can hide query complexity behind a reusable name.'
      },
      {
        question: 'Which command removes a view?',
        options: ['DROP VIEW', 'DELETE VIEW ROW', 'REMOVE VIEW DATA', 'CLEAR VIEW'],
        answer: 0,
        explanation: 'DROP VIEW removes a view definition.'
      }
    ],

    'Window Functions': [
      {
        question: 'What is a window function?',
        options: ['A function that calculates across related rows', 'A function that opens windows', 'A table creation command', 'A database backup'],
        answer: 0,
        explanation: 'Window functions calculate values across a set of related rows.'
      },
      {
        question: 'Which keyword defines a window?',
        options: ['OVER', 'GROUP', 'WINDOW BY ONLY', 'PART'],
        answer: 0,
        explanation: 'OVER defines the window for a window function.'
      },
      {
        question: 'Which function assigns row numbers?',
        options: ['ROW_NUMBER()', 'COUNT_ROWS()', 'NUMBER()', 'INDEX_ROW()'],
        answer: 0,
        explanation: 'ROW_NUMBER() assigns sequential numbers within a window.'
      },
      {
        question: 'Which clause divides rows into groups for window calculations?',
        options: ['PARTITION BY', 'GROUP ONLY', 'ORDER BY ONLY', 'WHERE'],
        answer: 0,
        explanation: 'PARTITION BY divides rows into window partitions.'
      },
      {
        question: 'Do window functions normally preserve individual result rows?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Unlike GROUP BY, window functions generally retain individual rows.'
      }
    ],

    'CTEs': [
      {
        question: 'What does CTE stand for?',
        options: ['Common Table Expression', 'Central Table Engine', 'Common Text Entry', 'Column Type Expression'],
        answer: 0,
        explanation: 'CTE stands for Common Table Expression.'
      },
      {
        question: 'Which keyword defines a CTE?',
        options: ['WITH', 'CREATE', 'DEFINE', 'TEMP'],
        answer: 0,
        explanation: 'WITH defines a common table expression.'
      },
      {
        question: 'What is a CTE used for?',
        options: ['Making queries easier to read', 'Deleting databases', 'Creating passwords', 'Changing operating systems'],
        answer: 0,
        explanation: 'CTEs organize complex queries into readable named result sets.'
      },
      {
        question: 'Can a CTE be referenced in the following statement?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A CTE can be referenced by the statement immediately following its definition.'
      },
      {
        question: 'Can recursive CTEs refer to themselves?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Recursive CTEs repeatedly reference their own result.'
      }
    ],

    'Stored Procedures': [
      {
        question: 'What is a stored procedure?',
        options: ['A saved set of SQL statements', 'A database password', 'A spreadsheet', 'A programming language'],
        answer: 0,
        explanation: 'A stored procedure is a saved database routine.'
      },
      {
        question: 'Where is a stored procedure usually stored?',
        options: ['In the database', 'Only in a browser', 'In an image file', 'In a spreadsheet'],
        answer: 0,
        explanation: 'Stored procedures are defined and stored in a database.'
      },
      {
        question: 'Can a stored procedure accept parameters?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Stored procedures can accept input and sometimes output parameters.'
      },
      {
        question: 'Which statement commonly executes a stored procedure in SQL Server?',
        options: ['EXEC', 'SELECT ONLY', 'OPEN', 'READ'],
        answer: 0,
        explanation: 'EXEC executes a stored procedure in SQL Server.'
      },
      {
        question: 'Can stored procedures contain multiple SQL statements?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A stored procedure can contain multiple statements and control flow.'
      }
    ],

    'Indexes': [
      {
        question: 'What is a database index used for?',
        options: ['Improving data retrieval speed', 'Deleting all records', 'Creating passwords', 'Changing column names'],
        answer: 0,
        explanation: 'Indexes can speed up data retrieval.'
      },
      {
        question: 'Can indexes use extra storage?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Indexes require additional storage.'
      },
      {
        question: 'Can too many indexes slow down writes?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Indexes must be maintained during inserts, updates and deletes.'
      },
      {
        question: 'Which command commonly creates an index?',
        options: ['CREATE INDEX', 'MAKE INDEX', 'INSERT INDEX', 'OPEN INDEX'],
        answer: 0,
        explanation: 'CREATE INDEX defines an index.'
      },
      {
        question: 'Do indexes always improve every query?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'Indexes help some queries but can add overhead and may not be useful for every query.'
      }
    ],

    'Query Optimization': [
      {
        question: 'What is query optimization?',
        options: ['Improving query execution efficiency', 'Deleting query results', 'Changing a database password', 'Creating a website'],
        answer: 0,
        explanation: 'Query optimization aims to improve query performance.'
      },
      {
        question: 'Which command can show a query execution plan?',
        options: ['EXPLAIN', 'PRINT', 'DISPLAY', 'OPEN'],
        answer: 0,
        explanation: 'EXPLAIN can show how a database plans to execute a query.'
      },
      {
        question: 'Why should unnecessary columns be avoided?',
        options: ['To reduce unnecessary data retrieval', 'To delete tables', 'To stop indexes', 'To change SQL syntax'],
        answer: 0,
        explanation: 'Selecting only needed columns can reduce work and data transfer.'
      },
      {
        question: 'Can indexes help optimize some queries?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Suitable indexes can make searches and joins faster.'
      },
      {
        question: 'Should query performance be measured?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Measurement helps confirm whether an optimization actually improves performance.'
      }
    ],

    'Database Design': [
      {
        question: 'What is database design?',
        options: ['Planning how data is structured and related', 'Changing a computer screen', 'Writing CSS only', 'Creating passwords'],
        answer: 0,
        explanation: 'Database design plans tables, columns, keys and relationships.'
      },
      {
        question: 'What is normalization?',
        options: ['Organizing data to reduce redundancy', 'Deleting all tables', 'Encrypting every column', 'Sorting alphabetically'],
        answer: 0,
        explanation: 'Normalization helps reduce unnecessary duplication and update anomalies.'
      },
      {
        question: 'What is a primary key?',
        options: ['A unique row identifier', 'A password', 'A table name', 'A query result'],
        answer: 0,
        explanation: 'A primary key uniquely identifies a record.'
      },
      {
        question: 'What does an ER diagram represent?',
        options: ['Entities and their relationships', 'Only programming loops', 'A website layout', 'A file system'],
        answer: 0,
        explanation: 'An entity-relationship diagram models entities and their relationships.'
      },
      {
        question: 'What is a foreign key?',
        options: ['A column referencing a key in another or the same table', 'A database password', 'A duplicate table', 'A query command'],
        answer: 0,
        explanation: 'A foreign key establishes referential relationships.'
      }
    ]
  },
    Java: {
    'Introduction to Java': [
      {
        question: 'What type of language is Java?',
        options: ['Programming language', 'Database', 'Operating system', 'Web browser'],
        answer: 0,
        explanation: 'Java is a high-level, class-based programming language.'
      },
      {
        question: 'Who originally developed Java?',
        options: ['James Gosling', 'Guido van Rossum', 'Dennis Ritchie', 'Bjarne Stroustrup'],
        answer: 0,
        explanation: 'James Gosling led the team that developed Java.'
      },
      {
        question: 'Which extension is used for Java source files?',
        options: ['.py', '.java', '.js', '.sql'],
        answer: 1,
        explanation: 'Java source files use the .java extension.'
      },
      {
        question: 'What does JVM stand for?',
        options: ['Java Virtual Machine', 'Java Variable Method', 'Joint Virtual Memory', 'Java Visual Model'],
        answer: 0,
        explanation: 'JVM stands for Java Virtual Machine.'
      },
      {
        question: 'Which method is the common Java program entry point?',
        options: ['start()', 'main()', 'run()', 'execute()'],
        answer: 1,
        explanation: 'The main method is the conventional entry point for a Java application.'
      }
    ],

    'Variables and Data Types': [
      {
        question: 'Which type stores whole numbers in Java?',
        options: ['int', 'String', 'boolean', 'double'],
        answer: 0,
        explanation: 'int stores integer values.'
      },
      {
        question: 'Which type stores decimal numbers with double precision?',
        options: ['int', 'double', 'char', 'boolean'],
        answer: 1,
        explanation: 'double stores double-precision floating-point values.'
      },
      {
        question: 'Which type stores a single character?',
        options: ['String', 'char', 'int', 'boolean'],
        answer: 1,
        explanation: 'char stores a single UTF-16 code unit.'
      },
      {
        question: 'Which type represents true or false?',
        options: ['int', 'boolean', 'char', 'float'],
        answer: 1,
        explanation: 'boolean represents true or false.'
      },
      {
        question: 'Is String a primitive Java type?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'String is a class, not a primitive type.'
      }
    ],

    'Operators': [
      {
        question: 'Which operator performs addition?',
        options: ['+', '-', '*', '/'],
        answer: 0,
        explanation: '+ performs addition.'
      },
      {
        question: 'Which operator checks equality of primitive values?',
        options: ['=', '==', '!=', '>='],
        answer: 1,
        explanation: '== compares primitive values for equality.'
      },
      {
        question: 'What is 10 % 3?',
        options: ['3', '1', '0', '10'],
        answer: 1,
        explanation: '% returns the remainder.'
      },
      {
        question: 'Which operator means logical AND?',
        options: ['||', '&&', '!', '&='],
        answer: 1,
        explanation: '&& is the short-circuit logical AND operator.'
      },
      {
        question: 'Which operator increments a variable by one?',
        options: ['++', '--', '**', '//'],
        answer: 0,
        explanation: '++ increments a variable by one.'
      }
    ],

    'Conditional Statements': [
      {
        question: 'Which keyword starts a conditional statement?',
        options: ['if', 'for', 'class', 'void'],
        answer: 0,
        explanation: 'if starts a conditional statement.'
      },
      {
        question: 'Which keyword handles the alternative branch?',
        options: ['else', 'then', 'otherwise', 'elif'],
        answer: 0,
        explanation: 'else runs when the if condition is false.'
      },
      {
        question: 'Which statement selects between multiple cases?',
        options: ['switch', 'while', 'break', 'import'],
        answer: 0,
        explanation: 'switch selects a matching case.'
      },
      {
        question: 'What type must an if condition evaluate to in Java?',
        options: ['boolean', 'int', 'String', 'double'],
        answer: 0,
        explanation: 'Java if conditions must be boolean expressions.'
      },
      {
        question: 'Can if statements be nested?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'An if statement can appear inside another if statement.'
      }
    ],

    'Loops': [
      {
        question: 'Which loop is commonly used when the iteration count is known?',
        options: ['for', 'if', 'switch', 'try'],
        answer: 0,
        explanation: 'A for loop is commonly used when the iteration count is known.'
      },
      {
        question: 'Which loop checks its condition before each iteration?',
        options: ['while', 'do-while', 'Both', 'Neither'],
        answer: 0,
        explanation: 'while checks its condition before running the loop body.'
      },
      {
        question: 'Which loop executes its body at least once?',
        options: ['for', 'while', 'do-while', 'None'],
        answer: 2,
        explanation: 'do-while checks the condition after executing the body.'
      },
      {
        question: 'What does break do?',
        options: ['Exits the loop', 'Skips one iteration', 'Restarts the loop', 'Creates a loop'],
        answer: 0,
        explanation: 'break exits the nearest enclosing loop.'
      },
      {
        question: 'What does continue do?',
        options: ['Skips to the next iteration', 'Ends the program', 'Exits every loop', 'Creates a variable'],
        answer: 0,
        explanation: 'continue skips the remainder of the current iteration.'
      }
    ],

    'Arrays': [
      {
        question: 'What is an array?',
        options: ['A collection of elements', 'A database', 'A method only', 'A package'],
        answer: 0,
        explanation: 'An array stores multiple elements of the same declared type.'
      },
      {
        question: 'What is the first index of a Java array?',
        options: ['0', '1', '-1', '2'],
        answer: 0,
        explanation: 'Java arrays use zero-based indexing.'
      },
      {
        question: 'Which property gives the length of an array?',
        options: ['length', 'size()', 'count()', 'capacity()'],
        answer: 0,
        explanation: 'The length field gives the number of array elements.'
      },
      {
        question: 'Can a Java array change its length after creation?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'An array has a fixed length after it is created.'
      },
      {
        question: 'Which declaration creates an integer array?',
        options: ['int[] numbers;', 'array numbers;', 'numbers int[];', 'Integer numbers();'],
        answer: 0,
        explanation: 'int[] declares a reference to an integer array.'
      }
    ],

    'Strings': [
      {
        question: 'Which class represents strings in Java?',
        options: ['String', 'Text', 'charArray', 'Words'],
        answer: 0,
        explanation: 'Java uses the String class to represent text.'
      },
      {
        question: 'Are Java String objects immutable?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A String object cannot be changed after creation.'
      },
      {
        question: 'Which method returns string length?',
        options: ['length()', 'size()', 'count()', 'capacity()'],
        answer: 0,
        explanation: 'length() returns the number of characters in a String.'
      },
      {
        question: 'Which method compares String contents?',
        options: ['equals()', '== only', 'compareAddress()', 'same()'],
        answer: 0,
        explanation: 'equals() compares String contents.'
      },
      {
        question: 'Which class is useful for mutable strings?',
        options: ['StringBuilder', 'Integer', 'Scanner', 'System'],
        answer: 0,
        explanation: 'StringBuilder allows strings to be modified efficiently.'
      }
    ],

    'Methods': [
      {
        question: 'What is a method?',
        options: ['A block of code that performs a task', 'A database', 'A package only', 'An operating system'],
        answer: 0,
        explanation: 'A method groups code that performs a particular task.'
      },
      {
        question: 'Which keyword returns no value from a method?',
        options: ['void', 'null', 'empty', 'none'],
        answer: 0,
        explanation: 'void indicates that a method does not return a value.'
      },
      {
        question: 'What is a method parameter?',
        options: ['An input variable in a method declaration', 'A database row', 'A class name', 'A loop'],
        answer: 0,
        explanation: 'Parameters receive values passed to a method.'
      },
      {
        question: 'Can Java methods be overloaded?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Methods can share a name when their parameter lists differ.'
      },
      {
        question: 'Which keyword sends a result back?',
        options: ['return', 'break', 'continue', 'new'],
        answer: 0,
        explanation: 'return sends a value back from a method.'
      }
    ],

    'Classes and Objects': [
      {
        question: 'What is a class?',
        options: ['A blueprint for objects', 'A loop', 'A package installer', 'A database'],
        answer: 0,
        explanation: 'A class defines the structure and behaviour of objects.'
      },
      {
        question: 'What is an object?',
        options: ['An instance of a class', 'A method name', 'A keyword', 'A data type only'],
        answer: 0,
        explanation: 'An object is an instance of a class.'
      },
      {
        question: 'Which keyword creates an object?',
        options: ['new', 'class', 'this', 'static'],
        answer: 0,
        explanation: 'new creates an object.'
      },
      {
        question: 'Where are instance variables declared?',
        options: ['Inside a class, outside methods or constructors', 'Only inside main', 'Only inside loops', 'Outside all classes'],
        answer: 0,
        explanation: 'Instance fields belong to objects and are declared in a class.'
      },
      {
        question: 'Can a class have multiple objects?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A class can be used to create many objects.'
      }
    ],

    'Constructors': [
      {
        question: 'What is a constructor?',
        options: ['A special member used to initialize objects', 'A loop', 'A database', 'An interface'],
        answer: 0,
        explanation: 'A constructor initializes a new object.'
      },
      {
        question: 'Does a constructor have the same name as its class?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A Java constructor has the same name as its class.'
      },
      {
        question: 'Does a constructor declare a return type?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'Constructors do not declare a return type.'
      },
      {
        question: 'Can a class have multiple constructors?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Constructor overloading allows multiple constructors.'
      },
      {
        question: 'Which keyword calls another constructor in the same class?',
        options: ['this()', 'superclass()', 'new()', 'self()'],
        answer: 0,
        explanation: 'this() invokes another constructor in the same class.'
      }
    ],

    'Inheritance': [
      {
        question: 'What is inheritance?',
        options: ['A class acquiring features from another class', 'Deleting objects', 'Creating a database', 'Running a loop'],
        answer: 0,
        explanation: 'Inheritance allows a subclass to reuse superclass members.'
      },
      {
        question: 'Which keyword declares class inheritance?',
        options: ['extends', 'implements', 'inherits', 'super'],
        answer: 0,
        explanation: 'extends declares a subclass.'
      },
      {
        question: 'Which keyword refers to the superclass?',
        options: ['super', 'this', 'parent', 'baseclass'],
        answer: 0,
        explanation: 'super refers to the immediate superclass.'
      },
      {
        question: 'Can Java classes extend multiple classes?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'Java classes have single class inheritance.'
      },
      {
        question: 'What is a subclass?',
        options: ['A class that extends another class', 'A database table', 'A method', 'A package'],
        answer: 0,
        explanation: 'A subclass inherits from a superclass.'
      }
    ],

    'Polymorphism': [
      {
        question: 'What does polymorphism mean?',
        options: ['Many forms', 'One variable', 'Data deletion', 'File storage'],
        answer: 0,
        explanation: 'Polymorphism allows one interface or reference to represent different forms.'
      },
      {
        question: 'Which is an example of runtime polymorphism?',
        options: ['Method overriding', 'Variable declaration', 'Importing a package', 'Creating an array'],
        answer: 0,
        explanation: 'Overridden methods can be selected at runtime.'
      },
      {
        question: 'Which is an example of compile-time polymorphism?',
        options: ['Method overloading', 'Method overriding only', 'Inheritance only', 'Object creation'],
        answer: 0,
        explanation: 'Method overloading is resolved at compile time.'
      },
      {
        question: 'Can a superclass reference refer to a subclass object?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A superclass reference can hold a subclass object.'
      },
      {
        question: 'Which annotation is commonly used when overriding a method?',
        options: ['@Override', '@Overload', '@Static', '@Method'],
        answer: 0,
        explanation: '@Override marks an overriding method.'
      }
    ],

    'Abstraction': [
      {
        question: 'What is abstraction?',
        options: ['Hiding implementation details and exposing essential behaviour', 'Deleting a class', 'Creating a loop', 'Storing files'],
        answer: 0,
        explanation: 'Abstraction focuses on essential behaviour while hiding implementation details.'
      },
      {
        question: 'Which keyword declares an abstract class?',
        options: ['abstract', 'interface', 'private', 'hidden'],
        answer: 0,
        explanation: 'abstract declares an abstract class or method.'
      },
      {
        question: 'Can an abstract class be instantiated directly?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation: 'An abstract class cannot be instantiated directly.'
      },
      {
        question: 'Can an abstract class contain concrete methods?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Abstract classes can contain both abstract and concrete methods.'
      },
      {
        question: 'Which feature supports abstraction?',
        options: ['Abstract classes and interfaces', 'Loops only', 'Arrays only', 'Comments only'],
        answer: 0,
        explanation: 'Abstract classes and interfaces are common abstraction mechanisms.'
      }
    ],

    'Interfaces': [
      {
        question: 'What is an interface?',
        options: ['A contract defining behaviour', 'A database', 'A loop', 'A constructor'],
        answer: 0,
        explanation: 'An interface defines a contract that implementing classes follow.'
      },
      {
        question: 'Which keyword declares an interface?',
        options: ['interface', 'class', 'implements', 'extends'],
        answer: 0,
        explanation: 'interface declares an interface.'
      },
      {
        question: 'Which keyword is used by a class to use an interface?',
        options: ['implements', 'extends', 'inherits', 'uses'],
        answer: 0,
        explanation: 'implements declares that a class implements an interface.'
      },
      {
        question: 'Can a class implement multiple interfaces?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'A Java class can implement multiple interfaces.'
      },
      {
        question: 'Can interfaces contain default methods?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Java interfaces can define default methods.'
      }
    ],

    'Exception Handling': [
      {
        question: 'Which block contains code that may cause an exception?',
        options: ['try', 'catch', 'finally', 'throw'],
        answer: 0,
        explanation: 'try contains code that may throw an exception.'
      },
      {
        question: 'Which block handles an exception?',
        options: ['catch', 'try', 'class', 'main'],
        answer: 0,
        explanation: 'catch handles matching exceptions.'
      },
      {
        question: 'Which block normally runs after try/catch?',
        options: ['finally', 'else', 'repeat', 'default'],
        answer: 0,
        explanation: 'finally runs after try/catch completion, subject to process termination.'
      },
      {
        question: 'Which keyword explicitly throws an exception?',
        options: ['throw', 'throws', 'catch', 'error'],
        answer: 0,
        explanation: 'throw explicitly throws an exception object.'
      },
      {
        question: 'Which exception is thrown when dividing an integer by zero?',
        options: ['ArithmeticException', 'IOException', 'NullPointerException', 'ClassNotFoundException'],
        answer: 0,
        explanation: 'Integer division by zero throws ArithmeticException.'
      }
    ],

    'Collections Framework': [
      {
        question: 'What is the Java Collections Framework?',
        options: ['A set of interfaces and classes for working with groups of objects', 'A database server', 'A programming language', 'An operating system'],
        answer: 0,
        explanation: 'The framework provides reusable data structures and algorithms.'
      },
      {
        question: 'Which collection does not allow duplicate elements?',
        options: ['Set', 'List', 'ArrayList', 'LinkedList'],
        answer: 0,
        explanation: 'Set represents a collection of unique elements.'
      },
      {
        question: 'Which collection maintains insertion order and allows duplicates?',
        options: ['List', 'Set', 'Map', 'TreeSet'],
        answer: 0,
        explanation: 'List maintains positional order and allows duplicates.'
      },
      {
        question: 'Which class implements a resizable array?',
        options: ['ArrayList', 'HashSet', 'TreeMap', 'Scanner'],
        answer: 0,
        explanation: 'ArrayList is a resizable-array implementation of List.'
      },
      {
        question: 'Which interface stores key-value mappings?',
        options: ['Map', 'List', 'Set', 'Queue'],
        answer: 0,
        explanation: 'Map stores key-value pairs.'
      }
    ],

    'Generics': [
      {
        question: 'What are Java generics used for?',
        options: ['Writing reusable type-safe code', 'Creating databases', 'Managing operating systems', 'Drawing graphics only'],
        answer: 0,
        explanation: 'Generics enable reusable code with compile-time type checking.'
      },
      {
        question: 'Which brackets are used for generic type parameters?',
        options: ['<>', '[]', '{}', '()'],
        answer: 0,
        explanation: 'Java generics use angle brackets.'
      },
      {
        question: 'Which is a valid generic declaration?',
        options: ['List<String>', 'List(String)', 'List{String}', 'List[String]'],
        answer: 0,
        explanation: 'List<String> specifies String as the element type.'
      },
      {
        question: 'What does T commonly represent in generic code?',
        options: ['A type parameter', 'A table', 'A thread', 'A text file'],
        answer: 0,
        explanation: 'T is a common name for a generic type parameter.'
      },
      {
        question: 'Do generics help catch type errors at compile time?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Generics provide stronger compile-time type checking.'
      }
    ],

    'Multithreading': [
      {
        question: 'What is a thread?',
        options: ['A path of execution', 'A database', 'A variable type', 'A file extension'],
        answer: 0,
        explanation: 'A thread is an independent path of execution.'
      },
      {
        question: 'Which method starts a new Thread?',
        options: ['start()', 'run() directly', 'execute()', 'begin()'],
        answer: 0,
        explanation: 'start() schedules a new thread to execute.'
      },
      {
        question: 'Which method contains the task performed by a thread?',
        options: ['run()', 'main()', 'stop()', 'close()'],
        answer: 0,
        explanation: 'The run() method contains the thread task.'
      },
      {
        question: 'What is synchronization used for?',
        options: ['Coordinating access to shared resources', 'Deleting threads', 'Creating databases', 'Sorting arrays'],
        answer: 0,
        explanation: 'Synchronization controls concurrent access to shared data.'
      },
      {
        question: 'Can multiple threads run concurrently?',
        options: ['Yes', 'No'],
        answer: 0,
        explanation: 'Multiple threads can make progress concurrently.'
      }
    ],

    'File Handling': [
      {
        question: 'Which package contains many Java I/O classes?',
        options: ['java.io', 'java.math', 'java.net only', 'java.sql only'],
        answer: 0,
        explanation: 'java.io contains many input and output classes.'
      },
      {
        question: 'Which class can read text from a file?',
        options: ['BufferedReader', 'ArrayList', 'HashMap', 'Thread'],
        answer: 0,
        explanation: 'BufferedReader reads text efficiently.'
      },
      {
        question: 'Which class represents a file path in modern Java?',
        options: ['Path', 'Scanner', 'StringBuilder', 'Thread'],
        answer: 0,
        explanation: 'Path represents a filesystem path.'
      },
      {
        question: 'Which class provides file operations?',
        options: ['Files', 'Math', 'System', 'Object'],
        answer: 0,
        explanation: 'Files provides static methods for file operations.'
      },
      {
        question: 'Why should file resources be closed?',
        options: ['To release resources', 'To increase memory usage', 'To delete the program', 'To change file names'],
        answer: 0,
        explanation: 'Closing resources releases system resources.'
      }
    ],

    'JDBC': [
      {
        question: 'What does JDBC stand for?',
        options: ['Java Database Connectivity', 'Java Data Backup Code', 'Joint Database Control', 'Java Design Base Class'],
        answer: 0,
        explanation: 'JDBC stands for Java Database Connectivity.'
      },
      {
        question: 'What is JDBC used for?',
        options: ['Connecting Java applications to databases', 'Designing images', 'Creating operating systems', 'Editing videos'],
        answer: 0,
        explanation: 'JDBC allows Java applications to interact with databases.'
      },
      {
        question: 'Which interface represents a database connection?',
        options: ['Connection', 'Statement', 'ResultSet', 'Driver'],
        answer: 0,
        explanation: 'Connection represents a database connection.'
      },
      {
        question: 'Which interface executes parameterized SQL statements?',
        options: ['PreparedStatement', 'ResultSet', 'Connection', 'Scanner'],
        answer: 0,
        explanation: 'PreparedStatement executes parameterized SQL statements.'
      },
            {
        question: 'Which object contains rows returned by a query?',
        options: ['ResultSet', 'Connection', 'DriverManager', 'File'],
        answer: 0,
        explanation: 'ResultSet represents the results of a database query.'
      }
    ]
  }
};

// DEFAULT QUESTIONS

export const defaultQuestions = [
  {
    question: 'What is the main purpose of learning this topic?',
    options: ['Understand and apply concepts', 'Avoid practice', 'Skip fundamentals', 'Memorize without understanding'],
    answer: 0,
    explanation: 'Understanding concepts helps you apply them in real situations.'
  },
  {
    question: 'Why is practical experience important?',
    options: ['It wastes time', 'It strengthens understanding', 'It replaces all theory', 'It prevents learning'],
    answer: 1,
    explanation: 'Practice helps strengthen your understanding.'
  },
  {
    question: 'What should you do when you make a mistake?',
    options: ['Give up', 'Ignore it', 'Understand and correct it', 'Stop learning'],
    answer: 2,
    explanation: 'Mistakes help you identify gaps and improve.'
  },
  {
    question: 'Which is a good learning habit?',
    options: ['Regular practice', 'Never revising', 'Skipping examples', 'Avoiding questions'],
    answer: 0,
    explanation: 'Regular practice and revision improve learning.'
  },
  {
    question: 'Why should you revise completed topics?',
    options: ['To strengthen memory', 'To forget concepts', 'To avoid learning', 'To waste time'],
    answer: 0,
    explanation: 'Revision helps retain and recall what you have learned.'
  }
];