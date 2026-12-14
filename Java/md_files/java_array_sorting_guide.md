# Java Array Sorting: `<` vs `>` Sign Guide

The comparison sign (`<` or `>`) flips between `j = 0` and `j = i + 1` because `j` either scans from the beginning of the array or stays strictly to the right of `i`.

---

## Style 1: Inner Loop Starts at `j = 0`

When `j` starts at `0`, `j` always starts scanning from the **front** of the array (`index 0`). Whenever your `if` condition is `true`, **`a[i]` gets pushed into `a[j]`'s spot** near the front.

### A. Ascending Order (`a[i] < a[j]`)
* **Mental Rule:** *"If `a[i]` is **smaller (`<`)** than `a[j]`, move `a[i]` toward the front."*
* **Code:**
```java
for (int i = 0; i < a.length; i++) {
    for (int j = 0; j < a.length; j++) {
        if (a[i] < a[j]) { // '<' gives Ascending
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        }
    }
}
// Result for {7, -99, -2, 8}: {-99, -2, 7, 8}
```
* **Quick Trace on `{7, -99, -2, 8}`:**
  * When `i = 1` (`a[1] = -99`), `j` starts at `0` (`a[0] = 7`).
  * Is `-99 < 7`? **Yes!** They swap, moving `-99` straight to index `0`: `{-99, 7, -2, 8}`.
  * By the end of all passes, the smallest numbers settle at the front: **`{-99, -2, 7, 8}`**.

### B. Descending Order (`a[i] > a[j]`)
* **Mental Rule:** *"If `a[i]` is **greater (`>`)** than `a[j]`, move `a[i]` toward the front."*
* **Code:**
```java
for (int i = 0; i < a.length; i++) {
    for (int j = 0; j < a.length; j++) {
        if (a[i] > a[j]) { // '>' gives Descending
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        }
    }
}
// Result for {7, -99, -2, 8}: {8, 7, -2, -99}
```
* **Quick Trace on `{7, -99, -2, 8}`:**
  * When `i = 3` (`a[3] = 8`), `j` starts at `0` (`a[0] = 7`).
  * Is `8 > 7`? **Yes!** They swap, moving `8` straight to index `0`: `{8, -99, -2, 7}`.
  * By the end of all passes, the largest numbers settle at the front: **`{8, 7, -2, -99}`**.

---

## Style 2: Inner Loop Starts at `j = i + 1` *(Recommended)*

When `j` starts at `i + 1`, **`i` is ALWAYS on the Left** and **`j` is ALWAYS on the Right**. You are simply checking if two elements are in the **wrong order** and fixing them.

### A. Ascending Order (`a[i] > a[j]`)
* **Mental Rule:** *"In ascending order, Left should be smaller than Right. Swap if **Left > Right**."*
* **Code:**
```java
for (int i = 0; i < a.length; i++) {
    for (int j = i + 1; j < a.length; j++) {
        if (a[i] > a[j]) { // Left > Right -> Ascending
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        }
    }
}
// Result for {7, -99, -2, 8}: {-99, -2, 7, 8}
```
* **Step-by-Step Trace on `{7, -99, -2, 8}`:**
  * **`i = 0` (locking index `0`):**
    * `j = 1`: Compare `7` (Left) and `-99` (Right). `7 > -99` is **true** → swap → `{-99, 7, -2, 8}`.
    * `j = 2`: Compare `-99` and `-2`. `-99 > -2` is false.
    * `j = 3`: Compare `-99` and `8`. `-99 > 8` is false.
    * *(Index `0` is now permanently locked with `-99`).*
  * **`i = 1` (locking index `1`):**
    * `j = 2`: Compare `7` and `-2`. `7 > -2` is **true** → swap → `{-99, -2, 7, 8}`.
    * `j = 3`: Compare `-2` and `8`. `-2 > 8` is false.
  * **`i = 2` (locking index `2`):**
    * `j = 3`: Compare `7` and `8`. `7 > 8` is false.
  * **Final Output:** **`{-99, -2, 7, 8}`**.

### B. Descending Order (`a[i] < a[j]`)
* **Mental Rule:** *"In descending order, Left should be larger than Right. Swap if **Left < Right**."*
* **Code:**
```java
for (int i = 0; i < a.length; i++) {
    for (int j = i + 1; j < a.length; j++) {
        if (a[i] < a[j]) { // Left < Right -> Descending
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        }
    }
}
// Result for {7, -99, -2, 8}: {8, 7, -2, -99}
```
* **Step-by-Step Trace on `{7, -99, -2, 8}`:**
  * **`i = 0`:**
    * `j = 1`: `7 < -99` (false)
    * `j = 2`: `7 < -2` (false)
    * `j = 3`: `7 < 8` (**true**) → swap → `{8, -99, -2, 7}`.
  * **`i = 1`:**
    * `j = 2`: `-99 < -2` (**true**) → swap → `{8, -2, -99, 7}`.
    * `j = 3`: `-2 < 7` (**true**) → swap → `{8, 7, -99, -2}`.
  * **`i = 2`:**
    * `j = 3`: `-99 < -2` (**true**) → swap → `{8, 7, -2, -99}`.
  * **Final Output:** **`{8, 7, -2, -99}`**.

---

## Summary Comparison Table

| Loop Setup | Condition | Resulting Order | How to Read It in Plain English |
| :--- | :--- | :--- | :--- |
| **`j = 0`** | `a[i] < a[j]` | **Ascending** (`-99, -2, 7, 8`) | Push **smaller (`<`)** numbers to the front. |
| **`j = 0`** | `a[i] > a[j]` | **Descending** (`8, 7, -2, -99`) | Push **bigger (`>`)** numbers to the front. |
| **`j = i + 1`** | `a[i] > a[j]` | **Ascending** (`-99, -2, 7, 8`) | Swap if **Left > Right** (wrong order for ascending). |
| **`j = i + 1`** | `a[i] < a[j]` | **Descending** (`8, 7, -2, -99`) | Swap if **Left < Right** (wrong order for descending). |

---

## Finding the Second Largest Number with Both

Once sorted, grab the second largest element from the matching end:
* **If Ascending (`{-99, -2, 7, 8}`):** The largest is at the end, so second largest is **`a[a.length - 2]`** (`7`).
* **If Descending (`{8, 7, -2, -99}`):** The largest is at the start, so second largest is **`a[1]`** (`7`).
