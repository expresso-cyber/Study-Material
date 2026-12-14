# Java Methods Practice Problems & Solutions

This document contains clean, beginner-friendly Java solutions for the given practice problems, along with test cases and expected outputs.

---

## 1. Find the Smallest Number Among Three Numbers

**Problem:**  
Write a Java method to find the smallest number among three numbers.

* **Test Data:** `25`, `37`, `29`
* **Expected Output:** `The smallest value is 25.0`

### Java Solution
```java
import java.util.Scanner;

public class Q01_SmallestNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input the first number: ");
        double x = sc.nextDouble();
        System.out.print("Input the second number: ");
        double y = sc.nextDouble();
        System.out.print("Input the third number: ");
        double z = sc.nextDouble();

        System.out.println("The smallest value is " + smallest(x, y, z));
    }

    public static double smallest(double x, double y, double z) {
        return Math.min(Math.min(x, y), z);
    }
}
```

---

## 2. Compute the Average of Three Numbers

**Problem:**  
Write a Java method to compute the average of three numbers.

* **Test Data:** `25`, `45`, `65`
* **Expected Output:** `The average value is 45.0`

### Java Solution
```java
import java.util.Scanner;

public class Q02_AverageNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input the first number: ");
        double x = sc.nextDouble();
        System.out.print("Input the second number: ");
        double y = sc.nextDouble();
        System.out.print("Input the third number: ");
        double z = sc.nextDouble();

        System.out.println("The average value is " + average(x, y, z));
    }

    public static double average(double x, double y, double z) {
        return (x + y + z) / 3.0;
    }
}
```

---

## 3. Display the Middle Character of a String

**Problem:**  
Write a Java method to display the middle character of a string.  
*Note: In standard string indexing, an odd-length string has 1 middle character (e.g., `"350"` -> `'5'`), and an even-length string has 2 middle characters.*

* **Test Data:** `"350"`
* **Expected Output:** `The middle character in the string: 5`

### Java Solution
```java
import java.util.Scanner;

public class Q03_MiddleCharacter {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input a string: ");
        String str = sc.nextLine();

        System.out.println("The middle character in the string: " + middle(str));
    }

    public static String middle(String str) {
        int position;
        int length;
        if (str.length() % 2 == 0) {
            position = str.length() / 2 - 1;
            length = 2;
        } else {
            position = str.length() / 2;
            length = 1;
        }
        return str.substring(position, position + length);
    }
}
```

---

## 4. Count All Vowels in a String

**Problem:**  
Write a Java method to count all vowels in a string.

* **Test Data:** `"w3resource"`
* **Expected Output:** `Number of Vowels in the string: 4`

### Java Solution
```java
import java.util.Scanner;

public class Q04_CountVowels {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input the string: ");
        String str = sc.nextLine();

        System.out.println("Number of Vowels in the string: " + countVowels(str));
    }

    public static int countVowels(String str) {
        int count = 0;
        str = str.toLowerCase();
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
                count++;
            }
        }
        return count;
    }
}
```

---

## 5. Count All Words in a String

**Problem:**  
Write a Java method to count all words in a string.

* **Test Data:** `"The quick brown fox jumps over the lazy dog."`
* **Expected Output:** `Number of words in the string: 9`

### Java Solution
```java
import java.util.Scanner;

public class Q05_CountWords {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input the string: ");
        String str = sc.nextLine();

        System.out.println("Number of words in the string: " + countWords(str));
    }

    public static int countWords(String str) {
        str = str.trim();
        if (str.isEmpty()) {
            return 0;
        }
        String[] words = str.split("\\s+");
        return words.length;
    }
}
```

---

## 6. Compute the Sum of Digits in an Integer

**Problem:**  
Write a Java method to compute the sum of the digits in an integer.

* **Test Data:** `25`
* **Expected Output:** `The sum is 7`

### Java Solution
```java
import java.util.Scanner;

public class Q06_SumOfDigits {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input an integer: ");
        int digits = sc.nextInt();

        System.out.println("The sum is " + sumDigits(digits));
    }

    public static int sumDigits(int n) {
        int sum = 0;
        n = Math.abs(n);
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }
}
```

---

## 9. Check Whether Every Digit of a Given Integer is Even

**Problem:**  
Write a Java method to check whether every digit of a given integer is even. Return `true` if every digit is even, otherwise `false`.

* **Test Data:** `8642`
* **Expected Output:**
  ```text
  Check whether every digit of the said integer is even or not!
  true
  ```

### Java Solution
```java
import java.util.Scanner;

public class Q09_AllDigitsEven {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input an integer: ");
        int n = sc.nextInt();

        System.out.println("Check whether every digit of the said integer is even or not!");
        System.out.println(areAllDigitsEven(n));
    }

    public static boolean areAllDigitsEven(int n) {
        n = Math.abs(n);
        if (n == 0) {
            return true;
        }
        while (n > 0) {
            int digit = n % 10;
            if (digit % 2 != 0) {
                return false;
            }
            n /= 10;
        }
        return true;
    }
}
```

---

## 10. Check Whether All Characters in a String are Vowels

**Problem:**  
Write a Java method that checks whether all the characters in a given string are vowels (`a, e, i, o, u`) or not. Return `true` if each character of the string is a vowel, otherwise return `false`.

* **Test Data:** `"AIEEE"`
* **Expected Output:**
  ```text
  Check all the characters of the said string are vowels or not!
  true
  ```

### Java Solution
```java
import java.util.Scanner;

public class Q10_AllCharactersVowels {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Input a string: ");
        String str = sc.nextLine();

        System.out.println("Check all the characters of the said string are vowels or not!");
        System.out.println(areAllVowels(str));
    }

    public static boolean areAllVowels(String str) {
        if (str.isEmpty()) {
            return false;
        }
        String vowels = "aeiouAEIOU";
        for (int i = 0; i < str.length(); i++) {
            if (vowels.indexOf(str.charAt(i)) == -1) {
                return false;
            }
        }
        return true;
    }
}
```
