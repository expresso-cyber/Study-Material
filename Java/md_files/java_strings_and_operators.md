# Java String Methods & Operators Complete Guide

A complete reference covering Java's `String` class methods (including `substring()` and how its indexing works) and all 8 categories of Java operators, explained in simple words with examples.

---

## Part 1: Java `String` Methods

### What is a `String` in Java?
In Java, a **`String`** is an object that represents a sequence of characters (like `"heros"` or `"Hello World"`). Because Java `String` objects are **immutable** (cannot be changed once created), any method that modifies a string actually creates and returns a brand-new `String`.

---

### Deep Dive: How `substring()` Works (vs. `charAt()`)

`substring()` is a built-in instance method of Java's `String` class (`java.lang.String`). It has two overloaded versions:
1. **`str.substring(int beginIndex)`** — Returns a new string starting from `beginIndex` all the way to the end of the string.
2. **`str.substring(int beginIndex, int endIndex)`** — Returns a new string starting from `beginIndex` up to `endIndex - 1`.

#### Why `substring(start, end)` behaves differently from `charAt(index)`
* **`charAt(index)`** points directly at a specific character box.
* **`substring(start, end)`** is **inclusive of `start`** and **exclusive of `end`**, meaning it stops right *before* the `end` index.

Think of `substring` indexes as **dividers between letters** rather than pointing directly at the letters themselves:

```text
Index dividers:  0   1   2   3   4   5   6
Letters:         | h | e | r | o | e | s |
charAt index:      0   1   2   3   4   5
```

#### Side-by-Side Comparison
1. **Odd Length: `"heros"` (`mid = 2`)**
   ```text
   Dividers:  0   1   2   3   4   5
   Letters:   | h | e | r | o | s |
   ```
   * **Using `charAt`:** `str.charAt(2)` grabs the character at index `2` -> `'r'`.
   * **Using `substring`:** `str.substring(2, 3)` (`mid, mid + 1`) slices from divider `2` to divider `3` -> `"r"`. *(Writing `substring(2, 2)` slices from divider `2` to `2` and returns `""`).*

2. **Even Length: `"heroes"` (`mid = 3`)**
   ```text
   Dividers:  0   1   2   3   4   5   6
   Letters:   | h | e | r | o | e | s |
   ```
   * **Using `charAt`:** `str.charAt(2)` (`mid - 1`) + `str.charAt(3)` (`mid`) grabs index `2` and `3` -> `"ro"`.
   * **Using `substring`:** `str.substring(2, 4)` (`mid - 1, mid + 1`) slices from divider `2` to `4`, capturing both `'r'` and `'o'` -> `"ro"`.

#### Complete Example: `FindMiddleChar`
```java
static String FindMiddleChar(String str) {
    if (str == null) {
        return "";
    }
    if (str.length() < 2) {
        return str;
    }
    int mid = str.length() / 2;
    int len = str.length();
    
    return len % 2 == 0 
        ? str.substring(mid - 1, mid + 1) 
        : str.substring(mid, mid + 1);
}
```

---

### All Java `String` Methods (Grouped by Function)

#### 1. Special Extraction & Slicing Methods (Like `substring()`)
Methods designed for slicing, splitting, and extracting pieces of text:

| Method | Simple Definition & Working | Example |
|---|---|---|
| `substring(int beginIndex)` | Cuts out and returns everything from `beginIndex` to the end. | `"heroes".substring(2)` -> `"roes"` |
| `substring(int begin, int end)` | Cuts out characters from `begin` up to `end - 1`. | `"heroes".substring(2, 4)` -> `"ro"` |
| `split(String regex)` | Breaks a string into an array of smaller strings wherever a delimiter matches. | `"a,b,c".split(",")` -> `["a", "b", "c"]` |
| `subSequence(int begin, int end)` | Works identically to `substring(begin, end)` but returns a `CharSequence` instead of a `String`. | `"hello".subSequence(1, 4)` -> `"ell"` |
| `toCharArray()` | Converts the entire string into a `char[]` array so you can loop through or edit characters. | `"hi".toCharArray()` -> `['h', 'i']` |
| `chars()` | Returns an `IntStream` of character ASCII/UTF-16 values for Java Streams. | `"abc".chars().count()` -> `3` |
| `codePoints()` | Returns an `IntStream` of full Unicode code points (handles emojis properly). | `"hi".codePoints()` |
| `lines()` | Splits a multi-line string into a `Stream<String>` of individual lines (Java 11+). | `"a\nb".lines().count()` -> `2` |

