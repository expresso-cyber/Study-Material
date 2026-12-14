# Prime Number Checker in Java

## 1. The Concept in Simple Words
A **prime number** is a whole number greater than 1 that can only be divided evenly by **1** and **itself**. Think of it like an indivisible brick that cannot be split into equal smaller piles.

* **Innocent until proven guilty:** The program starts by assuming the user's number **is prime** (`isPrime = true`).
* **The search for proof:** It tests every number `i` from `2` up to `n - 1` to see if any number divides `n` with zero remainder (`n % i == 0`).
* **Guilty on the first match:** The moment it finds even one number that divides `n` evenly, it changes the assumption to **not prime** (`isPrime = false`) and immediately stops searching (`break`).
* **Special rules:** Numbers `0` and below are rejected as invalid, and the number `1` is marked as not prime by definition.

---

## 2. Step-by-Step Pseudocode

```text
START
    ASK user to enter a number and STORE it in n
    SET isPrime to TRUE

    IF n equals 1 THEN
        SET isPrime to FALSE
    END IF

    IF n is less than or equal to 0 THEN
        PRINT "enter number greater then 0"
    ELSE
        FOR each number i starting from 2 up to n - 1 DO
            IF n divided by i leaves a remainder of 0 THEN
                SET isPrime to FALSE
                EXIT the loop immediately
            END IF
        END FOR

        IF isPrime is TRUE THEN
            PRINT n + " is prime number."
        ELSE
            PRINT n + " is not prime number."
        END IF
    END IF
END
```

---

## 3. Final Java Implementation

```java
package loops_questions;

import java.util.Scanner;

public class Q05_CheckNumberIsPrimeOrNot {
    public static void main(String[] args) {
        // Write a Java program to check whether the given number by the user is a prime number or not.
        // Prime Numbers: 2, 3, 5, 7, 11, 13, 17, 19, 23, and 29 are all prime
        // Not Prime (Composite): 4, 6, 8, 9, 10, and 15 are not prime.

        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number: ");
        int n = sc.nextInt();
        boolean isPrime = true;

        if (n == 1) {
            isPrime = false;
        }

        if (n <= 0) {
            System.out.println("enter number greater then 0");
        } else {
            for (int i = 2; i < n; i++) {
                if (n % i == 0) {
                    isPrime = false;
                    break;
                }
            }
            // Checking if the number is prime or not.
            if (isPrime) {
                System.out.println(n + " is prime number.");
            } else {
                System.out.println(n + " is not prime number.");
            }
        }
    }
}
```
