import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stringOperationsPattern: AlgorithmPattern = {
  title: "String Operations",
  category: "String",
  description:
    "Common string manipulation operations including concatenation, substring, and character manipulation.",
  timeComplexity:
    "O(1) for indexing and len; O(n) for slicing, concatenation, comparison, find, replace, split, join, strip and case conversion",
  spaceComplexity: "O(n) for operations that create new strings",
  pseudocode: `// Each line builds a new string; strings are immutable, so s itself never changes
STRING-OPERATIONS()
    str1 ← "Hello"
    str2 ← "World"
    concatenated ← str1 + " " + str2          // "Hello World"
    s ← "Hello World"
    substring ← s[0..4]                       // characters 0 through 4: "Hello"
    char ← s[0]                               // "H"
    length ← LENGTH(s)                        // 11
    is_equal ← (str1 = str2)                  // false
    index ← position of "World" in s          // 6, or -1 when absent
    replaced ← s with "World" replaced by "Universe"
    parts ← s split at " "                    // ["Hello", "World"]
    joined ← parts joined with "-"            // "Hello-World"
    trimmed ← "  Hello  " without outer spaces
    upper ← s in upper case
    lower ← s in lower case
`,
  example: `str1 = "Hello"
str2 = "World"
s = "Hello World"
str(str1 + " " + str2) -> "Hello World"
str(s[0:5]) -> "Hello"  (slice end is exclusive)
str(s[-1]) -> "d"
len(s) -> 11
bool(str1 == str2) -> False
s.find("World") -> 6
s.find("Mars") -> -1
s.replace("World", "Universe") -> "Hello Universe"
parts = s.split(" ")
list(parts) -> ["Hello", "World"]
sep = "-"
sep.join(parts) -> "Hello-World"
padded = "  Hello  "
padded.strip() -> "Hello"
s.upper() -> "HELLO WORLD"
s.lower() -> "hello world"
str(s) -> "Hello World"
  s is unchanged: every operation above returned a new string.
`,
  implementation: `# Common string operations
def string_operations():
    # Concatenation
    str1 = "Hello"
    str2 = "World"
    concatenated = str1 + " " + str2  # "Hello World"
    
    # Substring (slicing)
    str = "Hello World"
    substring = str[0:5]  # "Hello"
    
    # Character access
    char = str[0]  # "H"
    
    # String length
    length = len(str)  # 11
    
    # String comparison
    is_equal = str1 == str2  # False
    
    # String search
    index = str.find("World")  # 6
    
    # String replace
    replaced = str.replace("World", "Universe")  # "Hello Universe"
    
    # String split
    parts = str.split(" ")  # ["Hello", "World"]
    
    # String join
    joined = "-".join(parts)  # "Hello-World"
    
    # String strip (trim)
    trimmed = "  Hello  ".strip()  # "Hello"
    
    # String case conversion
    upper = str.upper()  # "HELLO WORLD"
    lower = str.lower()  # "hello world"`,
  keySteps: [
    "Concatenate with + and slice with s[start:end], where end is exclusive",
    "Read one character by index and the length with len",
    "Search with find, which returns the first index or -1",
    "Use replace, split and join to rebuild strings",
    "Strip outer whitespace and change case with strip, upper and lower",
    "Every operation returns a new string because strings are immutable",
  ],
  procedures: {
    "STRING-OPERATIONS": "string_operations",
  },
};