#### 2. Inspection & Length
Methods that check the size, emptiness, or individual characters of a string:

| Method | Simple Definition & Working |
|---|---|
| `length()` | Counts and returns the total number of characters in the string. |
| `isEmpty()` | Returns `true` if the string has `0` characters (`length() == 0`). |
| `isBlank()` | Returns `true` if the string is empty or contains only whitespace/spaces (Java 11+). |
| `charAt(int index)` | Picks out and returns the single `char` located at the given index (starts at `0`). |
| `codePointAt(int index)` | Returns the Unicode number of the character at `index`. |
| `codePointBefore(int index)` | Returns the Unicode number of the character right before `index`. |
| `codePointCount(int begin, int end)` | Counts how many Unicode characters exist between `begin` and `end`. |
| `offsetByCodePoints(int index, int codePointOffset)` | Finds the index shifted by a given number of Unicode code points. |

#### 3. Searching & Matching
Methods that find where text lives inside a string or check if a pattern exists:

| Method | Simple Definition & Working |
|---|---|
| `contains(CharSequence s)` | Returns `true` if the string contains the given text anywhere inside it. |
| `indexOf(String str)` / `indexOf(int ch)` | Searches left-to-right and returns the index of the **first** match (or `-1` if not found). |
| `indexOf(String str, int fromIndex)` | Same as `indexOf`, but starts searching from `fromIndex`. |
| `lastIndexOf(String str)` / `lastIndexOf(int ch)` | Searches right-to-left and returns the index of the **last** match (or `-1` if not found). |
| `lastIndexOf(String str, int fromIndex)` | Searches backward starting from `fromIndex`. |
| `startsWith(String prefix)` | Returns `true` if the string begins with `prefix`. |
| `startsWith(String prefix, int toffset)` | Checks if the string starts with `prefix` at the specified `toffset` index. |
| `endsWith(String suffix)` | Returns `true` if the string ends with `suffix`. |
| `matches(String regex)` | Returns `true` if the **entire** string matches the given regular expression. |
| `regionMatches(...)` | Compares a specific slice of one string directly against a slice of another string. |

#### 4. Comparison
Methods that compare two strings for equality or alphabetical order:

| Method | Simple Definition & Working |
|---|---|
| `equals(Object anObject)` | Returns `true` if two strings have the exact same characters (case-sensitive). |
| `equalsIgnoreCase(String anotherString)` | Returns `true` if two strings match regardless of uppercase or lowercase. |
| `compareTo(String anotherString)` | Compares two strings alphabetically (`0` if equal, `< 0` if earlier, `> 0` if later). |
| `compareToIgnoreCase(String str)` | Compares two strings alphabetically while ignoring uppercase/lowercase differences. |
| `contentEquals(CharSequence cs)` | Checks if the `String` has the exact same text as a `StringBuilder` or `StringBuffer`. |

#### 5. Modification & Formatting (Returns a New String)
Methods that transform text and return a brand-new `String`:

| Method | Simple Definition & Working |
|---|---|
| `toLowerCase()` | Converts all letters in the string to lowercase (`"Hi"` -> `"hi"`). |
| `toUpperCase()` | Converts all letters in the string to uppercase (`"Hi"` -> `"HI"`). |
| `trim()` | Removes leading and trailing ASCII spaces (`"  hi  "` -> `"hi"`). |
| `strip()` | Modern Unicode-aware version of `trim()` that removes all types of whitespace (Java 11+). |
| `stripLeading()` | Removes whitespace only from the beginning (left side) of the string (Java 11+). |
| `stripTrailing()` | Removes whitespace only from the end (right side) of the string (Java 11+). |
| `stripIndent()` | Removes accidental common indentation across multi-line text blocks (Java 15+). |
| `replace(char oldChar, char newChar)` | Replaces every occurrence of `oldChar` with `newChar`. |
| `replace(CharSequence target, CharSequence replacement)` | Replaces every exact text match of `target` with `replacement`. |
| `replaceAll(String regex, String replacement)` | Replaces all parts matching a regular expression with `replacement`. |
| `replaceFirst(String regex, String replacement)` | Replaces only the **first** part matching a regular expression. |
| `concat(String str)` | Joins `str` onto the end of the current string (`"Hello ".concat("World")`). |
| `repeat(int count)` | Repeats the string `count` times (`"ha".repeat(3)` -> `"hahaha"`, Java 11+). |
| `indent(int n)` | Adds `n` spaces (if positive) or removes `n` spaces (if negative) on every line (Java 12+). |
| `translateEscapes()` | Turns text escape sequences like `\n` or `\t` into real newlines or tabs (Java 15+). |
| `transform(Function<String, R> f)` | Feeds the string into a custom lambda function and returns whatever that function produces (Java 12+). |

