# ☕ Java Object-Oriented Programming (OOPs) Study Guide

This guide covers core Java OOP concepts in logical order: **Abstraction (Abstract Classes & Methods)**, **Practical Implementation (Calculator)**, **Interfaces & Multiple Inheritance**, **Constructors & the `super` Keyword**, and **Variable Shadowing & the `this` Keyword**.

---

## 📚 Table of Contents
1. [Abstraction: Abstract Classes & Methods](#1-abstraction-abstract-classes--methods)
2. [Practical Example: Abstract Calculator](#2-practical-example-abstract-calculator)
3. [Interfaces & Resolving the Diamond Problem](#3-interfaces--resolving-the-diamond-problem)
4. [Constructors & The `super` Keyword](#4-constructors--the-super-keyword)
5. [The `this` Keyword & Variable Shadowing](#5-the-this-keyword--variable-shadowing)

---

## 1. Abstraction: Abstract Classes & Methods

### 📖 Core Concepts
* **Abstraction:** Hiding internal implementation details and showing only essential functionality to the user. Abstract classes provide **0% to 100% abstraction** (partial to complete abstraction).
* **Abstract Method:** A method that **does not have a body** (it is only *declared*, not *defined*). It is created using the `abstract` keyword.
* **Abstract Class:** A class declared using the `abstract` keyword. It can contain both **abstract methods** (without body) and **concrete methods** (regular methods with a body).

> **⚠️ Important Rules & Notes:**
> * **No Direct Instantiation:** You **cannot** create an object of an `abstract` class directly (e.g., `new Demo()` will cause a compile-time error).
> * **Mandatory Inheritance:** An abstract method can *only* exist inside an abstract class.
> * **Overriding Requirement:** To use an abstract class, you must create a **Child Class** that inherits from it using `extends` and **overrides** (`@Override`) all its abstract methods.

### 🌳 ASCII Hierarchy Diagram
```text
+-----------------------------------+
|      <<abstract>> Demo            |
|-----------------------------------|
| - int a = 20                      |
|-----------------------------------|
| + void show()       [Concrete]    |
| + void display()    [Abstract]    |
+-----------------------------------+
                  ▲
                  | extends
                  |
+-----------------------------------+
|           ChildClass1             |
|-----------------------------------|
| + void display()    [Overridden]  |
+-----------------------------------+
```

### 🔄 Execution Flowchart
```text
[Start Main]
     │
     ▼
[Instantiate ChildClass1: obj = new ChildClass1()]
     │
     ▼
[Call obj.display()] ──► Executes overridden method in ChildClass1
     │
     ▼
[Call obj.show()]    ──► Executes inherited concrete method in Demo
     │
     ▼
[End Main]
```

### 📝 Pseudocode
```text
ABSTRACT CLASS Demo
    DECLARE integer a = 20
    DEFINE METHOD show()
        PRINT "This is show method"
    END METHOD
    DECLARE ABSTRACT METHOD display()
END CLASS

CLASS ChildClass1 INHERITS Demo
    OVERRIDE METHOD display()
        PRINT "This is ChildClass display method"
    END METHOD
END CLASS

MAIN
    CREATE obj AS ChildClass1
    CALL obj.display()
    CALL obj.show()
END MAIN
```

### 💻 Java Implementation
```java
package oops.java;

abstract class Demo {
    int a = 20;

    // Concrete method (has a body)
    void show() {
        System.out.println("This is show method");
    }

    // Abstract method (no body, only declaration)
    abstract void display();
}

class ChildClass1 extends Demo {
    @Override
    void display() {
        System.out.println("This is ChildClass display method");
    }
}

public interface AbstractMethod {
    public static void main(String[] args) {
        // Demo d = new Demo(); // ❌ Error: Cannot instantiate abstract class
        
        ChildClass1 obj = new ChildClass1(); // ✅ Allowed
        obj.display();
        obj.show();
    }
}
```

---

## 2. Practical Example: Abstract Calculator

### 📖 Overview
This program demonstrates **code reusability** via abstraction. The parent class `Calc` handles taking user input (`getInput()`), while leaving the specific math operation (`getOutput()`) abstract so each child class (`Add`, `Sub`, `Mul`) can define its own logic.

### 🌳 ASCII Inheritance Tree
```text
                +---------------------------+
                |    <<abstract>> Calc      |
                |---------------------------|
                | int a, int b              |
                | void getInput()           |
                | abstract void getOutput() |
                +---------------------------+
                              ▲
             ┌────────────────┼────────────────┐
             │                │                │
    +--------+-------+ +------+---------+ +----+-----------+
    |      Add       | |      Sub       | |      Mul       |
    |----------------| |----------------| |----------------|
    | getOutput()    | | getOutput()    | | getOutput()    |
    | Prints (a + b) | | Prints (a - b) | | Prints (a * b) |
    +----------------+ +----------------+ +----------------+
```

### 🔄 Execution Flowchart
```text
[Start Program]
       │
       ▼
[Create Add Object] ──► getInput() (Reads a, b) ──► getOutput() (Prints a + b)
       │
       ▼
[Create Sub Object] ──► getInput() (Reads a, b) ──► getOutput() (Prints a - b)
       │
       ▼
[Create Mul Object] ──► getInput() (Reads a, b) ──► getOutput() (Prints a * b)
       │
       ▼
[End Program]
```

### 💻 Java Implementation
```java
package oops.java;

import java.util.Scanner;

abstract class Calc {
    int a;
    int b;

    void getInput() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Number 1: ");
        a = sc.nextInt();
        System.out.print("Enter Number 2: ");
        b = sc.nextInt();
    }

    abstract void getOutput();
}

class Add extends Calc {
    @Override
    void getOutput() {
        System.out.println("==> Addition: " + (a + b) + '\n');
    }
}

class Sub extends Calc {
    @Override
    void getOutput() {
        System.out.println("==> Subtraction: " + (a - b) + '\n');
    }
}

class Mul extends Calc {
    @Override
    void getOutput() {
        System.out.println("==> Multiplication: " + (a * b) + '\n');
    }
}

public class Question {
    public static void main(String[] args) {
        Add add = new Add();
        add.getInput();
        add.getOutput();

        Sub sub = new Sub();
        sub.getInput();
        sub.getOutput();

        Mul mul = new Mul();
        mul.getInput();
        mul.getOutput();
    }
}
```

---

## 3. Interfaces & Resolving the Diamond Problem

### 📖 Core Concepts
* **Interface:** A blueprint of a class declared using the `interface` keyword. It achieves **100% abstraction**.
* **Default Modifiers in Interfaces:**
  * **Data Members (Variables):** Automatically set to `public static final` (constants).
  * **Member Functions (Methods):** Automatically set to `public abstract` (non-access modifier).
* **Inheritance Keyword:** Classes inherit interfaces using the `implements` keyword (whereas classes inherit other classes using `extends`).

> **💎 Solving the Diamond Ambiguity Problem:**
> Java does not support multiple inheritance with classes because if two parent classes have the same method, the child class gets confused about which one to inherit (Diamond Problem).
> **Interfaces solve this:** Since interface methods have *no body*, a class can implement multiple interfaces (`implements A, B`) without conflict, providing a single unified implementation inside the child class.

> **⚠️ Crucial Rule:** When a class implements an interface method, it **must explicitly use the `public` access modifier**, because interface methods are `public` by default and you cannot reduce visibility when overriding.

### ⚖️ Comparison: Abstract Class vs. Interface

| Feature | Abstract Class | Interface |
| :--- | :--- | :--- |
| **Abstraction Level** | Partial to Complete (0% – 100%) | Complete (**100%**) |
| **Keyword to Declare** | `abstract class` | `interface` |
| **Keyword to Inherit** | `extends` | `implements` |
| **Variables (Data Members)** | Normal variables allowed | `public static final` by default |
| **Methods (Member Functions)** | Must explicitly write `abstract` | `public abstract` by default |
| **Multiple Inheritance** | Not supported (Single parent only) | **Supported** (`implements A, B`) |

### 🌳 ASCII Multiple Inheritance Diagram
```text
+-------------------+       +-------------------+
|  <<interface>> A  |       |  <<interface>> B  |
|-------------------|       |-------------------|
| + void getData()  |       | + void getData()  |
+-------------------+       +-------------------+
          ▲                           ▲
          │        implements         │
          └─────────────┬─────────────┘
                        │
              +---------+---------+
              |     Class AB      |
              |-------------------|
              | + void getData()  |  <-- Single unified body
              +-------------------+      (No Diamond Ambiguity!)
```

### 💻 Java Implementation
```java
package oops.java;

interface A {
    void getData(); // Implicitly 'public abstract'
}

interface B {
    void getData(); // Implicitly 'public abstract'
}

// Multiple inheritance using 'implements'
class AB implements A, B {
    // Must explicitly be 'public'
    @Override
    public void getData() {
        System.out.println("Unified implementation of getData()");
    }
}

public class InterfaceConcept {
    public static void main(String[] args) {
        AB obj = new AB();
        obj.getData();
    }
}
```

---

## 4. Constructors & The `super` Keyword

### 📖 Core Concepts
1. **What is a Constructor?**
   * A special method whose **name is identical to the class name**.
   * It **does not have a return type** (not even `void`).
   * **Automatic Invocation:** It is called *automatically* the moment an object of the class is created using `new`.
2. **Types of Constructors:**
   * **Default Constructor:** A constructor without parameters.
   * **Parameterized Constructor:** A constructor that accepts arguments to initialize variables.
3. **Overloading vs. Overriding:**
   * ✅ You **can overload** constructors (multiple constructors with different parameters in the same class).
   * ❌ You **cannot override** constructors (constructors are not inherited by child classes).

### 🔑 The `super` Keyword & Inheritance Rules
* **Definition:** The `super` keyword is a reference variable used to point directly to the **parent class's data members (variables)** and **member functions (methods)**.
* **Root Class Note:** The `Object` class is the parent of *all* classes in Java. Every class inherits methods from `Object` (like `toString()`, `hashCode()`), which can also be accessed via `super`.

> **⚠️ Critical Inheritance Error & Fix:**
> If a Parent Class (`Demo1`) only defines a **parameterized constructor** (`Demo1(int a)`), Java removes its default no-argument constructor. When a Child Class (`ChildClass`) inherits from it, Java will throw a **compile-time error** unless the child constructor explicitly calls `super(value)` as its **very first line**.

### 🔄 Execution Flowchart (`new ChildClass()`)
```text
[Start: ChildClass cc = new ChildClass()]
                   │
                   ▼
[Enter ChildClass() Constructor]
                   │
                   ▼
[Execute super(23)] ───────────────────► [Jump to Demo1(int a) Constructor]
                                                      │
                                                      ▼
                                         [Sets Parent's 'this.a = 23']
                                                      │
                   ┌──────────────────────────────────┘
                   ▼
[Back in ChildClass(): Print super.a] ──► Outputs: 23
                   │
                   ▼
[Object Creation Complete]
```

### 📝 Pseudocode
```text
CLASS Demo1
    DECLARE integer a = 10
    CONSTRUCTOR Demo1(integer a)
        SET THIS.a = a
    END CONSTRUCTOR
    DEFINE METHOD display()
        PRINT "This is parent Class"
    END METHOD
END CLASS

CLASS ChildClass INHERITS Demo1
    DECLARE integer a = 20
    CONSTRUCTOR ChildClass()
        CALL SUPER(23)          // Calls Demo1(23)
        PRINT SUPER.a           // Accesses parent's 'a' (23)
    END CONSTRUCTOR
    DEFINE METHOD display()
        CALL SUPER.display()    // Calls parent's display()
        PRINT "This is child class"
    END METHOD
END CLASS
```

### 💻 Java Implementation
```java
package oops.java;

class Demo1 {
    int a = 10;

    void display() {
        System.out.println("This is parent Class");
    }

    // Parameterized Constructor
    Demo1(int a) {
        this.a = a;
    }
}

class ChildClass extends Demo1 {
    int a = 20;

    ChildClass() {
        // Must call parent parameterized constructor first to avoid error
        super(23); 
        System.out.println(super.a); // Prints 23 (Parent's 'a')
    }

    void show(int a) {
        this.a = a; // Updates Child's 'a'
    }

    @Override
    void display() {
        super.display(); // Calls Demo1's display()
        System.out.println("This is child class");
    }
}

public class ConstructorMethod {
    public static void main(String[] args) {
        ChildClass cc = new ChildClass();
        cc.display();
    }
}
```

---

## 5. The `this` Keyword & Variable Shadowing

### 📖 The Problem: Variable Shadowing
When a method or constructor parameter has the **exact same name** as a class instance variable, the local parameter **"shadows" (hides)** the class variable. Without `this`, the program assigns the parameter back to itself, leaving the actual object's variable uninitialized.

### 💡 The Solution: The `this` Keyword
The `this` keyword points directly to the **current object's instance variable** and member functions within the same class. Writing `this.age = age;` tells the compiler: *"Take the local parameter `age` on the right, and store it inside the current object's `age` variable on the left."*

### 🔍 Side-by-Side Comparison

#### ❌ 1. Without `this` (The Problem)
```java
class Student {
    int age; // Instance variable (default = 0)

    void setAge(int age) { // Local parameter
        // ❌ Conflict! Assigns local parameter to itself.
        age = age; 
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setAge(20);
        System.out.println(s.age); // Output: 0 (Value 20 was lost!)
    }
}
```

#### ✅ 2. With `this` (The Solution)
```java
class Student {
    int age; // Instance variable

    void setAge(int age) { // Local parameter
        // ✅ Resolved! 'this.age' points to the object's instance variable.
        this.age = age; 
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setAge(20);
        System.out.println(s.age); // Output: 20 (Successfully saved!)
    }
}
```

### 📊 Quick Summary Table

| Approach | Code Line | What Happens | Result |
| :--- | :--- | :--- | :--- |
| **Without `this`** | `age = age;` | Assigns the local parameter to itself. | Instance variable stays `0` (or `null`). |
| **With `this`** | `this.age = age;` | Assigns the parameter to the current object's variable. | Instance variable updates to `20`. |