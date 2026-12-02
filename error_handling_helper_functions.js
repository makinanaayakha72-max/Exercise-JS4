// TODO: Create a function that validates user input
function validateUserInput(input) {
  const errors = {};

  
  if (typeof input !== "object" || input === null) {
    return { isValid: false, errors: { form: "Input must be an object" } };
  }

  const { name, email, age, password } = input;

  
  const cleanName = typeof name === "string" ? name.trim() : "";
  if (cleanName.length < 2 || cleanName.length > 50) {
    errors.name = "Name must be between 2 and 50 characters";
  
  }
  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(cleanEmail)) {
    errors.email = "Please enter a valid email address";
  }

  
  const numericAge = Number(age);
  if (age === "" || age == null || !Number.isInteger(numericAge) || numericAge < 13 || numericAge > 120) {
    errors.age = "Age must be a whole number between 13 and 120";
  }

  
  if (typeof password !== "string" || password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
    errors.password = "Password needs an uppercase letter, a lowercase letter and a number";
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    
    data: isValid
      ? { name: cleanName, email: cleanEmail, age: numericAge }
      : null,
  };
}


console.log(validateUserInput({
  name: "  Thandi  ",
  email: "Thandi@Example.com",
  age: "17",
  password: "Secret123",
}));


console.log(validateUserInput({
  name: "Ayakha",
  email: "makinanaayakha72@gmail.com",
  age: "23",
  password: "short",
}));

// TODO: Create a function that demonstrates multiple error types
function demonstratesErrorTypes(){
  const tests = {
    ReferenceError: () => {
      return undeclaredVariable;
    },
    TypeError: () => {
      const user = null;
      return user.name;
    },
    RangeError: () => {
      return new Array(-1);
    },
    SyntaxError: () => {
      return JSON.parse("{ name: 'missing quotes'}");
    },
    URIError: () => {
      return decodeURIComponent("%");
    },
    EvalError: () => {
      throw new EvalError("Manually thrown EvalError");
    },
    ValidationError: () => {
      throw new ValidationError("Age must be positive", "age");
    },
  };
  for (const [label, run] of Object.entries(tests)) {
    try {
      run();
    } catch (err) {
      console.log(`${label}:`);
      console.log(` name: ${err.name}`);
      console.log(` message: ${err.message}`);
      console.log(` instanceof Error: ${err instanceof Error}`);
      if (err instanceof ValidationError) {
        console.log(` field: ${err.field}`);
        
      }
      
      
      
    } finally {
      console.log(" (finally block ran)\n");
      
    }
  } 
}

class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
demonstratesErrorTypes();


function safeRun(fn) {
try{
  return fn();
} catch (err) {
  if (err instanceof TypeError) {
    console.log("Type problem:", err.message);
  } else if (err instanceof RangeError) {
    console.log("Range problem:", err.message);
    }else if (err instanceof RangeError) {
      console.log(err instanceof ValidationError);{
        console.log(`Invalid ${err.field}:`, err.message);
        
      }   {
        throw err;
      }
      
    }
}

}

safeRun(() => null.foo);
safeRun(() => new Array(-5));
safeRun(() => { throw new ValidationError("Required", "email");});
// TODO: Create a collection of helper functions for string manipulation

