# Java If / Conditional Exercises — 40 Questions

A structured practice set for `if`, `if-else`, `else-if`, Boolean conditions, comparisons, and decision tables.

> **How to use the copy blocks:** each exercise has a complete, copy-ready prompt inside a fenced text block. On GitHub, use the code block’s **Copy** control to copy the question. The notes below each prompt clarify requirements and testing; they are not a solution.

## Contents

- [Package 1 — Questions 1–10](#package-1-questions-1-10)
  - [1. Find the larger of two numbers](#q01-find-the-larger-of-two-numbers)
  - [2. Find the largest of three numbers](#q02-find-the-largest-of-three-numbers)
  - [3. Classify a number as negative, positive, or zero](#q03-classify-a-number-as-negative-positive-or-zero)
  - [4. Check divisibility by both 5 and 11](#q04-check-divisibility-by-both-5-and-11)
  - [5. Check whether an integer is even or odd](#q05-check-whether-an-integer-is-even-or-odd)
  - [6. Determine whether a year is a leap year](#q06-determine-whether-a-year-is-a-leap-year)
  - [7. Check whether a character is an alphabetic letter](#q07-check-whether-a-character-is-an-alphabetic-letter)
  - [8. Identify a vowel or consonant](#q08-identify-a-vowel-or-consonant)
  - [9. Classify a character as letter, digit, or special character](#q09-classify-a-character-as-letter-digit-or-special-character)
  - [10. Check uppercase or lowercase alphabet](#q10-check-uppercase-or-lowercase-alphabet)
- [Package 2 — Questions 11–20](#package-2-questions-11-20)
  - [11. Convert a week number to a weekday name](#q11-convert-a-week-number-to-a-weekday-name)
  - [12. Convert a month number to a month name](#q12-convert-a-month-number-to-a-month-name)
  - [13. Count currency notes for an amount](#q13-count-currency-notes-for-an-amount)
  - [14. Validate a triangle using its angles](#q14-validate-a-triangle-using-its-angles)
  - [15. Validate a triangle using its side lengths](#q15-validate-a-triangle-using-its-side-lengths)
  - [16. Classify a triangle by its sides](#q16-classify-a-triangle-by-its-sides)
  - [17. Find the roots of a quadratic equation](#q17-find-the-roots-of-a-quadratic-equation)
  - [18. Calculate profit or loss](#q18-calculate-profit-or-loss)
  - [19. Calculate percentage and grade for five subjects](#q19-calculate-percentage-and-grade-for-five-subjects)
  - [20. Calculate gross salary using basic salary slabs](#q20-calculate-gross-salary-using-basic-salary-slabs)
- [Package 3 — Questions 21–30](#package-3-questions-21-30)
  - [21. Calculate an electricity bill with progressive slabs](#q21-calculate-an-electricity-bill-with-progressive-slabs)
  - [22. Apply a quantity-based purchase discount](#q22-apply-a-quantity-based-purchase-discount)
  - [23. Award a service bonus based on employment years](#q23-award-a-service-bonus-based-on-employment-years)
  - [24. Calculate gross salary using an alternative HRA/DA rule](#q24-calculate-gross-salary-using-an-alternative-hra-da-rule)
  - [25. Assign a student division from five subject marks](#q25-assign-a-student-division-from-five-subject-marks)
  - [26. Check whether a driver qualifies for insurance](#q26-check-whether-a-driver-qualifies-for-insurance)
  - [27. Calculate salary from gender, service, and qualification](#q27-calculate-salary-from-gender-service-and-qualification)
  - [28. Reverse a five-digit number and compare it to the original](#q28-reverse-a-five-digit-number-and-compare-it-to-the-original)
  - [29. Find the youngest of three people](#q29-find-the-youngest-of-three-people)
  - [30. Validate a triangle by the sum of its angles](#q30-validate-a-triangle-by-the-sum-of-its-angles)
- [Package 4 — Questions 31–40](#package-4-questions-31-40)
  - [31. Calculate the absolute value of a number](#q31-calculate-the-absolute-value-of-a-number)
  - [32. Compare a rectangle’s area with its perimeter](#q32-compare-a-rectangle-s-area-with-its-perimeter)
  - [33. Assign a steel grade from three quality conditions](#q33-assign-a-steel-grade-from-three-quality-conditions)
  - [34. Calculate a library late-return fine](#q34-calculate-a-library-late-return-fine)
  - [35. Classify worker efficiency from completion time](#q35-classify-worker-efficiency-from-completion-time)
  - [36. Check whether three numbers are all equal](#q36-check-whether-three-numbers-are-all-equal)
  - [37. Count the digits in a positive integer](#q37-count-the-digits-in-a-positive-integer)
  - [38. Determine whether three values are increasing or decreasing](#q38-determine-whether-three-values-are-increasing-or-decreasing)
  - [39. Build a simple calculator](#q39-build-a-simple-calculator)
  - [40. Check whether an integer is a multiple of five](#q40-check-whether-an-integer-is-a-multiple-of-five)

**Topic reference:** [https://www.tutorjoes.in/java_programming_tutorial/if_exercise_programs_in_java](https://www.tutorjoes.in/java_programming_tutorial/if_exercise_programs_in_java)

This is a learning-friendly rewrite of the exercise topics, not a verbatim reproduction of the source page. Requirement clarifications and sample tests have been added to make the tasks easier to implement and verify.

## General instructions

- Use Java and keep each solution in its own class with a matching filename.
- Read input from the user unless the prompt says otherwise.
- Use the control structure specified in the question; do not replace loop-focused exercises with a shortcut.
- Print understandable labels and handle the edge cases listed in the exercise.
- Unless your instructor requests solutions in this document, put your Java code in the matching `.java` files in IntelliJ IDEA.

## Package 1 — Questions 1–10

**Suggested IntelliJ package:** `if_else_ladder_questions.package1`

<a id="q01-find-the-larger-of-two-numbers"></a>
### 1. Find the larger of two numbers

**Concepts:** Comparison and if-else

**Task details**

Read two numeric values and display the one with the greater value. If the values match, report that they are equal instead of incorrectly naming one as larger.

**Requirements and checks**

Accept two numbers. Compare them using conditional statements. Print a clear result for first-greater, second-greater, and equal cases.

**Sample test(s)**

```text
Input: 14 and 9 → Output: 14 is greater.
Input: 6 and 6 → Output: Both numbers are equal.
```

**Copy-ready question**

```text
Write a Java program that reads two numbers and reports which is greater. If both numbers have the same value, print an equality message. Use if/else logic and test all three outcomes: first number greater, second number greater, and both equal.
```

---

<a id="q02-find-the-largest-of-three-numbers"></a>
### 2. Find the largest of three numbers

**Concepts:** Multiple conditions

**Task details**

Read three numbers and identify the largest. Your comparisons must also work when two or all three values are equal.

**Requirements and checks**

Take three inputs. Compare all three values and print the maximum value. Define how ties should be reported.

**Sample test(s)**

```text
Input: 12, 48, 31 → Output: Largest number: 48.
Input: 7, 7, 3 → Output: Largest number: 7.
```

**Copy-ready question**

```text
Write a Java program that accepts three numbers from the user and finds the largest value. Handle cases where the largest value is shared by two or three inputs. Display the result clearly and test different input orders.
```

---

<a id="q03-classify-a-number-as-negative-positive-or-zero"></a>
### 3. Classify a number as negative, positive, or zero

**Concepts:** Three-way decision

**Task details**

Read one integer or decimal value and classify its sign. Zero must be treated as its own result.

**Requirements and checks**

Use conditional statements to distinguish values above zero, below zero, and exactly zero.

**Sample test(s)**

```text
Input: 35 → Output: Number is positive.
Input: -4 → Output: Number is negative.
Input: 0 → Output: Number is zero.
```

**Copy-ready question**

```text
Write a Java program that reads a number and prints whether it is positive, negative, or zero. Make sure zero is not mistakenly classified as positive or negative. Test one positive, one negative, and zero.
```

---

<a id="q04-check-divisibility-by-both-5-and-11"></a>
### 4. Check divisibility by both 5 and 11

**Concepts:** Remainder operator and logical AND

**Task details**

Read an integer and decide whether it can be divided evenly by both 5 and 11. The number must satisfy both conditions, not just one.

**Requirements and checks**

Use the modulo operator (%) to check both remainders. Print a yes/no result.

**Sample test(s)**

```text
Input: 55 → Output: Divisible by both 5 and 11.
Input: 25 → Output: Not divisible by both 5 and 11.
```

**Copy-ready question**

```text
Write a Java program that reads an integer and checks whether it is divisible by both 5 and 11. Use the remainder operator and a logical AND condition. Test a number divisible by both, a number divisible by only one, and a number divisible by neither.
```

---

<a id="q05-check-whether-an-integer-is-even-or-odd"></a>
### 5. Check whether an integer is even or odd

**Concepts:** Modulo operator

**Task details**

Read an integer and classify it as even or odd. Negative integers should work as well.

**Requirements and checks**

Use the remainder after division by 2 to make the decision.

**Sample test(s)**

```text
Input: 18 → Output: Even.
Input: 7 → Output: Odd.
Input: -6 → Output: Even.
```

**Copy-ready question**

```text
Write a Java program that reads an integer and determines whether it is even or odd. Use the modulo operator rather than manually counting. Test positive, negative, and zero values.
```

---

<a id="q06-determine-whether-a-year-is-a-leap-year"></a>
### 6. Determine whether a year is a leap year

**Concepts:** Compound Boolean conditions

**Task details**

Read a year and apply the Gregorian leap-year rule: a year divisible by 400 is a leap year; otherwise, a year divisible by 100 is not; otherwise, a year divisible by 4 is a leap year.

**Requirements and checks**

Check the conditions in a correct order and print whether the year is a leap year.

**Sample test(s)**

```text
Input: 2024 → Output: Leap year.
Input: 1900 → Output: Not a leap year.
Input: 2000 → Output: Leap year.
```

**Copy-ready question**

```text
Write a Java program that accepts a year and determines whether it is a leap year under the Gregorian calendar rule. Account for century years and years divisible by 400. Test 2024, 1900, and 2000.
```

---

<a id="q07-check-whether-a-character-is-an-alphabetic-letter"></a>
### 7. Check whether a character is an alphabetic letter

**Concepts:** Character comparisons

**Task details**

Read one character and identify whether it is an English alphabet letter (A–Z or a–z). Digits and punctuation are not letters.

**Requirements and checks**

Use character comparisons or Character.isLetter with the expected ASCII-English scope stated clearly.

**Sample test(s)**

```text
Input: G → Output: Alphabet.
Input: 4 → Output: Not an alphabet.
```

**Copy-ready question**

```text
Write a Java program that reads a single character and reports whether it is an English alphabet letter. Test an uppercase letter, a lowercase letter, a digit, and a punctuation mark.
```

---

<a id="q08-identify-a-vowel-or-consonant"></a>
### 8. Identify a vowel or consonant

**Concepts:** Nested or combined conditions

**Task details**

Read one alphabetic character and determine whether it is a vowel (a, e, i, o, u) or a consonant. Handle uppercase and lowercase input.

**Requirements and checks**

Reject or report non-letter input separately. Normalize case or compare both cases.

**Sample test(s)**

```text
Input: e → Output: Vowel.
Input: Z → Output: Consonant.
Input: 8 → Output: Invalid alphabet input.
```

**Copy-ready question**

```text
Write a Java program that accepts one character and classifies it as a vowel or consonant, without treating digits or punctuation as letters. Both uppercase and lowercase vowels should be recognized.
```

---

<a id="q09-classify-a-character-as-letter-digit-or-special-character"></a>
### 9. Classify a character as letter, digit, or special character

**Concepts:** Multi-branch conditions

**Task details**

Read one character and place it into exactly one category: alphabetic letter, numeric digit, or special character.

**Requirements and checks**

Check categories in a clear order and display the selected category.

**Sample test(s)**

```text
Input: m → Output: Alphabet.
Input: 8 → Output: Digit.
Input: @ → Output: Special character.
```

**Copy-ready question**

```text
Write a Java program that reads one character and classifies it as an alphabetic letter, a digit, or a special character. Test examples from all three categories.
```

---

<a id="q10-check-uppercase-or-lowercase-alphabet"></a>
### 10. Check uppercase or lowercase alphabet

**Concepts:** Character case

**Task details**

Read one character and determine whether an English letter is uppercase or lowercase. Non-letter input should be reported separately.

**Requirements and checks**

Use character range checks or Character.isUpperCase and Character.isLowerCase.

**Sample test(s)**

```text
Input: R → Output: Uppercase letter.
Input: r → Output: Lowercase letter.
Input: 9 → Output: Not an alphabet.
```

**Copy-ready question**

```text
Write a Java program that accepts one character and identifies an uppercase or lowercase English alphabet letter. If the character is not a letter, print an appropriate message.
```

---

## Package 2 — Questions 11–20

**Suggested IntelliJ package:** `if_else_ladder_questions.package2`

<a id="q11-convert-a-week-number-to-a-weekday-name"></a>
### 11. Convert a week number to a weekday name

**Concepts:** Selection by integer value

**Task details**

Read a number from 1 to 7 and display the corresponding weekday. Use a consistent convention: 1 = Monday and 7 = Sunday.

**Requirements and checks**

Handle all valid numbers and show an invalid-input message outside the range 1–7.

**Sample test(s)**

```text
Input: 1 → Output: Monday.
Input: 7 → Output: Sunday.
Input: 9 → Output: Invalid week number.
```

**Copy-ready question**

```text
Write a Java program that accepts an integer from 1 through 7 and prints the corresponding weekday name, using 1 for Monday and 7 for Sunday. For values outside the range, display an invalid-input message.
```

---

<a id="q12-convert-a-month-number-to-a-month-name"></a>
### 12. Convert a month number to a month name

**Concepts:** Multi-branch selection

**Task details**

Read a month number from 1 to 12 and print its name. Invalid month numbers should not be mapped to a real month.

**Requirements and checks**

Use if/else-if or switch. The exercise is about selection logic, so avoid using an array lookup as the only solution.

**Sample test(s)**

```text
Input: 3 → Output: March.
Input: 12 → Output: December.
Input: 0 → Output: Invalid month number.
```

**Copy-ready question**

```text
Write a Java program that reads an integer from 1 to 12 and prints the matching month name. If the value is outside that range, report that the month number is invalid.
```

---

<a id="q13-count-currency-notes-for-an-amount"></a>
### 13. Count currency notes for an amount

**Concepts:** Greedy breakdown and conditions

**Task details**

Read a non-negative whole amount and calculate how many notes of each supported denomination are needed. State which denominations your program supports.

**Requirements and checks**

Use integer division and remainder in descending denomination order. Do not count a denomination that is not in the supported list.

**Sample test(s)**

```text
Example using denominations ₹500, ₹200, ₹100, ₹50, ₹20, ₹10: Input ₹880 → 1×₹500, 1×₹200, 1×₹100, 1×₹50, 1×₹20, 1×₹10.
```

**Copy-ready question**

```text
Write a Java program that accepts a non-negative whole amount and displays the count of each currency-note denomination needed to represent it. Use integer division and remainder, list the denominations supported by your solution, and show a clear breakdown.
```

---

<a id="q14-validate-a-triangle-using-its-angles"></a>
### 14. Validate a triangle using its angles

**Concepts:** Sum and range checks

**Task details**

Read three angle values. A valid triangle has three positive interior angles whose sum is exactly 180 degrees.

**Requirements and checks**

Check that each angle is greater than zero and that the sum is 180.

**Sample test(s)**

```text
Input: 60, 60, 60 → Output: Valid triangle.
Input: 90, 60, 40 → Output: Invalid triangle.
```

**Copy-ready question**

```text
Write a Java program that reads three interior angles and decides whether they can form a triangle. All three angles must be positive and their sum must equal 180 degrees. Test valid and invalid combinations.
```

---

<a id="q15-validate-a-triangle-using-its-side-lengths"></a>
### 15. Validate a triangle using its side lengths

**Concepts:** Triangle inequality

**Task details**

Read three side lengths and check whether they can form a triangle. Each side must be positive, and the sum of any two sides must be greater than the third.

**Requirements and checks**

Check all three triangle inequalities instead of checking only one pair.

**Sample test(s)**

```text
Input: 3, 4, 5 → Output: Valid triangle.
Input: 1, 2, 3 → Output: Invalid triangle.
```

**Copy-ready question**

```text
Write a Java program that accepts three side lengths and determines whether they form a valid triangle. Each side must be positive, and every pair of sides must have a sum greater than the remaining side.
```

---

<a id="q16-classify-a-triangle-by-its-sides"></a>
### 16. Classify a triangle by its sides

**Concepts:** Multiple mutually exclusive outcomes

**Task details**

After reading three valid side lengths, classify the triangle as equilateral (all sides equal), isosceles (exactly two equal), or scalene (all different). Invalid sides should not receive a triangle type.

**Requirements and checks**

Validate the triangle first, then classify it by side equality.

**Sample test(s)**

```text
Input: 5, 5, 5 → Output: Equilateral.
Input: 5, 5, 8 → Output: Isosceles.
Input: 4, 5, 6 → Output: Scalene.
```

**Copy-ready question**

```text
Write a Java program that reads three side lengths, verifies that they form a valid triangle, and then classifies the triangle as equilateral, isosceles, or scalene according to the equality of its sides.
```

---

<a id="q17-find-the-roots-of-a-quadratic-equation"></a>
### 17. Find the roots of a quadratic equation

**Concepts:** Discriminant and mathematical cases

**Task details**

Read coefficients a, b, and c for ax² + bx + c = 0. Handle a = 0 separately because it is not a quadratic equation. Use the discriminant to identify two distinct real roots, one repeated real root, or complex roots.

**Requirements and checks**

Compute D = b² − 4ac. For D > 0 calculate two real roots; D = 0 gives one repeated real root; D < 0 gives a complex pair (or clearly report that no real roots exist if limiting the exercise to real roots).

**Sample test(s)**

```text
Input: a=1, b=-3, c=2 → Output: Roots 2 and 1.
Input: a=1, b=2, c=1 → Output: Repeated root -1.
```

**Copy-ready question**

```text
Write a Java program to solve ax^2 + bx + c = 0. Read a, b, and c; reject a = 0 as a non-quadratic case; calculate the discriminant; and display the appropriate roots for positive, zero, and negative discriminants. State whether your program displays complex roots or only real roots.
```

---

<a id="q18-calculate-profit-or-loss"></a>
### 18. Calculate profit or loss

**Concepts:** Arithmetic and comparisons

**Task details**

Read cost price and selling price. Report profit, loss, or no profit/no loss and calculate the amount of difference.

**Requirements and checks**

Assume prices are non-negative. Profit = selling price − cost price; loss = cost price − selling price.

**Sample test(s)**

```text
Cost ₹500, selling ₹650 → Profit ₹150.
Cost ₹500, selling ₹450 → Loss ₹50.
Both ₹500 → No profit, no loss.
```

**Copy-ready question**

```text
Write a Java program that reads an item’s cost price and selling price and determines whether the transaction results in profit, loss, or neither. Calculate and display the difference amount.
```

---

<a id="q19-calculate-percentage-and-grade-for-five-subjects"></a>
### 19. Calculate percentage and grade for five subjects

**Concepts:** Percentage calculation and else-if ladder

**Task details**

Read marks for Physics, Chemistry, Biology, Mathematics, and Computer. Assume each subject is out of 100, calculate the total and percentage, then assign a grade using the specified thresholds.

**Requirements and checks**

Grade A: percentage ≥ 90; B: ≥ 80 and < 90; C: ≥ 70 and < 80; D: ≥ 60 and < 70; E: ≥ 40 and < 60; F: < 40. Reject marks outside 0–100.

**Sample test(s)**

```text
Marks 92, 85, 78, 66, 59 → total 380/500 = 76% → Grade C.
```

**Copy-ready question**

```text
Write a Java program that reads marks for five subjects—Physics, Chemistry, Biology, Mathematics, and Computer—where each subject is out of 100. Calculate the total and percentage, then assign A for 90% or above, B for 80–below 90, C for 70–below 80, D for 60–below 70, E for 40–below 60, and F below 40. Validate each mark.
```

---

<a id="q20-calculate-gross-salary-using-basic-salary-slabs"></a>
### 20. Calculate gross salary using basic salary slabs

**Concepts:** Percentage calculations and branches

**Task details**

Read an employee’s basic salary and calculate HRA, DA, and gross salary using the specified bands. Gross salary is basic salary + HRA + DA.

**Requirements and checks**

Basic ≤ ₹10,000: HRA 20%, DA 80%. Basic ≤ ₹20,000 (and above ₹10,000): HRA 25%, DA 90%. Basic > ₹20,000: HRA 30%, DA 95%.

**Sample test(s)**

```text
Basic salary ₹8,000 → HRA ₹1,600; DA ₹6,400; gross salary ₹16,000.
```

**Copy-ready question**

```text
Write a Java program that accepts an employee’s basic salary and calculates HRA, DA, and gross salary. Apply these rules: basic salary up to ₹10,000 gives HRA 20% and DA 80%; above ₹10,000 and up to ₹20,000 gives HRA 25% and DA 90%; above ₹20,000 gives HRA 30% and DA 95%. Gross salary is basic + HRA + DA.
```

---

## Package 3 — Questions 21–30

**Suggested IntelliJ package:** `if_else_ladder_questions.package3`

<a id="q21-calculate-an-electricity-bill-with-progressive-slabs"></a>
### 21. Calculate an electricity bill with progressive slabs

**Concepts:** Slab calculations and surcharge

**Task details**

Read the number of electricity units used. Calculate the charge progressively: first 50 units at ₹0.50/unit, next 150 at ₹0.75/unit, next 250 at ₹1.20/unit, and any units beyond 450 at ₹1.50/unit. Add a 20% surcharge to the calculated usage charge.

**Requirements and checks**

Treat each rate as applying only to units in its slab. Reject negative units. Display the base charge, surcharge, and final bill. **Interpretation note:** the source wording says “units above 250” after listing the “next 250” units, which can be read inconsistently. This version interprets the rates as cumulative progressive slabs (1–50, 51–200, 201–450, then above 450). Confirm with your instructor if your class expects a different interpretation.

**Sample test(s)**

```text
For 40 units: base charge ₹20.00; surcharge ₹4.00; total ₹24.00.
```

**Copy-ready question**

```text
Write a Java program to calculate an electricity bill from units consumed. Apply progressive rates: first 50 units at ₹0.50 per unit, next 150 at ₹0.75, next 250 at ₹1.20, and units above 450 at ₹1.50. Add a surcharge equal to 20% of the base bill. Display base charge, surcharge, and final amount.
```

---

<a id="q22-apply-a-quantity-based-purchase-discount"></a>
### 22. Apply a quantity-based purchase discount

**Concepts:** Conditional discount and totals

**Task details**

Read quantity purchased and price per item. Calculate the subtotal. If quantity is greater than 100, reduce the subtotal by 10%; otherwise charge the full subtotal.

**Requirements and checks**

Use a strict greater-than comparison: quantity 100 does not qualify, but 101 does.

**Sample test(s)**

```text
Quantity 120 at ₹25 each → subtotal ₹3,000, discount ₹300, final ₹2,700.
Quantity 100 at ₹25 each → final ₹2,500.
```

**Copy-ready question**

```text
Write a Java program that accepts the quantity of an item and its price per unit. Calculate subtotal = quantity × unit price. Apply a 10% discount only when the quantity is greater than 100, then display the subtotal, discount, and final expenses.
```

---

<a id="q23-award-a-service-bonus-based-on-employment-years"></a>
### 23. Award a service bonus based on employment years

**Concepts:** Year difference and conditional bonus

**Task details**

Read the current year and the year the employee joined. Calculate completed years of service. Give a bonus of ₹2,500 only when service is greater than three years.

**Requirements and checks**

If service is three years or less, report that no bonus is awarded. Validate that the joining year is not in the future.

**Sample test(s)**

```text
Current year 2026, joining year 2020 → 6 years → bonus ₹2,500.
Joining year 2024 → 2 years → no bonus.
```

**Copy-ready question**

```text
Write a Java program that reads the current year and an employee’s joining year. Calculate years of service. Award a ₹2,500 bonus only if service exceeds three years; otherwise display that no bonus applies. Reject a joining year later than the current year.
```

---

<a id="q24-calculate-gross-salary-using-an-alternative-hra-da-rule"></a>
### 24. Calculate gross salary using an alternative HRA/DA rule

**Concepts:** Boundary conditions and percentages

**Task details**

Read basic salary. If it is below ₹1,500, HRA is 10% of basic salary and DA is 90%. If it is ₹1,500 or more, HRA is ₹500 and DA is 98% of basic salary.

**Requirements and checks**

Calculate gross salary as basic + HRA + DA. Make sure exactly ₹1,500 uses the second rule.

**Sample test(s)**

```text
Basic ₹1,000 → HRA ₹100, DA ₹900, gross ₹2,000.
Basic ₹1,500 → HRA ₹500, DA ₹1,470, gross ₹3,470.
```

**Copy-ready question**

```text
Write a Java program that reads an employee’s basic salary. For a basic salary below ₹1,500, calculate HRA at 10% and DA at 90%. For a basic salary equal to or above ₹1,500, set HRA to ₹500 and calculate DA at 98%. Display HRA, DA, and gross salary (basic + HRA + DA).
```

---

<a id="q25-assign-a-student-division-from-five-subject-marks"></a>
### 25. Assign a student division from five subject marks

**Concepts:** Percentage bands

**Task details**

Read marks for five subjects and calculate the overall percentage. Assign First Division for ≥60%, Second for 50% to below 60%, Third for 40% to below 50%, and Fail below 40%.

**Requirements and checks**

Assume each subject is out of 100 unless your teacher specifies otherwise. Validate marks before calculating the percentage.

**Sample test(s)**

```text
Percentage 62% → First Division.
Percentage 54% → Second Division.
Percentage 39% → Fail.
```

**Copy-ready question**

```text
Write a Java program that reads marks for five subjects, calculates their percentage assuming each subject is out of 100, and assigns a division: First for 60% or above, Second for 50% to below 60%, Third for 40% to below 50%, and Fail below 40%. Validate all marks.
```

---

<a id="q26-check-whether-a-driver-qualifies-for-insurance"></a>
### 26. Check whether a driver qualifies for insurance

**Concepts:** Combined logical conditions

**Task details**

Collect the driver’s marital status, gender, and age. The driver qualifies if married, or if unmarried and male and older than 30, or if unmarried and female and older than 25.

**Requirements and checks**

Implement the conditions carefully using parentheses and logical operators. For this exercise, interpret “above” as strictly greater than.

**Sample test(s)**

```text
Married driver, age 22 → eligible.
Unmarried male, age 31 → eligible.
Unmarried male, age 30 → not eligible under the age rule.
```

**Copy-ready question**

```text
Write a Java program that asks for a driver’s marital status, gender, and age. Report whether the driver meets the exercise’s insurance rules: any married driver qualifies; an unmarried male qualifies only when older than 30; an unmarried female qualifies only when older than 25. Use clear Boolean conditions and test the age boundaries.
```

---

<a id="q27-calculate-salary-from-gender-service-and-qualification"></a>
### 27. Calculate salary from gender, service, and qualification

**Concepts:** Decision table and nested conditions

**Task details**

Read gender, years of service, and qualification. Use the table below to select the salary. “Postgraduate” and “Graduate” are the two qualification choices.

**Requirements and checks**

Male: service ≥10 + postgraduate ₹15,000; ≥10 + graduate ₹10,000; <10 + postgraduate ₹10,000; <10 + graduate ₹7,000. Female: ≥10 + postgraduate ₹12,000; ≥10 + graduate ₹9,000; <10 + postgraduate ₹10,000; <10 + graduate ₹6,000.

**Sample test(s)**

```text
Male, 12 years, postgraduate → ₹15,000.
Female, 6 years, graduate → ₹6,000.
```

**Copy-ready question**

```text
Write a Java program that reads an employee’s gender, years of service, and qualification and displays the salary from this table: Male—10 or more years with postgraduate ₹15,000, graduate ₹10,000; under 10 years with postgraduate ₹10,000, graduate ₹7,000. Female—10 or more years with postgraduate ₹12,000, graduate ₹9,000; under 10 years with postgraduate ₹10,000, graduate ₹6,000. Reject invalid choices.
```

---

<a id="q28-reverse-a-five-digit-number-and-compare-it-to-the-original"></a>
### 28. Reverse a five-digit number and compare it to the original

**Concepts:** Digit arithmetic and palindrome check

**Task details**

Read a five-digit positive integer, reverse its digits using arithmetic, and check whether the reversed value equals the original.

**Requirements and checks**

Do not solve the reversal by converting the number to a string. State how invalid input is handled.

**Sample test(s)**

```text
Input: 12321 → reverse 12321 → same as original.
Input: 12345 → reverse 54321 → different from original.
```

**Copy-ready question**

```text
Write a Java program that accepts a five-digit positive integer, reverses its digits using arithmetic operations, and reports whether the original and reversed values match. Do not use string reversal for this exercise.
```

---

<a id="q29-find-the-youngest-of-three-people"></a>
### 29. Find the youngest of three people

**Concepts:** Minimum of three values

**Task details**

Read the ages of Ram, Shyam, and Ajay and identify the person or people with the smallest age.

**Requirements and checks**

Handle ties explicitly so the program does not falsely claim that only one person is youngest when ages match.

**Sample test(s)**

```text
Ages Ram=20, Shyam=18, Ajay=23 → Shyam is youngest.
Ages 18, 18, 23 → Ram and Shyam are tied for youngest.
```

**Copy-ready question**

```text
Write a Java program that reads the ages of Ram, Shyam, and Ajay and identifies the youngest person. If two or three people share the minimum age, report the tie.
```

---

<a id="q30-validate-a-triangle-by-the-sum-of-its-angles"></a>
### 30. Validate a triangle by the sum of its angles

**Concepts:** Validation rule and comparisons

**Task details**

Read three angle values and check whether their sum equals 180 degrees. Reject zero or negative angles as invalid for a triangle.

**Requirements and checks**

Display a valid/invalid result. This exercise focuses on angle validation; do not use side lengths.

**Sample test(s)**

```text
Input: 50, 60, 70 → Valid.
Input: 90, 45, 60 → Invalid.
```

**Copy-ready question**

```text
Write a Java program that accepts three triangle-angle values. A triangle is valid only when all angles are positive and their total is exactly 180 degrees. Display whether the input forms a valid triangle.
```

---

## Package 4 — Questions 31–40

**Suggested IntelliJ package:** `if_else_ladder_questions.package4`

<a id="q31-calculate-the-absolute-value-of-a-number"></a>
### 31. Calculate the absolute value of a number

**Concepts:** Conditional negation

**Task details**

Read a number and display its absolute value: the non-negative distance from zero. A negative input should be converted to its positive magnitude.

**Requirements and checks**

Use an if statement to negate negative input. Optionally compare your result with Math.abs as a separate check.

**Sample test(s)**

```text
Input: -17 → Output: 17.
Input: 0 → Output: 0.
Input: 12 → Output: 12.
```

**Copy-ready question**

```text
Write a Java program that reads a numeric value and calculates its absolute value using a conditional statement. Negative inputs should be made positive, while zero and positive values should remain unchanged.
```

---

<a id="q32-compare-a-rectangle-s-area-with-its-perimeter"></a>
### 32. Compare a rectangle’s area with its perimeter

**Concepts:** Geometry and relational operators

**Task details**

Read a rectangle’s length and breadth. Calculate area = length × breadth and perimeter = 2 × (length + breadth). Report whether the area is greater than the perimeter.

**Requirements and checks**

Use positive dimensions. Display the calculated area and perimeter as well as the comparison result.

**Sample test(s)**

```text
Length 5, breadth 4 → area 20, perimeter 18 → area is greater.
Length 3, breadth 2 → area 6, perimeter 10 → area is not greater.
```

**Copy-ready question**

```text
Write a Java program that reads the length and breadth of a rectangle, calculates area and perimeter, and checks whether area is strictly greater than perimeter. Display both measurements and the comparison result.
```

---

<a id="q33-assign-a-steel-grade-from-three-quality-conditions"></a>
### 33. Assign a steel grade from three quality conditions

**Concepts:** Multiple Boolean flags and condition combinations

**Task details**

Read hardness, carbon content, and tensile strength. The three pass conditions are hardness > 50, carbon content < 0.7, and tensile strength > 5600. Assign grade 10 if all three pass; 9 if conditions 1 and 2 pass; 8 if 2 and 3 pass; 7 if 1 and 3 pass; 6 if exactly one passes; and 5 if none pass.

**Requirements and checks**

Evaluate all three Boolean conditions. Check the all-three case first, then the two-condition combinations, then one or zero. Clearly state the grade.

**Sample test(s)**

```text
Hardness 55, carbon 0.6, tensile 6000 → all three pass → Grade 10.
Hardness 45, carbon 0.6, tensile 5900 → conditions 2 and 3 pass → Grade 8.
```

**Copy-ready question**

```text
Write a Java program that reads steel hardness, carbon content, and tensile strength. Conditions: hardness greater than 50, carbon content less than 0.7, tensile strength greater than 5600. Assign grade 10 if all pass; 9 for conditions 1+2; 8 for 2+3; 7 for 1+3; 6 when exactly one passes; and 5 when none pass. Make sure the all-three case is checked first.
```

---

<a id="q34-calculate-a-library-late-return-fine"></a>
### 34. Calculate a library late-return fine

**Concepts:** Range boundaries and ordered conditions

**Task details**

Read the number of days a book is late. Use these source exercise tiers: 1–5 days, ₹0.50 fine rate; 6–10 days, ₹1 rate; above 10 days, ₹5 rate; if more than 30 days late, membership is cancelled.

**Requirements and checks**

The original statement does not fully clarify whether the rate is per late day or a flat charge for the band. State your interpretation in a comment and apply it consistently. Handle zero or negative days as not late.

**Sample test(s)**

```text
Input: 4 days → use the first tier.
Input: 8 days → use the second tier.
Input: 31 days → membership-cancellation message.
```

**Copy-ready question**

```text
Write a Java program that reads how many days a library book is late. Use the exercise’s rules: days 1–5 use a ₹0.50 fine rate, days 6–10 use ₹1, more than 10 days use ₹5, and more than 30 days late results in membership cancellation. Because the wording does not specify whether each rate is per day or flat, document the interpretation you choose. Test the boundaries 0, 5, 6, 10, 11, 30, and 31.
```

---

<a id="q35-classify-worker-efficiency-from-completion-time"></a>
### 35. Classify worker efficiency from completion time

**Concepts:** Range-based classification

**Task details**

Read the time in hours taken to complete a job. Classify 2 to under 3 hours as highly efficient; 3 to under 4 hours as needs to improve speed; 4 to 5 hours as requires speed training; and above 5 hours as must leave the company. Times below 2 hours need a separate message.

**Requirements and checks**

Use mutually exclusive intervals and handle boundary values explicitly so 3 and 4 are not assigned to two categories.

**Sample test(s)**

```text
2.5 hours → Highly efficient.
3.5 hours → Improve speed.
4.5 hours → Training required.
5.5 hours → Leave company.
```

**Copy-ready question**

```text
Write a Java program that reads a worker’s job-completion time in hours and classifies efficiency: 2 to below 3 hours means highly efficient; 3 to below 4 means improve speed; 4 through 5 means training required; above 5 means the worker must leave the company. Add a clear message for values below 2 hours and test each boundary.
```

---

<a id="q36-check-whether-three-numbers-are-all-equal"></a>
### 36. Check whether three numbers are all equal

**Concepts:** Logical AND

**Task details**

Read three numeric values and determine whether all three have the same value.

**Requirements and checks**

Use a compound condition comparing the first value with the second and third. Do not confuse “any two equal” with “all three equal.”

**Sample test(s)**

```text
Input: 8, 8, 8 → All numbers are equal.
Input: 8, 8, 3 → Not all numbers are equal.
```

**Copy-ready question**

```text
Write a Java program that accepts three numbers and checks whether all three are equal. If at least one differs, print that they are not all equal.
```

---

<a id="q37-count-the-digits-in-a-positive-integer"></a>
### 37. Count the digits in a positive integer

**Concepts:** Integer division and repetition

**Task details**

Read a positive integer and count how many decimal digits it contains. Do not convert the input to a string for the main solution.

**Requirements and checks**

Repeatedly divide the number by 10 until no digits remain. State how you would handle zero if you decide to support it.

**Sample test(s)**

```text
Input: 7 → 1 digit.
Input: 8402 → 4 digits.
```

**Copy-ready question**

```text
Write a Java program that reads a positive integer and counts its digits using arithmetic, such as repeated integer division by 10. Do not convert the number to a string. Include tests for a one-digit and a multi-digit number.
```

---

<a id="q38-determine-whether-three-values-are-increasing-or-decreasing"></a>
### 38. Determine whether three values are increasing or decreasing

**Concepts:** Ordered comparisons

**Task details**

Read three numbers in the order entered. Report increasing if first < second < third, decreasing if first > second > third, and otherwise report neither.

**Requirements and checks**

Use strict comparisons. Equal adjacent values should not count as strictly increasing or decreasing.

**Sample test(s)**

```text
Input: 2, 5, 9 → Increasing.
Input: 9, 5, 2 → Decreasing.
Input: 2, 2, 5 → Neither strictly increasing nor decreasing.
```

**Copy-ready question**

```text
Write a Java program that reads three numbers and checks whether they are in strictly increasing order, strictly decreasing order, or neither. Treat equal values as not strictly ordered.
```

---

<a id="q39-build-a-simple-calculator"></a>
### 39. Build a simple calculator

**Concepts:** Operator selection and arithmetic

**Task details**

Read two numbers and an operator (+, -, *, or /). Perform the requested operation and display the result.

**Requirements and checks**

Handle unsupported operators and prevent division by zero. Decide whether integer or decimal division is expected; use double values for decimal division.

**Sample test(s)**

```text
Input: 12, 4, * → 48.
Input: 7, 2, / → 3.5.
Input: 5, 0, / → division-by-zero message.
```

**Copy-ready question**

```text
Write a Java program that acts as a simple calculator. Read two numbers and an operator (+, -, *, /), perform the matching operation, and print the result. Use decimal-capable values, handle division by zero, and display a message for an unsupported operator.
```

---

<a id="q40-check-whether-an-integer-is-a-multiple-of-five"></a>
### 40. Check whether an integer is a multiple of five

**Concepts:** Modulo operator

**Task details**

Read an integer and determine whether it is a multiple of 5. A multiple has no remainder when divided by 5.

**Requirements and checks**

Use the modulo operator and print a clear yes/no result. Negative multiples should also be considered multiples.

**Sample test(s)**

```text
Input: 35 → Multiple of 5.
Input: 32 → Not a multiple of 5.
Input: -10 → Multiple of 5.
```

**Copy-ready question**

```text
Write a Java program that reads an integer and checks whether it is a multiple of 5 using the remainder operator. Test positive, negative, and non-multiple values.
```

---

## Suggested IntelliJ naming

Use a descriptive class name such as `Q01_FindMaximumBetweenTwoNumbers` and the same package name as the folder. Each file should contain one public class. For example, a question in package 1 begins with `package if_else_ladder_questions.package1;`.

## Reference

- [https://www.tutorjoes.in/java_programming_tutorial/if_exercise_programs_in_java](https://www.tutorjoes.in/java_programming_tutorial/if_exercise_programs_in_java) — original topic list. The prompts here have been rewritten and expanded for practice.