#### 6. Static Methods (Called via `String.methodName(...)`)
Helper methods called directly on the `String` class itself rather than on a string variable:

| Method | Simple Definition & Working |
|---|---|
| `String.valueOf(...)` | Converts numbers, booleans, chars, or objects into their `String` representation (`String.valueOf(123)` -> `"123"`). |
| `String.join(CharSequence delimiter, ...)` | Combines multiple strings into one, placing `delimiter` between each item (`String.join("-", "2026", "12", "12")`). |
| `String.format(String format, Object... args)` | Builds a formatted string using placeholders like `%s` (text) and `%d` (numbers). |
| `String.copyValueOf(char[] data)` | Creates a new `String` containing the characters from a `char` array. |

#### 7. Conversion & Low-Level Helpers
Methods for byte encoding, formatting shortcuts, and JVM memory management:

| Method | Simple Definition & Working |
|---|---|
| `getBytes()` | Converts the string into a `byte[]` array using default or specified character encoding (like UTF-8). |
| `getChars(int srcBegin, int srcEnd, char[] dst, int dstBegin)` | Copies a slice of characters from the string directly into an existing `char[]` array. |
| `formatted(Object... args)` | Instance shortcut for `String.format()` (`"Hi %s".formatted("Roshan")`, Java 15+). |
| `intern()` | Checks Java's String Pool and returns the single shared canonical reference for that string. |
| `describeConstable()` / `resolveConstantDesc(...)` | Low-level JVM helpers used for constant folding in bytecode (Java 12+). |

---

## Part 2: Java Operators

### What is an Operator in Java?
An **operator** is a special symbol (like `+`, `==`, or `&&`) that tells the Java compiler to perform a specific mathematical, logical, or comparison action on one or more values (called **operands**) and produce a result.

Java operators are grouped into **8 main types**:

---

### 1. Arithmetic Operators
**Definition:** Symbols used to perform basic everyday math calculations on numbers.  
**How they work:** They take two numbers, calculate the math result, and return it. *(Note: Dividing two integers in Java drops any decimal remainder).*

| Operator | Name | Example | Result & Working |
|---|---|---|---|
| `+` | Addition | `5 + 3` | `8` (Adds numbers; also joins strings together like `"a" + "b"` -> `"ab"`) |
| `-` | Subtraction | `5 - 3` | `2` (Subtracts the right number from the left number) |
| `*` | Multiplication | `5 * 3` | `15` (Multiplies two numbers) |
| `/` | Division | `5 / 2` | `2` (Divides left by right; integer division drops `.5`) |
| `%` | Modulus (Remainder) | `5 % 2` | `1` (Divides left by right and gives only the leftover remainder) |

---

### 2. Unary Operators
**Definition:** Operators that need only **one operand** (a single variable or value) to work.  
**How they work:** They increase, decrease, flip the sign, or invert the truth value of a single variable.

| Operator | Name | Example | Working in Simple Words |
|---|---|---|---|
| `+` | Unary Plus | `+a` | Marks a value as positive (rarely needed since numbers are positive by default). |
| `-` | Unary Minus | `-a` | Flips the sign of a number (positive becomes negative, negative becomes positive). |
| `++` | Increment | `++a` / `a++` | Adds `1` to `a`. **`++a` (Pre)** adds `1` *before* using the value; **`a++` (Post)** uses the value *first*, then adds `1`. |
| `--` | Decrement | `--a` / `a--` | Subtracts `1` from `a`. **`--a` (Pre)** subtracts `1` *before* using; **`a--` (Post)** uses *first*, then subtracts `1`. |
| `!` | Logical NOT | `!flag` | Flips a `boolean` value (`true` becomes `false`, and `false` becomes `true`). |

---

### 3. Assignment Operators
**Definition:** Operators used to store (assign) a value inside a variable.  
**How they work:** The simple `=` puts the value on the right into the variable on the left. Compound operators (`+=`, `-=`, etc.) perform a math operation on the variable and save the updated result back into that same variable.