function splitWords(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2") 
    .replace(/[_\-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}



function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function titleCase(str) {

  return str.toLowerCase().replace(/(^|\s)(\S)/g, (_, space, ch) => space + ch.toUpperCase());
}

function camelCase(str) {
  return splitWords(str)
    .map((w, i) => (i === 0 ? w.toLowerCase() : capitalize(w)))
    .join("");
}

function snakeCase(str) {
  return splitWords(str).map((w) => w.toLowerCase()).join("_");
}

function kebabCase(str) {
  return splitWords(str).map((w) => w.toLowerCase()).join("-");
}



function slugify(str) {
  return str
    .normalize("NFD")                  
    .replace(/[\u0300-\u036f]/g, "")   
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")      
    .replace(/[\s_-]+/g, "-")          
    .replace(/^-+|-+$/g, "");          
}

function truncate(str, maxLength, suffix = "…") {
  if (str.length <= maxLength) return str;
  return str.slice(0, Math.max(0, maxLength - suffix.length)).trimEnd() + suffix;
}

function maskString(str, visibleEnd = 4, maskChar = "*") {
  const visible = Math.min(visibleEnd, str.length);
  return maskChar.repeat(str.length - visible) + str.slice(str.length - visible);
}

function escapeHtml(str) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return str.replace(/[&<>"']/g, (ch) => map[ch]);
}



function reverse(str) {
  return Array.from(str).reverse().join(""); 
}

function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === Array.from(clean).reverse().join("");
}

function countWords(str) {
  const trimmed = str.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function countOccurrences(str, substring) {
  if (!substring) return 0;
  return str.split(substring).length - 1;
}


console.log(capitalize("hELLO wORLD"));              
console.log(titleCase("the quick brown fox"));          
console.log(camelCase("hello world-foo_bar"));          
console.log(snakeCase("helloWorld fooBar"));            
console.log(kebabCase("Hello World"));                 
console.log(slugify("  Café au Lait & Rusks! "));       
console.log(truncate("The quick brown fox", 10));       
console.log(maskString("1234567890123456"));            
console.log(escapeHtml('<a href="x">Tom & Jerry</a>'));
console.log(reverse("hello"));                          
console.log(isPalindrome("A man, a plan, a canal: Panama")); 
console.log(countWords("  hello   world  "));           
console.log(countOccurrences("banana", "an"));          
// TODO: Create helper functions for array operations


const unique = (arr) => [...new Set(arr)];

const uniqueBy = (arr, keyFn) => {
  const seen = new Set();
  return arr.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const compact = (arr) => arr.filter(Boolean); // removes 0, "", null, undefined, false, NaN

const flatten = (arr) => arr.flat(Infinity);



function chunk(arr, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError("Chunk size must be a positive integer");
  }
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

const partition = (arr, predicate) =>
  arr.reduce(
    ([pass, fail], item) =>
      predicate(item) ? [[...pass, item], fail] : [pass, [...fail, item]],
    [[], []]
  );

const groupBy = (arr, keyFn) =>
  arr.reduce((groups, item) => {
    const key = keyFn(item);
    (groups[key] ||= []).push(item);
    return groups;
  }, {});

const countBy = (arr, keyFn) =>
  arr.reduce((counts, item) => {
    const key = keyFn(item);
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});



function sortBy(arr, keyFn, direction = "asc") {
  const order = direction === "desc" ? -1 : 1;
  return [...arr].sort((a, b) => {
    const x = keyFn(a);
    const y = keyFn(b);
    if (x < y) return -order;
    if (x > y) return order;
    return 0;
  });
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}



const zip = (...arrays) => {
  const length = Math.min(...arrays.map((a) => a.length));
  return Array.from({ length }, (_, i) => arrays.map((a) => a[i]));
};

const difference = (a, b) => {
  const exclude = new Set(b);
  return a.filter((item) => !exclude.has(item));
};

const intersection = (a, b) => {
  const include = new Set(b);
  return unique(a.filter((item) => include.has(item)));
};



const sum = (arr) => arr.reduce((total, n) => total + n, 0);

const average = (arr) => (arr.length ? sum(arr) / arr.length : null);

function range(start, end, step = 1) {
  if (step === 0) throw new RangeError("Step cannot be 0");
  const result = [];
  for (let n = start; step > 0 ? n < end : n > end; n += step) {
    result.push(n);
  }
  return result;
}

const pluck = (arr, key) => arr.map((item) => item[key]);


const students = [
  { name: "Alice", age: 16, grade: 10 },
  { name: "Bob", age: 15, grade: 9 },
  { name: "Thandi", age: 17, grade: 10 },
];

console.log(unique([1, 2, 2, 3, 1]));                
console.log(compact([0, 1, false, 2, "", 3, null]));
console.log(flatten([1, [2, [3, [4]]]]));             
console.log(chunk([1, 2, 3, 4, 5, 6, 7], 3));       
console.log(partition([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0)); 
console.log(groupBy(students, (s) => s.grade));       
console.log(countBy(students, (s) => s.grade));      
console.log(pluck(sortBy(students, (s) => s.age, "desc"), "name")); 
console.log(zip([1, 2, 3], ["a", "b", "c"]));         
console.log(difference([1, 2, 3, 4], [2, 4]));        
console.log(intersection([1, 2, 3], [2, 3, 4]));      
console.log(sum([1, 2, 3, 4]), average([1, 2, 3, 4])); 
console.log(range(0, 10, 2));                         
console.log(range(5, 0, -2));                         