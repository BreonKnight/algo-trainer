import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const zAlgorithmPattern: AlgorithmPattern = {
  title: "Z Algorithm",
  description:
    "A linear time pattern matching algorithm that utilizes the Z array (which stores the length of the longest substring starting from the current position that is also a prefix of the string).",
  timeComplexity: "O(n + m)",
  spaceComplexity: "O(n + m)",
  pseudocode: `// z[i] = length of the longest substring starting at i that matches a prefix of s
// [left, right] is the rightmost window known to match a prefix; z[0] stays 0
CALCULATE-Z-ARRAY(s)
    n ← length(s)
    z[0..n-1] ← 0
    left ← 0
    right ← 0
    for i ← 1 to n - 1
        if i > right                              // outside the window: compare from scratch
            left ← i
            right ← i
            while right < n and s[right] = s[right - left]
                right ← right + 1
            z[i] ← right - left
            right ← right - 1
        else
            k ← i - left                          // mirror of i inside the prefix
            if z[k] < right - i + 1
                z[i] ← z[k]                       // the match ends inside the window
            else
                left ← i                          // the match may run past right: extend it
                while right < n and s[right] = s[right - left]
                    right ← right + 1
                z[i] ← right - left
                right ← right - 1
    return z

Z-ALGORITHM(text, pattern)
    if pattern is empty
        return [0, 1, ..., length(text)]          // the empty pattern matches everywhere
    concat ← pattern + [NIL] + text               // NIL equals no character, so no match crosses it
    z ← CALCULATE-Z-ARRAY(concat)
    m ← length(pattern)
    matches ← empty list
    for i ← m + 1 to length(concat) - 1
        if z[i] = m
            append i - m - 1 to matches           // index in text
    return matches
`,
  keySteps: [
    "Join the pattern, a separator that equals no character, and the text into one sequence",
    "Compute the z array, keeping a window [left, right] that matches a prefix",
    "Inside the window, copy z from the mirror position when that match ends before right",
    "Otherwise compare characters past right and move the window",
    "Every i with z[i] equal to the pattern length is a match at text index i - m - 1",
  ],
  procedures: {
    "CALCULATE-Z-ARRAY": "calculate_z_array",
    "Z-ALGORITHM": "z_algorithm",
  },
  example: `z_algorithm("baabaa", "aab") -> [1]

  concat = "aab" + separator + "baabaa", drawn here with "$" for the separator
  z[i] = length of the longest match between concat[i:] and the start of concat

  index:  0  1  2  3  4  5  6  7  8  9
  char:   a  a  b  $  b  a  a  b  a  a
  z:      0  1  0  0  0  3  1  0  2  1

  z[5] = 3 = len("aab"), so the pattern starts at concat index 5.
  In the text that is 5 - len("aab") - 1 = 1: "baabaa"[1:4] == "aab"
  The code uses None as the separator: it equals no character, so no z value
  can run past the pattern, even when the text itself contains "$".

calculate_z_array("aab$baabaa") -> [0, 1, 0, 0, 0, 3, 1, 0, 2, 1]
z_algorithm("aaaa", "aa") -> [0, 1, 2]  (overlapping matches are all reported)
z_algorithm("a$a", "a") -> [0, 2]
z_algorithm("abc", "") -> [0, 1, 2, 3]  (the empty pattern matches at every index)
`,
  implementation: `def calculate_z_array(s):
    n = len(s)
    z = [0] * n
    
    # [left,right] make a window which matches 
    # with prefix of s
    left = right = 0
    
    for i in range(1, n):
        if i > right:
            # If outside Z-box, compute traditionally
            left = right = i
            while right < n and s[right] == s[right-left]:
                right += 1
            z[i] = right - left
            right -= 1
        else:
            # If inside Z-box
            k = i - left
            
            # If value does not stretch till right boundary
            if z[k] < right - i + 1:
                z[i] = z[k]
            else:
                # Try to find more matches
                left = i
                while right < n and s[right] == s[right-left]:
                    right += 1
                z[i] = right - left
                right -= 1
    
    return z

def z_algorithm(text, pattern):
    # Concatenate pattern and text with a special character
    if not pattern:
        return list(range(len(text) + 1))
    # None is the separator: it can never equal a character, so no Z value
    # runs past the pattern, even when the text contains "$"
    concat = list(pattern) + [None] + list(text)
    n = len(concat)
    
    # Calculate Z array
    z = calculate_z_array(concat)
    
    # Find matches
    matches = []
    pattern_length = len(pattern)
    
    for i in range(pattern_length + 1, n):
        if z[i] == pattern_length:
            matches.append(i - pattern_length - 1)
    
    return matches`,
  category: "String",
};