| Operator | Example | Equivalent To | Working in Simple Words |
|---|---|---|---|
| `=` | `x = 10` | `x = 10` | Stores `10` inside `x`. |
| `+=` | `x += 5` | `x = x + 5` | Adds `5` to `x` and saves the new total in `x`. |
| `-=` | `x -= 5` | `x = x - 5` | Subtracts `5` from `x` and saves the result in `x`. |
| `*=` | `x *= 5` | `x = x * 5` | Multiplies `x` by `5` and saves the result in `x`. |
| `/=` | `x /= 5` | `x = x / 5` | Divides `x` by `5` and saves the result in `x`. |
| `%=` | `x %= 5` | `x = x % 5` | Calculates `x % 5` and saves the remainder in `x`. |

*(Compound assignment shorthands also exist for bitwise/shift operators: `&=`, `|=`, `^=`, `<<=`, `>>=`, `>>>=`)*

---

### 4. Relational (Comparison) Operators
**Definition:** Operators that compare two values against each other.  
**How they work:** They check the relationship between two values and always return a **`boolean`** (`true` or `false`), making them essential for `if` statements and loops.

| Operator | Name | Example | Working in Simple Words |
|---|---|---|---|
| `==` | Equal to | `a == b` | Returns `true` if `a` and `b` hold the exact same value. |
| `!=` | Not equal to | `a != b` | Returns `true` if `a` and `b` hold different values. |
| `>` | Greater than | `a > b` | Returns `true` if `a` is larger than `b`. |
| `<` | Less than | `a < b` | Returns `true` if `a` is smaller than `b`. |
| `>=` | Greater than or equal to | `a >= b` | Returns `true` if `a` is larger than or equal to `b`. |
| `<=` | Less than or equal to | `a <= b` | Returns `true` if `a` is smaller than or equal to `b`. |

---

### 5. Logical Operators
**Definition:** Operators that combine multiple `true`/`false` conditions into one final decision.  
**How they work:** They evaluate boolean expressions using **short-circuiting**—meaning Java stops checking as soon as the final answer is already guaranteed.

| Operator | Name | Example | Working in Simple Words |
|---|---|---|---|
| `&&` | Logical AND | `a > 0 && b > 0` | Returns `true` **only if both** conditions are `true`. If the left side is `false`, Java skips checking the right side. |
| `\|\|` | Logical OR | `a > 0 \|\| b > 0` | Returns `true` if **at least one** condition is `true`. If the left side is `true`, Java skips checking the right side. |
| `!` | Logical NOT | `!(a > 0)` | Reverses the result (`true` becomes `false`, `false` becomes `true`). |

---

### 6. Ternary (Conditional) Operator
**Definition:** A compact one-line shorthand for an `if-else` statement, and the only Java operator that takes **three operands**.  
**How it works:** It checks a condition first. If the condition is `true`, it picks and returns the first value (before `:`); if `false`, it picks and returns the second value (after `:`).

* **Syntax:** `condition ? valueIfTrue : valueIfFalse`
* **Example:**
  ```java
  String result = (len % 2 == 0) ? "Even" : "Odd";
  ```
  *If `len % 2 == 0` is `true`, `result` becomes `"Even"`; otherwise, it becomes `"Odd"`.*

---

### 7. Bitwise & Shift Operators
**Definition:** Operators that work directly on the individual binary bits (`0`s and `1`s) of integer numbers (`int`, `long`, `short`, `byte`, `char`).  
**How they work:** They compare or shift the binary `0`s and `1`s of numbers bit-by-bit.

| Operator | Name | Working in Simple Words |
|---|---|---|
| `&` | Bitwise AND | Compares each bit pair; sets result bit to `1` **only if both** bits are `1`. |
| `\|` | Bitwise OR | Compares each bit pair; sets result bit to `1` if **at least one** bit is `1`. |
| `^` | Bitwise XOR | Compares each bit pair; sets result bit to `1` **only if the two bits are different**. |
| `~` | Bitwise Complement | Flips every single bit (`0` becomes `1` and `1` becomes `0`). |
| `<<` | Left Shift | Shifts all bits to the left by `n` places, filling empty right spots with `0`s (effectively multiplies by $2^n$). |
| `>>` | Signed Right Shift | Shifts all bits to the right by `n` places while keeping the leftmost sign bit (effectively divides by $2^n$). |
| `>>>` | Unsigned Right Shift | Shifts all bits to the right by `n` places and always fills leftmost spots with `0`s. |

---

### 8. Type Comparison Operator (`instanceof`)
**Definition:** An operator that checks whether an object belongs to a specific class or implements an interface.  
**How it works:** It tests the object at runtime and returns `true` if it matches the specified type (or `false` if it does not or is `null`).

* **Example:**
  ```java
  String str = "heros";
  boolean check = str instanceof String; // returns true
  ```
