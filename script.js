const I=(n,c='')=>`<svg class="i ${c}"><use href="#${n}"/></svg>`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hl(c){return esc(c).replace(/(\/\/.*$)|("[^"]*")|\b(let|const|var|typeof|function|return|if|else|true|false|for|while|break|continue|of)\b|\b(\d+)\b/gm,(m,cm,st,kw)=>cm?`<i class="c">${m}</i>`:st?`<i class="s">${m}</i>`:kw?`<b class="k">${m}</b>`:`<i class="n">${m}</i>`)}
const pre=c=>`<pre>${hl(c)}</pre>`;
const L1={title:'Variables & Data Types',tg:'Coins: 10',
cards:[
{h:'A variable is a labelled box',p:'A variable gives a value a name, so you can use it again later. console.log( ) prints a value to the Output box.',c:'let score = 10;\nconsole.log(score); // 10',t:'Read it as: put 10 in a box called score, then print it.',pr:{q:'What is printed?',a:'10'},after:{t:'What a variable is',b:['A variable is a named box that holds a value.','let makes the box and puts a value inside it.','console.log( ) shows a value in the Output box.'],n:'Now try it: make a box called age and print it in your head.'}},
{h:'let is for values that change',p:'Use let when a value will change, like lives in a game. You can give a let variable a new value later.',c:'let lives = 3;\nlives = 2;\nconsole.log(lives); // 2',t:'Read it as: lives starts at 3, then becomes 2.',pr:{q:'What is printed?',a:'2'}},
{h:'const is for values that stay fixed',p:'Use const when a value must never change, like a player name. Changing a const value throws a TypeError: the program stops with an error that means the value cannot be used that way.',c:'const name = "Ada";\nname = "Eve"; // TypeError',t:'Read it as: a const box is locked. Start with const unless you know the value will change.',pr:{q:'Does the second line run without an error?',a:'No. It throws a TypeError.'}},
{h:'var is the older keyword',p:'A keyword is a word JavaScript reserves for its own job, like let, const or var. var also makes a variable. It is the older keyword, so new code uses let or const instead.',c:'var city = "Paris";\nconsole.log(city); // Paris',t:'Read it as: var works much like let here. You will mostly see it in older code.',pr:{q:'What is printed?',a:'Paris'},after:{t:'let, const and var',b:['let: the value can change later.','const: the value stays fixed. Changing it is a TypeError.','var: an older keyword. Prefer let or const.'],n:'Now try it: ask "will this change?" before you pick a keyword.'}},
{h:'Numbers and strings',p:'A number is for maths, and a string is text inside quotes. They look alike but behave differently.',c:'let age = 12;\nconsole.log(age + 1); // 13\nconsole.log("5" + 1); // 51',t:'Read it as: "5" is text, so plus joins the pieces instead of adding.',pr:{q:'What does the last line print?',a:'51'}},
{h:'Booleans are true or false',p:'A boolean holds only true or false. It is the answer to a yes or no question.',c:'let done = false;\nlet ready = true;\nconsole.log(ready); // true',t:'Read it as: done is a yes-or-no switch that is currently off.',pr:{q:'What is printed?',a:'true'},after:{t:'Data types',b:['Numbers do maths.','Strings are text inside quotes, so "5" + 1 gives 51.','Booleans hold only true or false.'],n:'Now try it: predict what 10 + 2 prints before you run anything.'}},
{h:'undefined means no value yet',p:'To declare a variable means to create it with let, const or var. A variable you declare but never give a value is undefined. JavaScript sets it to undefined for you.',c:'let x;\nconsole.log(x); // undefined',t:'Read it as: the box exists, but nothing is inside yet.',pr:{q:'What is printed?',a:'undefined'}},
{h:'null means empty on purpose',p:'null means you chose to leave the box empty. You set null yourself, JavaScript does not set it for you.',c:'let y = null;\nconsole.log(y); // null',t:'Read it as: undefined means nobody set it. null means you set it to empty.',pr:{q:'What is printed?',a:'null'}},
{h:'typeof tells you the type',p:'The typeof keyword reports what kind of value you hold. It always gives its answer as text.',c:'console.log(typeof 42);\nconsole.log(typeof "hi"); // "string"',t:'Read it as: ask typeof what kind of value this is, and it replies in words.',pr:{q:'What does the first line print?',a:'"number"'},after:{t:'undefined, null and typeof',b:['undefined: declared, no value yet.','null: you set the box to empty on purpose.','typeof: shows the kind of value, as text.'],n:'Now try it: guess the type of "42" before you check it with typeof.'}},
{h:'Names are case sensitive',p:'userName and username are two different boxes. Write names in camelCase: a small first word, then a capital for each new word.',c:'let userName = "Ada";\nconsole.log(userName); // Ada',t:'Read it as: the capital N matters, so type the name exactly the same way each time.',pr:{q:'What is printed?',a:'Ada'}},
{h:'A missing name is a ReferenceError',p:'If you read a name that was never created, JavaScript stops with a ReferenceError. It means the name cannot be found. A SyntaxError is different: it means the code is written wrongly, such as a missing bracket.',c:'console.log(username);\n// ReferenceError',t:'Read it as: that box was never made. Check the spelling against the box you created.',pr:{q:'Does this line run without an error?',a:'No. The name was never created.'},after:{t:'Names and errors',b:['Names are case sensitive.','Use camelCase, like userName, not user_name.','A ReferenceError means the name does not exist.'],n:'Now try it: spot the typo in: let scroe = 5; console.log(score);'}}],
start:'let coins = 5;\ncoins = coins + 2;\nconsole.log("Coins:", coins);\nconsole.log(typeof coins);',
ex:{Starter:null,ReferenceError:'console.log(score);',TypeError:'const user = null;\nconsole.log(user.name);',Constant:'const name = "Ada";\nname = "Eve";',SyntaxError:'let 2cool = 1;'},
qs:[
{q:'Which line makes a variable that can change later?',o:['let lives = 3;','const lives = 3;','lives === 3;','"lives" = 3;'],a:0,h:'Look for the keyword that allows a later change. const locks the value.',w:'Only a let variable can be given a new value later. === only compares two values, and does not create a variable.'},
{q:'What does this print?',c:'console.log(typeof "42");',o:['number','string','boolean','undefined'],a:1,h:'Check the quotes first. What kind of value do quotes make?',w:'Quotes make it a string, even when it holds digits.'},
{q:'What does this print?',c:'let x;\nconsole.log(x);',o:['null','0','undefined','ReferenceError'],a:2,h:'The variable exists but was never given a value. Which word means that?',w:'A declared variable with no value is undefined.'},
{q:'Which error appears when you read a name that was never declared?',o:['SyntaxError','ReferenceError','RangeError','TypeError'],a:1,h:'The name is missing from the program. Which error means a name cannot be found?',w:'JavaScript says the name is not defined and throws a ReferenceError.'}],
rc:[{q:'Which word means a value must never change?',o:['let','const','var','null'],a:1,h:'Think about the keyword that locks a box.',w:'const locks the value, so changing it gives a TypeError.'},{q:'What does typeof "hi" give back?',o:['hi','string','number','boolean'],a:1,h:'typeof answers with the name of the type, not the value.',w:'typeof gives the type name string, without the quotes.'},{q:'What is the value of a declared variable that was never given a value?',o:['null','undefined','0','""'],a:1,h:'It is the word JavaScript gives a box with nothing inside yet.',w:'A declared variable with no value is undefined.'}]};

const L2={title:'Functions',tg:'Sum: 10',
cards:[
{h:'A function is a reusable recipe',p:'A function is a named set of steps you can run whenever you need them. Write the steps once, then call the name, which means run it, as often as you like.',c:'function sayHi() {\n  console.log("Hi there!");\n}\nsayHi();\nsayHi();',t:'One definition, two calls: the same steps run twice.',pr:{q:'How many lines print?',a:'2, both "Hi there!"'}},
{h:'Create it, then call it',p:'The keyword function creates a named set of steps, and the curly braces hold those steps. Nothing inside runs until you call the function with parentheses.',c:'function greet() {\n  console.log("Hello!");\n}\n// Nothing has printed yet\ngreet(); // Hello!',t:'Parentheses after the name mean run it now. Without them, you only point at it.',pr:{q:'If the last line were greet; with no parentheses, what prints?',a:'Nothing. The name is pointed at, not run.'},after:{t:'Creating and calling',b:['function creates a named set of steps, and the curly braces hold them.','Steps run only when you call the name with parentheses.','One definition can be called as many times as you like.'],n:'Now try it: write a function called wave that prints "Bye", then call it once.'}},
{h:'Parameters take inputs',p:'A parameter is a placeholder name written inside the parentheses. The value you pass in when you call is an argument, and it fills the parameter.',c:'function greet(name) {\n  console.log("Hello, " + name);\n}\ngreet("Ada"); // Hello, Ada\ngreet("Eve"); // Hello, Eve',t:'Change the input, not the steps. One function now works for any name.',pr:{q:'What does greet("Sam") print?',a:'Hello, Sam'}},
{h:'Return sends a value back',p:'return hands a result back to the code that called the function, which is known as the caller. Any line after return inside that function is skipped.',c:'function double(n) {\n  return n * 2;\n}\nlet result = double(5);\nconsole.log(result); // 10',t:'Think of return as the answer slip the function gives back.',pr:{q:'What does double(5) give back?',a:'10'},after:{t:'Inputs and results',b:['A parameter is filled by the argument you pass in.','return sends a value back to the caller, the code that called the function.','Lines after return inside the function are skipped.'],n:'Now try it: change double so it returns n + n, then predict double(7).'}},
{h:'Scope: where a variable lives',p:'A variable made inside a function exists only inside its curly braces. That area is called its scope, and code outside it cannot see the variable.',c:'function makeTotal() {\n  let total = 99;\n  return total;\n}\nconsole.log(makeTotal()); // 99',t:'Inside the braces the box exists. Outside, JavaScript has never heard of it.',pr:{q:'If you wrote console.log(total) outside, what happens?',a:'A ReferenceError, because total exists only inside makeTotal.'}},
{h:'Arrow functions: a shorter form',p:'An arrow function uses => in place of the word function. It works the same way, and for a one-line job the value after => is sent back for you, so no return is needed.',c:'const square = (n) => n * n;\nconsole.log(square(4)); // 16',t:'Read => as becomes: n becomes n times n.',pr:{q:'What does square(4) print?',a:'16'},after:{t:'Scope and arrow functions',b:['A variable made inside braces stays inside them.','Code outside a function gets a ReferenceError for its variables.','=> is a shorter way to write a small function.'],n:'Now try it: write an arrow function triple that multiplies by 3, then print triple(5).'}}],
start:'function add(a, b) {\n  return a + b;\n}\nconsole.log("Sum:", add(2, 3));',
ex:{Starter:null,ReferenceError:'function hide() {\n  let secret = 7;\n}\nconsole.log(secret);',TypeError:'let total = 5;\ntotal();',SyntaxError:'function add(a, b {\n  return a + b;\n}'},
qs:[
{q:'What does this print?',c:'function five() {\n  return 5;\n}\nconsole.log(five());',o:['five','5','undefined','ReferenceError'],a:1,h:'Look at what return hands back to the caller.',w:'return sends 5 back, so console.log prints 5.'},
{q:'Which line calls the function instead of only naming it?',o:['function greet() {}','greet;','greet();','let greet = 1;'],a:2,h:'A call needs something after the name. Which symbols make a call?',w:'Parentheses after the name run the function.'},
{q:'Why does this line fail?',c:'function box() {\n  let gift = "toy";\n}\nconsole.log(gift);',o:['gift was made inside box, so it is not visible here','let is not allowed inside a function','console.log cannot print a string','gift must be a number'],a:0,h:'Where was gift created? Look at the braces around it.',w:'A variable made inside a function stays inside it, so outside code gets a ReferenceError.'},
{q:'What happens when this code runs?',c:'const city = "Paris";\ncity = "Rome";',o:['Prints Rome','Throws a TypeError','Throws a ReferenceError','Does nothing'],a:1,h:'Which keyword makes a value fixed?',w:'const cannot be given a new value, so the second line throws a TypeError. This question reviews Lesson 1.'}],
rc:[{q:'What does return do?',o:['Prints a value','Sends a value back to the caller','Creates a variable','Stops the program'],a:1,h:'Think of the answer slip the function gives back.',w:'return hands a result back to the code that called the function.'},{q:'Which form makes a function call?',o:['greet','function greet','greet()','let greet'],a:2,h:'A call needs parentheses after the name.',w:'Parentheses after the name run the function.'}]};

const L3={title:'Conditionals',tg:'Cool day',
cards:[
{h:'if runs code only when a test is true',p:'An if statement checks a condition (a test that is true or false) inside its parentheses. When the condition is true, the code inside the curly braces runs. When it is false, that code is skipped.',c:'let age = 12;\nif (age >= 12) {\n  console.log("Teen or older");\n}',t:'Read the parentheses as a question. The curly braces are the answer that runs on yes.',pr:{q:'If age were 10, would "Teen or older" print?',a:'No. The test is false, so the code inside the braces is skipped.'}},
{h:'else and else if give more paths',p:'else runs when the if test is false, so exactly one set of braces runs. else if adds another test, and the tests are checked from the top down.',c:'let score = 72;\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 70) {\n  console.log("B");\n} else {\n  console.log("C");\n}',t:'The first true test wins. Every test after it is skipped.',pr:{q:'What does this print for score 72?',a:'B'},after:{t:'if, else and else if',b:['if runs the code in its braces only when the test is true.','else runs when the if test is false.','else if adds a test, and the first true test wins.'],n:'Now try it: change score to 95 and predict the output before you run it.'}},
{h:'Comparisons ask a question',p:'Comparisons give back true or false. === checks equal value and type, !== checks not equal, and > and < check greater or less.',c:'console.log(5 === 5); // true\nconsole.log("5" === 5); // false\nconsole.log(3 !== 4); // true\nconsole.log(7 > 2); // true',t:'Use === by default. "5" is text, so it is not equal to the number 5.',pr:{q:'What does 5 === "5" give?',a:'false. One is a number and one is text.'}},
{h:'Some values count as false',p:'An if turns any value into true or false. Values such as 0, empty text, null and undefined count as false, and most others count as true.',c:'let name = "";\nif (name) {\n  console.log("Hello");\n} else {\n  console.log("Name is empty");\n}',t:'Empty text counts as false, so the test fails without any comparison.',pr:{q:'If name were "Sam" instead, what prints?',a:'Hello'},after:{t:'Comparing and testing',b:['=== checks value and type, so "5" and 5 differ.','0, empty text, null and undefined count as false.','Use === by default.'],n:'Now try it: predict what 0 does inside if (0) before you run it.'}},
{h:'&& and || combine tests',p:'&& means both sides must be true. || means at least one side must be true.',c:'let age = 16;\nlet hasTicket = true;\nif (age >= 18 || hasTicket) {\n  console.log("Enter");\n}',t:'Read && as both must pass, and || as one is enough.',pr:{q:'Does "Enter" print when age is 16 and hasTicket is true?',a:'Yes. || needs only one side to be true.'}},
{h:'The ternary is a one-line if',p:'The ternary asks a test, then gives one value if it is true and another if it is false. It uses ? before the first value and : before the second.',c:'let age = 20;\nlet label = age >= 18 ? "adult" : "minor";\nconsole.log(label); // adult',t:'Read it as: is this true? then this, otherwise that.',pr:{q:'What does label hold when age is 20?',a:'adult'},after:{t:'Logic and the ternary',b:['&& needs both sides true.','|| needs at least one side true.','The ternary is a one-line if with a value for each result.'],n:'Now try it: write a ternary that gives "pass" when score is at least 50, else "retry".'}}],
start:'let temperature = 25;\nif (temperature > 20) {\n  console.log("Warm day");\n} else {\n  console.log("Cool day");\n}',
ex:{Starter:null,ReferenceError:'let age = 12;\nif (age > 10) {\n  let message = "Big";\n}\nconsole.log(message);',TypeError:'let user = null;\nif (user.name === "Ada") {\n  console.log("Hi Ada");\n}',SyntaxError:'let age = 20;\nif (age > 18 {\n  console.log("Adult");\n}'},
qs:[
{q:'What does this print?',c:'let n = 4;\nif (n > 5) {\n  console.log("big");\n} else {\n  console.log("small");\n}',o:['big','small','4','nothing'],a:1,h:'Is 4 greater than 5? Only one of the two sets of code runs.',w:'4 is not greater than 5, so the code after else prints small.'},
{q:'Which symbol checks that two values are equal, including their type?',o:['=','>','===','!=='],a:2,h:'Three equals signs check value and type. One equals sign is for assignment.',w:'=== compares value and type, so "5" and 5 are not equal. A single = gives a variable a value, > checks greater than, and !== checks not equal.'},
{q:'What does this print?',c:'let name = "";\nif (name) {\n  console.log("Hi");\n} else {\n  console.log("No name");\n}',o:['Hi','No name','""','ReferenceError'],a:1,h:'Empty text counts as false. What does an if do with a false value?',w:'An empty string counts as false, so the code after else runs and prints No name.'},
{q:'What does this print?',c:'function triple(n) {\n  return n * 3;\n}\nconsole.log(triple(2));',o:['2','3','6','undefined'],a:2,h:'return sends back n times 3. What is n here?',w:'triple(2) returns 2 times 3, which is 6. This question reviews Lesson 2.'}],
rc:[{q:'Which code runs when the if test is false and there is an else?',o:['The code after if','The code after else','No code, ever','All of the code'],a:1,h:'else is the fallback for when the if test fails.',w:'else runs when the if test is false.'},{q:'Which symbol checks value and type?',o:['=','!==','===','&&'],a:2,h:'Three equals signs check both value and type.',w:'=== checks value and type, so "5" and 5 differ.'}]};

const L4={title:'Loops',tg:'Total: 10',
cards:[
{h:'for repeats code with a counter',p:'A for loop repeats the code in its curly braces a set number of times. Its parentheses hold three parts: a starting value, a test, and a step that runs after each pass (one run through the loop code).',c:'for (let i = 1; i <= 3; i++) {\n  console.log("Pass " + i);\n}',t:'Read the three parts in order: start at 1, keep going while i is at most 3, add 1 after each pass.',pr:{q:'How many lines print?',a:'3'}},
{h:'Count down with i--',p:'The step part usually adds or takes away one. i++ adds 1 to i, and i-- takes 1 away from it.',c:'for (let n = 3; n > 0; n--) {\n  console.log(n);\n}\nconsole.log("Go!");',t:'Count down: start at 3, keep going while n is above 0, and subtract 1 each pass.',pr:{q:'What is the first number printed?',a:'3'},after:{t:'Counting loops',b:['A for loop has three parts: start, test and step.','i++ adds 1 each pass, and i-- takes 1 away.','The test is checked before every pass.'],n:'Now try it: write a for loop that prints 1 to 5.'}},
{h:'while repeats while a test is true',p:'A while loop checks its test before every pass. When the test becomes false, the loop stops and the code after it runs.',c:'let lives = 3;\nwhile (lives > 0) {\n  console.log("Lives: " + lives);\n  lives = lives - 1;\n}',t:'Make sure something inside the loop eventually makes the test false, or the loop never stops.',pr:{q:'What is the last Lives line printed?',a:'Lives: 1'}},
{h:'for...of visits each item',p:'for...of walks through each item in something you can loop over, such as the letters of a string. You get each item directly, so you do not need a counter.',c:'for (const letter of "Hi!") {\n  console.log(letter);\n}',t:'Read it as: for each letter, call it letter and print it.',pr:{q:'How many lines print for "Hi!"?',a:'3, one per character'},after:{t:'while and for...of',b:['while checks its test before every pass.','Something inside a while must eventually make the test false.','for...of gives you each item directly, with no counter.'],n:'Now try it: use for...of to print each letter of "dog".'}},
{h:'break stops the whole loop',p:'break leaves the loop straight away, even when the test is still true. The code after the loop then runs as normal.',c:'for (let i = 1; i <= 10; i++) {\n  if (i === 4) {\n    break;\n  }\n  console.log(i);\n}',t:'Use break once you have found what you need, so no more passes run.',pr:{q:'Which numbers print?',a:'1, 2 and 3. break stops the loop at 4.'}},
{h:'continue skips to the next pass',p:'continue skips the rest of the current pass and moves on to the next one. The loop keeps going, unlike break.',c:'for (let i = 1; i <= 5; i++) {\n  if (i === 3) {\n    continue;\n  }\n  console.log(i);\n}',t:'Think of break as leaving the room, and continue as skipping one step.',pr:{q:'Does 3 print?',a:'No. continue skips it and the loop goes on.'},after:{t:'Leaving and skipping',b:['break leaves the whole loop straight away.','continue skips the rest of one pass only.','Both work with any loop type.'],n:'Now try it: change the continue example so it skips 2 instead of 3.'}}],
start:'let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total = total + i;\n}\nconsole.log("Total:", total);',
ex:{Starter:null,ReferenceError:'for (let i = 0; i < 3; i++) {\n  let step = i;\n}\nconsole.log(step);',TypeError:'const nums = 7;\nfor (const n of nums) {\n  console.log(n);\n}',SyntaxError:'for (let i = 0; i < 3; i++ {\n  console.log(i);\n}'},
qs:[
{q:'What does this print?',c:'let count = 0;\nfor (let i = 0; i < 4; i++) {\n  count = count + 1;\n}\nconsole.log(count);',o:['3','4','5','0'],a:1,h:'Count how many times the code inside the braces runs. i starts at 0 and stops before 4.',w:'i takes the values 0, 1, 2 and 3, so the code inside the braces runs 4 times and prints 4.'},
{q:'Which loop keeps going as long as its test stays true?',o:['for','while','if','else'],a:1,h:'Its parentheses hold only one test, and it keeps going until that test is false.',w:'A while loop checks its test before each pass and stops once the test is false.'},
{q:'What does this print?',c:'for (const ch of "cat") {\n  console.log(ch);\n}',o:['cat','c, a and t on three lines','a TypeError','nothing'],a:1,h:'A string is a list of letters, and for...of visits each one in turn.',w:'for...of gives each letter in turn, so each one prints on its own line.'},
{q:'What does this print?',c:'let t = 15;\nif (t > 20) {\n  console.log("Hot");\n} else if (t > 10) {\n  console.log("Mild");\n} else {\n  console.log("Cold");\n}',o:['Hot','Mild','Cold','Nothing'],a:1,h:'Check the tests from the top down. Which one is true first?',w:'15 is not above 20, but it is above 10, so the else if prints Mild. This question reviews Lesson 3.'}],
rc:[{q:'Which keyword leaves the whole loop?',o:['continue','break','return','while'],a:1,h:'Think of leaving the room.',w:'break ends the whole loop straight away.'},{q:'How many times does for (let i = 0; i < 3; i++) run?',o:['2','3','4','0'],a:1,h:'i takes 0, 1 and 2 before the test fails.',w:'i takes 0, 1 and 2, so the code inside the braces runs 3 times.'}]};

const L5={title:'Arrays & Objects',tg:'Count: 5',
cards:[
{h:'An array holds a list in order',p:'An array is a list of values kept in one box, written with square brackets. Each item has a position called an index, and the first index is 0, not 1.',c:'const fruits = ["apple", "pear", "plum"];\nconsole.log(fruits[0]); // apple\nconsole.log(fruits.length); // 3',t:'Count from zero: fruits[0] is the first item, and length tells you how many items there are.',pr:{q:'What does fruits[0] print?',a:'apple'}},
{h:'push and pop work at the end',p:'Arrays come with built-in actions called methods. You call one with a dot and parentheses, like tasks.push(\"call\"). push adds an item to the end. pop removes the last item and hands it back to you.',c:'const tasks = ["email"];\ntasks.push("call");\nconsole.log(tasks); // ["email","call"]\nconst last = tasks.pop();\nconsole.log(last); // call',t:'Worked example: tasks starts as [\"email\"]. push makes it [\"email\",\"call\"]. pop removes \"call\" and hands it back, so last is \"call\" and tasks is [\"email\"] again.',pr:{q:'After push("call") then pop(), what does last hold?',a:'call'},after:{t:'Lists and their ends',b:['The first index is 0, and length counts the items.','push adds an item to the end.','pop removes the last item and returns it.'],n:'Now try it: push "kiwi" onto a list of two fruits, then predict its length.'}},
{h:'map builds a new list',p:'map runs a short function on every item and collects the results into a new array. The original array stays the same.',c:'const nums = [1, 2, 3];\nconst doubled = nums.map((n) => n * 2);\nconsole.log(doubled); // [2,4,6]',t:'Read it as: for each n, give back n times 2.',pr:{q:'What does doubled hold for [1, 2, 3]?',a:'[2,4,6]'}},
{h:'filter keeps the items that pass',p:'filter runs a test on every item and keeps only the ones where the test is true. Like map, it returns a new array and leaves the original alone.',c:'const ages = [8, 15, 21, 34];\nconst adults = ages.filter((a) => a >= 18);\nconsole.log(adults); // [21,34]',t:'Read it as: keep each age that is 18 or more.',pr:{q:'Which ages does filter keep from [8, 15, 21, 34]?',a:'21 and 34'},after:{t:'map and filter',b:['map changes every item and returns a new array.','filter keeps only the items that pass its test.','Neither one changes the original array.'],n:'Now try it: use filter to keep numbers above 10 from [5, 12, 9, 20].'}},
{h:'Objects group named values',p:'An object holds related values under names called keys, written inside curly braces. A dot and a key name read the value stored under that key.',c:'const user = { name: "Ada", age: 36 };\nconsole.log(user.name); // Ada\nconsole.log(user.age); // 36',t:'Read user.name as: inside user, find the name key.',pr:{q:'What does user.age print?',a:'36'}},
{h:'Square brackets read a key from a variable',p:'Square brackets read a key stored in a variable, which a dot cannot do. The square brackets hold the variable, and the value of that variable names the key.',c:'const user = { name: "Ada", age: 36 };\nconst field = "name";\nconsole.log(user[field]); // Ada',t:'user[field] means: read the key whose name is stored in field.',pr:{q:'What does user[field] print when field is "age"?',a:'36'}},
{h:'Nested objects need one dot at a time',p:'An object can hold another object inside one of its keys. Chain dots one level at a time to reach the value you want.',c:'const user = { name: "Ada", address: { city: "Paris" } };\nconsole.log(user.address.city); // Paris',t:'Open one box at a time: user, then address, then city.',pr:{q:'What does user.address.city print?',a:'Paris'},after:{t:'Objects, keys and nesting',b:['Objects hold named values under keys.','A dot reads a fixed key name.','Square brackets read a key stored in a variable.','Chain dots to reach a value inside a nested object.'],n:'Now try it: add a country key inside address, then print user.address.country.'}}],
start:'const fruits = ["apple", "pear", "plum"];\nfruits.push("fig");\nconsole.log(fruits[0]);\nconsole.log("Count:", fruits.length);',
ex:{Starter:null,ReferenceError:'const fruits = ["apple", "pear"];\nconsole.log(fruit[0]);',TypeError:'const nums = [1, 2, 3];\nnums.add(4);',SyntaxError:'const nums = [1, 2, 3;\nconsole.log(nums);'},
qs:[
{q:'What does this print?',c:'const colors = ["red", "blue", "green"];\nconsole.log(colors[1]);',o:['red','blue','green','undefined'],a:1,h:'Indexes start at 0, so index 1 is the second item.',w:'colors[1] is the second item, blue, because counting starts at 0.'},
{q:'Which method adds an item to the end of an array?',o:['pop','push','map','filter'],a:1,h:'One method adds at the end and the other takes from the end. Which one adds?',w:'push adds an item to the end of the array, while pop removes the last item.'},
{q:'What does this print?',c:'const nums = [1, 2, 3, 4];\nconst big = nums.filter((n) => n > 2);\nconsole.log(big);',o:['[1,2,3,4]','[3,4]','[2,3,4]','[4]'],a:1,h:'filter keeps only the items where the test is true.',w:'Only 3 and 4 pass the test n > 2, so filter returns [3,4].'},
{q:'What does this print?',c:'let sum = 0;\nfor (let i = 1; i <= 3; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);',o:['3','6','4','0'],a:1,h:'i takes 1, 2 and 3. Add each one to sum.',w:'1 + 2 + 3 is 6, so the loop prints 6. This question reviews Lesson 4.'}],
rc:[{q:'Which method takes the last item out of an array?',o:['push','pop','map','length'],a:1,h:'It removes from the end and hands the item back.',w:'pop removes the last item and returns it.'},{q:'What does user.name read?',o:['The name key inside user','A variable called name','The array index name','An error, always'],a:0,h:'A dot reads a key inside the object.',w:'user.name reads the value under the name key inside user.'}]};

const LESSONS=[L1,L2,L3,L4,L5];
const PATH=['Variables & Data Types','Functions','Conditionals','Loops','Arrays & Objects'];
const ST=['Lesson','Try It','Quiz','Done'];
const BADGES=[{n:'First lesson done',d:'Finish Variables & Data Types',ok:()=>S.lessons[0].done},{n:'3-day streak',d:'Learn on three days in a row',ok:()=>S.streak>=3},{n:'5 lessons complete',d:'Finish all five lessons',ok:()=>doneN()>=5}];
const newL=()=>({read:0,pos:0,tried:false,q:[false,false,false,false],rc:0,done:false});
const fresh=()=>({xp:0,streak:0,hearts:5,day:'',lessons:LESSONS.map(newL)});
function migrate(s){
  if(!s.lessons){const f=fresh();f.xp=s.xp||0;f.streak=s.streak||0;f.hearts=s.hearts??5;f.day=s.day||'';
    f.lessons[0]={read:s.read||0,tried:!!s.tried,q:Array.isArray(s.q)?s.q.slice(0,4):[false,false,false,false],done:!!s.done};s=f}
  LESSONS.forEach((_,i)=>{s.lessons[i]=Object.assign(newL(),s.lessons[i]||{})});
  s.lessons.forEach(l=>{if(l.done)l.rc=3});
  return s}
let S;try{S=JSON.parse(localStorage.getItem('jsl1'))}catch(e){}
S=S?migrate(S):fresh();
const save=()=>{try{localStorage.setItem('jsl1',JSON.stringify(S))}catch(e){}};
const freshQ=()=>({wrong:[],ok:false,msg:'',qi:0,rec:false,pause:false});
let QS=freshQ(),cur=0,tab='home',inL=false;
let cardKey=null,cardT=0,REV=null;
let VS=null,CODEV=null,CONF=false,FROM='home',waitIv=null;
const clearNav=()=>{VS=null;CODEV=null};
const steps=i=>{const o=[];LESSONS[i].cards.forEach((c,j)=>{o.push({k:'c',c,j});if(c.after)o.push({k:'r',t:c.after.t,b:c.after.b,n:c.after.n})});return o};
const stage=i=>{const l=S.lessons[i],n=steps(i).length;return l.read<n?0:!l.tried?1:(l.q.includes(false)||(i===cur&&QS.ok&&!QS.rec))?2:3};
const inRec=i=>{const l=S.lessons[i],RC=LESSONS[i].rc||[];return !l.done&&stage(i)===3&&RC.length>0&&(l.rc<RC.length||(i===cur&&QS.ok))};
const stageLabel=i=>{const s=stage(i);return s<3?ST[s]:inRec(i)?'Recall check':'Finish'};
const streakNow=()=>{if(!S.day)return 0;return S.day===new Date().toDateString()||S.day===new Date(Date.now()-864e5).toDateString()?S.streak:0};
const cap1=t=>t.charAt(0).toUpperCase()+t.slice(1);
const doneN=()=>S.lessons.filter(l=>l.done).length;
const unlocked=i=>i<LESSONS.length&&(i===0||S.lessons[i-1].done);
const nextIdx=()=>{for(let i=0;i<LESSONS.length;i++)if(!S.lessons[i].done)return i;return -1};
function toast(n){const t=document.createElement('div');t.className='xp';t.textContent='+'+n+' XP';document.body.appendChild(t);setTimeout(()=>t.remove(),1100)}
function noteToast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('is-on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('is-on'),2600)}
function gain(n){S.xp+=n;toast(n);const t=new Date().toDateString();if(S.day!==t){S.streak=S.day===new Date(Date.now()-864e5).toDateString()?S.streak+1:1;S.day=t}save()}
const lvl=()=>Math.floor(S.xp/100)+1;
function render(){
clearInterval(waitIv);waitIv=null;
const A=document.getElementById('app'),N=document.getElementById('nav');
N.innerHTML=[['home','home','Home'],['lessons','book','Lessons'],['progress','chart','Progress'],['settings','set','Settings']].map(([k,ic,l])=>`<button data-go="${k}" class="${!inL&&tab===k?'on':''}"${!inL&&tab===k?' aria-current="page"':''}>${I(ic)}${l}</button>`).join('');
N.parentElement.style.display=inL?'none':'';
A.innerHTML=inL?lessonView():tab==='home'?home():tab==='lessons'?lessons():tab==='progress'?progress():settings();
if(inL)requestAnimationFrame(()=>{armDwell();tickWait();stickyTop()});
if(!inL&&tab==='home')requestAnimationFrame(()=>requestAnimationFrame(()=>{const f=document.querySelector('.fg');if(f)f.style.strokeDashoffset=f.dataset.to}));
}
function pathList(){return `<ul class="path">${PATH.map((n,i)=>{
  const built=i<LESSONS.length,open=unlocked(i),dn=open&&S.lessons[i].done;
  const sub=!built?'Coming soon':!open?'Unlocks after '+PATH[i-1]:dn?'Complete':(S.lessons[i].read||S.lessons[i].tried||S.lessons[i].rc)?'In progress · next: '+stageLabel(i):'Lesson, Try It, Quiz, Done';
  const body=`<span class="n">${!open?I('lock'):dn?I('check'):i+1}</span><div><b>${n}</b><small>${sub}</small></div>`;
  return `<li class="${!open?'lock':dn?'ok':''}">${open?`<button class="pb" data-open="${i}">${body}</button>`:body}</li>`}).join('')}</ul>`}
function home(){const C=2*Math.PI*44,to=C*(1-(S.xp%100)/100),n=nextIdx(),L=n>=0?LESSONS[n]:null,l=n>=0?S.lessons[n]:null;
return `<div class="hero"><div class="row"><div class="ring"><svg viewBox="0 0 104 104"><circle class="bg" cx="52" cy="52" r="44"/><circle class="fg" cx="52" cy="52" r="44" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-to="${to}"/></svg><b>${S.xp}<small>total XP</small></b></div>
<div class="lv"><h1>Hello Learner</h1><p class="level-line"><b>Level ${lvl()}</b><span>${100-S.xp%100} XP to level ${lvl()+1}</span></p></div></div>
<div class="chips"><div class="chip f">${I('flame')}${streakNow()} day streak</div><div class="chip h">${I('heart')}${S.hearts} ${S.hearts===1?'heart':'hearts'}</div></div></div>
<h2 class="sec">Next lesson</h2>
<div class="card next">${L?`<span class="tag">Up next</span><h3>${L.title}</h3><p class="sub">${L.cards.length} short cards, a code exercise, and two quizzes.</p><button class="btn" data-open="${n}">${l.read||l.tried?'Continue lesson':'Start lesson'}${I('arr')}</button>`:`<span class="tag">All lessons done</span><h3>Path complete</h3><p class="sub">You finished every lesson on the path.</p>`}</div>
<h2 class="sec">Learning path</h2>${pathList()}`}
function lessons(){return `<div class="pg"><h1>Lessons</h1>${pathList()}</div>`}
function progress(){const qd=S.lessons.reduce((a,l)=>a+l.q.filter(Boolean).length,0);
return `<div class="pg"><h1>Progress</h1><div class="card"><div class="stat"><span>Total XP</span><b>${S.xp}</b></div><div class="stat"><span>Level</span><b>${lvl()}</b></div><div class="stat"><span>Day streak</span><b>${streakNow()}</b></div><div class="stat"><span>Hearts</span><b>${S.hearts} of 5</b></div><div class="stat"><span>Lessons complete</span><b>${doneN()} of 5</b></div><div class="stat"><span>Quiz questions correct</span><b>${qd} of 20</b></div></div>
<h2 class="sec">Badges</h2><div class="card bd">${BADGES.map(b=>`<div class="badge ${b.ok()?'on':''}">${I(b.ok()?'award':'lock')}<div><b>${b.n}</b><small>${b.d}</small></div></div>`).join('')}</div></div>`}
function settings(){return `<div class="pg"><h1>Settings</h1><div class="card"><p style="margin-bottom:14px">Hearts: each wrong quiz answer costs one heart. When your hearts reach zero, they refill to 5 so you can keep going with the quiz.</p><p style="margin-bottom:14px">Clear your XP, streak, hearts and lesson progress on this device.</p>${CONF?`<p role="alert" style="margin-bottom:12px"><b>Reset all progress?</b> This cannot be undone.</p><div class="two"><button class="btn s" data-act="rno">Cancel</button><button class="btn d" data-act="ryes">Yes, reset</button></div>`:`<button class="btn s" data-act="reset">Reset all progress</button>`}</div><p class="sub" style="margin-top:16px;font-size:14px">Version 1.21 · Lessons 1 to 5</p></div>`}
function stickyTop(){const h=document.querySelector('.top');if(!h)return;const sen=document.createElement('div');sen.style.height='1px';h.before(sen);new IntersectionObserver(([e])=>h.classList.toggle('is-stuck',!e.isIntersecting)).observe(sen)}
function armDwell(){const b=document.querySelector('[data-act="next"][data-key]');if(!b||!b.disabled)return;const key=b.dataset.key,rem=+b.dataset.dw-(Date.now()-cardT);setTimeout(()=>{const x=document.querySelector('[data-act="next"][data-key="'+key+'"]');if(x&&x.disabled&&Date.now()-cardT>=+x.dataset.dw){x.disabled=false;x.innerHTML='Got it'+I('arr')}},Math.max(0,rem)+30)}
function tickWait(){const upd=()=>{const w=document.getElementById('wait'),b=document.querySelector('[data-act="next"][data-key]');if(!w)return false;if(!b||!b.disabled){w.textContent='';return false}const n=Math.max(1,Math.ceil((+b.dataset.dw-(Date.now()-cardT))/1000));w.textContent='Take a moment with this card. Keep reading unlocks in '+n+' s.';return true};
if(!document.getElementById('wait'))return;clearInterval(waitIv);waitIv=setInterval(()=>{if(!upd()){clearInterval(waitIv);waitIv=null}},250)}
function lessonView(){const L=LESSONS[cur],l=S.lessons[cur],s=stage(cur),SP=steps(cur),RC=L.rc||[];
const v=VS!==null&&VS<s?VS:s,rev=v<s,rc3=inRec(cur),ds=rc3?2:s,dv=rc3&&v===3?2:v;
const top=`<div class="top"><button class="back" data-act="home" aria-label="Back to ${FROM==='lessons'?'Lessons':'Home'}">${I('back')}</button><h3>${L.title}</h3><div class="mini"><span class="x">${I('bolt')}${S.xp}</span><span class="h">${I('heart')}${S.hearts}</span></div></div>
<div class="steps">${ST.map((n,i)=>{const ic=(i<ds||(i===3&&l.done&&i!==dv&&i===dv))?I('check'):i>ds&&i!==dv?I('lock'):'',c=i===dv?'now':i<=ds?'ok':'locked';return `<button class="${c}" data-pill="${i}"${i===dv?' aria-current="step"':''}${i>ds&&i!==dv?' aria-disabled="true"':''}>${ic}${n}</button>`}).join('')}</div>`;
if(v===0){
 const p=Math.min(l.pos,SP.length-1),st=SP[p],key=cur+'-'+p,fresh=p===l.read,last=p===SP.length-1;
 if(cardKey!==key){cardKey=key;cardT=Date.now()}
 const dots=`<div class="dots">${SP.map((_,i)=>`<button data-dot="${i}" class="${i===p?'on':i<=l.read?'seen':''}" aria-label="Step ${i+1} of ${SP.length}"${i===p?' aria-current="step"':''} ${i<=l.read?'':'disabled'}></button>`).join('')}</div>`;
 const back=cur>0&&!(rev&&l.done)?`<button class="prev" data-act="prevl">Previous lesson</button>`:'';
 const rb=rev?(last?'':`<button class="btn" data-act="rnext">Next card${I('arr')}</button>`)+(l.done?`<button class="btn${last?'':' s'}" data-act="rsum">Back to summary</button>`:last?`<button class="btn" data-act="rcont">Continue${I('arr')}</button>`:''):'';
 if(st.k==='r')return top+dots+`<div class="card chunk"><div class="meta-row"><span class="meta">Recap: ${st.t} · Step ${p+1} of ${SP.length}</span><span class="xp-chip xp-chip--none">No XP</span></div><h2>What to remember</h2><ul class="recap">${st.b.map(x=>`<li>${x}</li>`).join('')}</ul><div class="nowtry"><small>Try this</small>${cap1(st.n.replace(/^Now try it:\s*/,''))}</div>${rev?rb:`<button class="btn" data-act="next">Continue${I('arr')}</button>`}${back}</div>`;
 const c=st.c,lines=c.c.split('\n').length,dw=5000+Math.max(0,lines-3)*2000,shown=!c.pr||!fresh||REV===key,ready=Date.now()-cardT>=dw;
 const pred=c.pr?`<div class="pred"><b>Predict</b>${c.pr.q}${shown?`<br><strong>Answer: ${esc(c.pr.a)}</strong>`:''}</div>`:'';
 let main;
 if(!shown)main=`<button class="btn y" data-act="reveal" data-key="${key}">Show answer${I('arr')}</button>`;
 else if(rev)main=rb;
 else if(!fresh)main=`<button class="btn" data-act="next">Next${I('arr')}</button>`;
 else main=`<button class="btn" data-act="next" data-key="${key}" data-dw="${dw}" ${ready?'':'disabled'}>${ready?'Got it':'Keep reading'}${I('arr')}</button>${ready?'':`<p class="wait" id="wait">Take a moment with this card. Keep reading unlocks in ${Math.max(1,Math.ceil((dw-(Date.now()-cardT))/1000))} s.</p>`}`;
 return top+dots+`<div class="card chunk"><div class="meta-row"><span class="meta">Step ${p+1} of ${SP.length} · Card ${st.j+1} of ${L.cards.length} · ${fresh?'New card':'Review'}</span>${fresh?'<span class="xp-chip">+5 XP</span>':''}</div><h2>${c.h}</h2><p>${c.p.replace(/console\.log\( \)/g,'<code>console.log( )</code>')}</p>${pre(c.c)}<div class="tip"><b>Read it as</b><span>${c.t.replace(/^Read it as:\s*(.)/,(m,ch)=>ch.toUpperCase())}</span></div>${cur===0&&st.j===0?'<p class="rn">The comment after // shows what the code prints. You can run code yourself in the Try It step.</p>':''}${pred}<div class="card-actions">${main}${back}</div></div>`;
}
if(v===1)return top+`<div class="card chunk"><div class="meta-row"><span class="meta">Try It</span><span class="xp-chip">+20 XP</span></div><h2>Run real code</h2><p>${L.tg?'Change the code so the output shows the target line, then press Run.':'Edit the code, press Run, and read what comes back. Run code that prints something with no error to unlock the quiz.'}</p>${L.tg?`<p class="target"><span>Target output</span><code>${esc(L.tg)}</code></p>`:''}
<details class="hint-details"><summary>Need a hint? Examples</summary><p class="rn">Tap one to load it into the editor and see how JavaScript reports a mistake. This replaces the code you typed. Starter code puts the original back.</p><div class="chips2">${Object.keys(L.ex).map(k=>`<button data-ex="${k}">${k==='Starter'?'Starter code':k}</button>`).join('')}</div></details>
<label class="editor-label" for="code">Your code <span>Editable</span></label>
<textarea id="code" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Code editor" aria-describedby="run-hint">${esc(CODEV!==null?CODEV:L.start)}</textarea>
<button class="btn run" data-act="run">${I('play')}Run code</button>
<p class="run-hint" id="run-hint">Tip: press Ctrl or ⌘ + Enter to run.</p>
<div class="output-wrap" id="output-wrap"><div class="outl">Output</div><div class="out" id="out" aria-live="polite"><span class="m">Press Run to see the result.</span></div><div class="hint" id="hint" aria-live="polite"></div></div>
<button class="btn" id="go" data-act="toq" ${l.tried?'':'disabled'}>${l.tried?(s>2?'Continue':'Continue to quiz'):L.tg?'Print the target line to unlock the quiz':'Run working code to unlock the quiz'}${I('arr')}</button>
<button class="prev" data-act="vs" data-to="0">Back to Lesson</button></div>`;
if(v===2){
 const bq=`<button class="prev" data-act="vs" data-to="1">Back to Try It</button>`;
 if(QS.pause)return top+`<div class="card chunk done"><div class="big">${I('check')}</div><h1>Quiz 1 complete</h1><p class="result-score"><b>2 of 2</b> answered</p><p>Take a breath. Quiz 2 starts when you are ready.</p><button class="btn" data-act="quiz2">Start Quiz 2${I('arr')}</button>${bq}</div>`;
 if(!l.q.includes(false)&&!(QS.ok&&!QS.rec))return top+`<div class="card chunk done"><div class="big">${I('check')}</div><h1>Quiz complete</h1><p class="result-score"><b>4 of 4</b> answered</p><p>You answered all four quiz questions.</p><button class="btn" data-act="after">Continue${I('arr')}</button>${bq}</div>`;
 const qi=QS.ok?QS.qi:l.q.indexOf(false),q=L.qs[qi],W=QS.wrong,ok=QS.ok,last=qi===1?'Finish Quiz 1':qi===3?'Finish quiz':'Next question';
 const qTotal=L.qs.length+RC.length,qCur=Math.min(qi,qTotal-1),qDots=`<div class="dots quiz-dots" role="progressbar" aria-label="Quiz progress" aria-valuemin="1" aria-valuemax="${qTotal}" aria-valuenow="${qCur+1}">${Array.from({length:qTotal},(_,i)=>`<i class="${i<qCur?'is-done':i===qCur?'is-current':''}"></i>`).join('')}</div>`;
 return top+`<div class="card chunk">${qDots}<div class="meta-row"><span class="qh">Quiz ${Math.floor(qi/2)+1} of 2 · Question ${qi%2+1} of 2</span><span class="xp-chip">${W.length?'+5 XP on retry':'+10 XP'}</span></div><h2>${q.q}</h2>${q.c?pre(q.c):''}<div class="opts">${q.o.map((o,i)=>`<button class="opt ${W.includes(i)?'bad':''} ${ok&&i===q.a?'good':''}" data-opt="${i}" ${W.includes(i)||ok?'disabled':''}>${hl(o)}</button>`).join('')}</div>${ok?`<div class="fb g" aria-live="polite"><strong>Correct.</strong>${q.w}</div><button class="btn" data-act="after">${last}${I('arr')}</button>`:QS.msg?`<div class="fb b" aria-live="polite"><strong>Not quite.</strong>${QS.msg.replace(/^Not quite\.\s*/,'')}</div>`:''}${bq}</div>`;
}
if(RC.length&&(l.rc<RC.length||QS.ok)){
 const ri=QS.ok?QS.qi:l.rc,R=RC[ri],W=QS.wrong,ok=QS.ok;
 const rTotal=L.qs.length+RC.length,rCur=Math.min(L.qs.length+ri,rTotal-1),rDots=`<div class="dots quiz-dots" role="progressbar" aria-label="Quiz progress" aria-valuemin="1" aria-valuemax="${rTotal}" aria-valuenow="${rCur+1}">${Array.from({length:rTotal},(_,i)=>`<i class="${i<rCur?'is-done':i===rCur?'is-current':''}"></i>`).join('')}</div>`;
 return top+`<div class="card chunk">${rDots}<div class="meta-row"><span class="qh">Recall check ${ri+1} of ${RC.length} · needed to finish</span><span class="xp-chip xp-chip--none">No XP</span></div><h2>${R.q}</h2><div class="opts">${R.o.map((o,i)=>`<button class="opt ${W.includes(i)?'bad':''} ${ok&&i===R.a?'good':''}" data-rec="${i}" ${W.includes(i)||ok?'disabled':''}>${esc(o)}</button>`).join('')}</div>${ok?`<div class="fb g" aria-live="polite">Correct. ${R.w}</div><button class="btn" data-act="after">${ri===RC.length-1?'Finish check':'Next question'}${I('arr')}</button>`:QS.msg?`<div class="fb b" aria-live="polite">${QS.msg}</div>`:''}<button class="prev" data-act="vs" data-to="2">Back to Quiz 2</button></div>`;
}
return top+`<div class="card chunk done"><div class="big">${I('check')}</div><h1>Lesson complete</h1><p>You finished ${L.title}.</p><div class="sum"><div><span>Lesson cards <small>${L.cards.length} × 5</small></span><b>${L.cards.length*5} XP</b></div><div><span>Try It</span><b>20 XP</b></div><div><span>Quizzes <small>${l.q.filter(Boolean).length} of 4 answered · 10 first try, 5 on retry</small></span><b>${l.q.filter(Boolean).length*10} XP</b></div><div><span>Finish bonus</span><b>10 XP</b></div><div class="total"><span>Total earned</span><b>${L.cards.length*5+20+l.q.filter(Boolean).length*10+10} XP</b></div></div><button class="btn" data-act="finish">${l.done?'Back to home':'Finish lesson'}</button>${l.done?`<button class="btn s" data-act="review">Review cards</button>`:''}</div>`;
}
function fmt(v){if(typeof v==='string')return v;try{return typeof v==='object'&&v!==null?JSON.stringify(v):String(v)}catch(e){return String(v)}}
function workerMain(){
  self.onmessage=function(e){
    var post=function(m){self.postMessage(m)};
    var f=function(v){return typeof v==='string'?v:(typeof v==='object'&&v!==null?JSON.stringify(v):String(v))};
    var con={log:function(){var a=Array.prototype.slice.call(arguments);post({t:'l',s:a.map(f).join(' ')})}};
    try{new Function('console','"use strict";\n'+e.data)(con);post({t:'d'})}
    catch(x){post({t:'e',s:x.name+': '+x.message})}
  };
}
function passes(code,lines,L){if(!L.tg)return lines.length>0;return code.trim()!==L.start.trim()&&lines.some(x=>x.trim()===L.tg)}
function tryPass(err,stopped,code,lines){const l=S.lessons[cur],L=LESSONS[cur],h=document.getElementById('hint');if(err||stopped||l.tried)return;
 if(passes(code,lines,L)){l.tried=true;gain(20);if(h){h.className='hint is-ok';h.innerHTML='<strong>Target reached</strong>The quiz is unlocked.'}const mx=document.querySelector('.mini .x');if(mx&&mx.lastChild)mx.lastChild.textContent=S.xp;const g=document.getElementById('go');if(g){g.disabled=false;g.firstChild.textContent='Continue to quiz';g.scrollIntoView({block:'nearest'})}}
 else if(h&&L.tg){h.className='hint is-bad';const seen=lines.slice(0,3).map(x=>'"'+String(x).slice(0,30)+'"').join(', ')+(lines.length>3?' and more':'');h.textContent=code.trim()===L.start.trim()?'Not yet: this is still the starter code. Change a value or a console.log so one line of output reads "'+L.tg+'", then Run again.':lines.length?'Not yet: no output line reads exactly "'+L.tg+'". Your output was '+seen+'. Check the spelling, spaces and numbers, then Run again.':'Not yet: your code printed nothing. Use console.log so a line reads "'+L.tg+'", then Run again.'}}
function plain(e){if(/^ReferenceError/.test(e))return 'JavaScript cannot find a name it knows. Check the spelling, or create the variable before you use it.';if(/^TypeError/.test(e)&&/is not a function/.test(e))return 'You used parentheses on something that is not a function. Check the name: only a function can be called with ( ).';if(/^TypeError/.test(e)&&/Cannot read properties of null/.test(e))return 'You tried to read a value from null, which means the variable holds no value. Check that it is set before you use it.';if(/^TypeError/.test(e)&&/constant/.test(e))return 'A const name cannot be given a new value. Use let if the value needs to change.';if(/^TypeError/.test(e))return 'This action does not suit this kind of value. Check what the name holds.';if(/^SyntaxError/.test(e))return 'The code breaks the grammar. Look for a missing bracket, quote or comma.';return 'Read the message above to find the problem.'}
const GUARD_MS=2000;
let running=false;
function setRunBtn(on){const b=document.querySelector('[data-act="run"]');if(b)b.disabled=on}
function run(){
  if(running)return;
  const code=document.getElementById('code').value,out=document.getElementById('out'),l=S.lessons[cur],lines=[];
  let w=null,timer=null,finished=false;
  const show=(err,stopped)=>{
    const tg=LESSONS[cur].tg,body=lines.map(x=>`<span class="out-line${tg&&x.trim()===tg?' is-match':''}">${esc(x)}</span>`).join('');
    if(stopped)out.innerHTML=(lines.length?body+'\n':'')+`<span class="e">Stopped after 2 seconds. This code ran too long, so a loop may never end. Check that the loop's test becomes false.</span>`;
    else if(err)out.innerHTML=(lines.length?body+'\n':'')+`<span class="e">${esc(err)}</span><span class="plain">${esc(plain(err))}</span>`;
    else out.innerHTML=lines.length?body:'<span class="m">Code ran. Nothing was printed.</span>';
  };
  const finish=(err,stopped)=>{
    if(finished)return;finished=true;running=false;
    clearTimeout(timer);if(w)w.terminate();if(url)URL.revokeObjectURL(url);
    show(err,stopped);setRunBtn(false);const wrap=document.getElementById('output-wrap');if(wrap)wrap.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
    tryPass(err,stopped,code,lines);
  };
  let url=null;
  try{url=URL.createObjectURL(new Blob(['('+workerMain.toString()+')()'],{type:'text/javascript'}));w=new Worker(url)}catch(e){w=null}
  if(!w){
    // Fallback when workers are unavailable: run synchronously, no time guard.
    const con={log:(...a)=>lines.push(a.map(fmt).join(' '))};let err=null;
    try{new Function('console','"use strict";\n'+code)(con)}catch(e){err=e.name+': '+e.message}
    finished=true;show(err,false);
    tryPass(err,false,code,lines);
    return;
  }
  running=true;setRunBtn(true);out.innerHTML='<span class="m">Running...</span>';
  w.onmessage=e=>{const m=e.data;if(m.t==='l'){lines.push(m.s);show(null,false)}else if(m.t==='e')finish(m.s,false);else if(m.t==='d')finish(null,false)};
  w.onerror=()=>finish('Error: the code could not start.',false);
  timer=setTimeout(()=>finish(null,true),GUARD_MS);
  w.postMessage(code);
}

function NAV(){scrollTo(0,0);const h=document.querySelector('#app .chunk h2,#app .chunk h1,#app .pg h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset,l=S.lessons[cur];
if(d.go){tab=d.go;inL=false;QS=freshQ();CONF=false;clearNav();render();NAV()}
else if(d.open!==undefined){const i=+d.open;if(unlocked(i)){FROM=tab==='lessons'?'lessons':'home';cur=i;inL=true;QS=freshQ();cardKey=null;clearNav();render();NAV()}}
else if(d.ex!==undefined){const ta=document.getElementById('code');ta.value=LESSONS[cur].ex[d.ex]??LESSONS[cur].start;CODEV=ta.value}
else if(d.pill!==undefined){const i=+d.pill,sg=inRec(cur)?2:stage(cur);if(i<=sg){VS=i===sg?null:i;render();NAV()}else noteToast('Finish '+(ST[i-1]||'the previous step')+' to unlock '+ST[i]+'.')}
else if(d.act==='vs'){VS=+d.to;render();NAV()}
else if(d.act==='prevl'&&cur>0){cur--;QS=freshQ();clearNav();render();NAV()}
else if(d.act==='rnext'){l.pos=Math.min(l.pos+1,steps(cur).length-1);save();render();NAV()}
else if(d.act==='rsum'||d.act==='rcont'){VS=null;render();NAV()}
else if(d.act==='review'&&l.done){l.pos=0;VS=0;save();render();NAV()}
else if(d.dot!==undefined){const i=+d.dot;if(i<=l.read){l.pos=i;save();render();NAV()}}
else if(d.opt!==undefined){const L=LESSONS[cur],qi=QS.ok?QS.qi:l.q.indexOf(false),q=L.qs[qi],i=+d.opt;
 if(i===q.a){if(!l.q[qi])gain(QS.wrong.length?5:10);l.q[qi]=true;QS={wrong:QS.wrong,ok:true,msg:'',qi,rec:false,pause:false};save();render()}
 else{QS.wrong.push(i);S.hearts--;let m=QS.wrong.length>=2?'Hint: '+q.h:'Not quite. Read the question again and try another option.';m+=' You lost 1 heart.';if(S.hearts<1){S.hearts=5;m+=' Your hearts were refilled to 5.'}QS.msg=m;save();render()}}
else if(d.rec!==undefined){const R=LESSONS[cur].rc[l.rc],i=+d.rec,ri=l.rc;
 if(i===R.a){l.rc++;QS={wrong:QS.wrong,ok:true,msg:'',qi:ri,rec:true,pause:false};save();render()}
 else{QS.wrong.push(i);QS.msg=QS.wrong.length>=2?'Hint: '+R.h:'Not quite. Try again.';render()}}
else if(d.act==='home'||d.act==='finish'){if(d.act==='finish'&&!l.done){l.done=true;gain(10)}inL=false;tab=d.act==='home'?FROM:'home';QS=freshQ();clearNav();render();NAV()}
else if(d.act==='next'){const SP=steps(cur);if(l.pos===l.read){if(SP[l.pos].k==='c')gain(5);l.read++;l.pos=Math.min(l.pos+1,SP.length-1)}else l.pos=Math.min(l.pos+1,l.read);save();render();NAV()}
else if(d.act==='reveal'){REV=d.key;render()}
else if(d.act==='run'){const hh=document.getElementById('hint');if(hh)hh.textContent='';run()}
else if(d.act==='toq'&&l.tried){VS=null;render();NAV()}
else if(d.act==='after'){VS=null;QS=QS.ok&&QS.qi===1&&!QS.rec?{...freshQ(),pause:true}:freshQ();render();NAV()}
else if(d.act==='quiz2'){QS=freshQ();render();NAV()}
else if(d.act==='reset'){CONF=true;render();const b=document.querySelector('[data-act="rno"]');if(b)b.focus()}
else if(d.act==='rno'){CONF=false;render();const b=document.querySelector('[data-act="reset"]');if(b)b.focus()}
else if(d.act==='ryes'){S=fresh();QS=freshQ();cur=0;cardKey=null;REV=null;CONF=false;clearNav();save();inL=false;tab='home';render()}});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='code')CODEV=e.target.value});
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='code'&&(e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();const b=document.querySelector('[data-act="run"]');if(b)b.click()}});
render();
