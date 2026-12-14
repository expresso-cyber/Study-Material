# The Four Pillars of OOP in Java

> **Goal:** Learn the four pillars of Object-Oriented Programming (OOP) in a sensible order, using simple definitions, Java examples, flowcharts, and ASCII diagrams.

## 1. What is OOP?

**Object-Oriented Programming (OOP)** is a way of writing programs by organising code around **classes** and **objects**.

- A **class** is a blueprint that defines fields and methods.
- An **object** is an instance of a class.
- A **field** stores data (state).
- A **method** defines behaviour (an action).

Example: `Pen` is a class. `yellowPen` and `greenPen` are separate objects created from that class.

```text
                Class: Pen
        +-------------------------+
        | Fields:                 |
        |   penColor              |
        |   inkColor              |
        |                         |
        | Method:                 |
        |   write()               |
        +-------------------------+
                /         \
               /           \
              v             v
      Object: yellowPen  Object: greenPen
      penColor=yellow    penColor=green
      inkColor=yellow    inkColor=green
```

## 2. The four pillars

The **four pillars of OOP** are **Encapsulation, Abstraction, Inheritance, and Polymorphism**. The order below is a useful learning sequence; the pillars work together in real programs.

```mermaid
flowchart TD
    A[Object-Oriented Programming] --> B[Encapsulation]
    A --> C[Abstraction]
    A --> D[Inheritance]
    A --> E[Polymorphism]
    B --> F[Control access to data]
    C --> G[Show what is needed; hide implementation details]
    D --> H[Reuse and extend a class]
    E --> I[One interface or method name; different behaviours]
```

```text
                  FOUR PILLARS OF OOP
                           |
        +------------------+------------------+
        |                  |                  |
        v                  v                  v
  Encapsulation       Abstraction        Inheritance
  Protect/control     Hide internal       Reuse and extend
  access to data      implementation      an existing class
        |
        +--------------------------------------+
                                               v
                                         Polymorphism
                                      Different behaviours
                                      through a common type
```

## 3. Pillar 1 — Encapsulation

**Definition:** Encapsulation means keeping data and the methods that use that data together in a class, while controlling access to the data.

**In simple words:** Protect an object's data and allow it to be read or changed through methods you choose.

Common techniques:

- Declare fields `private` when direct access should be restricted.
- Provide public getters to read values where needed.
- Provide public setters to update values, and validate input inside setters when appropriate.
- Use `this` to refer to the current object's fields when a parameter has the same name.

### Example: `Person`

```java
class Person {
    private String firstName;
    private int age;

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setAge(int age) {
        if (age < 1) {
            throw new IllegalArgumentException("Age must be at least 1");
        }
        this.age = age;
    }

    public int getAge() {
        return age;
    }
}
```

Usage:

```java
Person p = new Person();
p.setFirstName("Roshan");
p.setAge(22);

System.out.println(p.getFirstName());
System.out.println(p.getAge());
```

**Output**

```text
Roshan
22
```

Encapsulation does not mean every field must have a getter and setter. Provide only the access that the class needs to expose.

```text
Code outside the class
        |
        | calls setAge(22) or getAge()
        v
+-----------------------------------+
| Person                            |
| private int age;                  |
|                                   |
| setAge(...)  -> validates input   |
| getAge()     -> returns the value |
+-----------------------------------+
```

## 4. Pillar 2 — Abstraction

**Definition:** Abstraction means showing the essential features of an object while hiding unnecessary implementation details.

**In simple words:** Show the user what an object can do without requiring the user to know every internal step.

Java supports abstraction through **abstract classes** and **interfaces**.

### Example: abstract class

```java
abstract class Payment {
    abstract void pay(double amount);

    void showReceiptMessage() {
        System.out.println("Payment processed");
    }
}

class CardPayment extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Paid by card: " + amount);
    }
}
```

Usage:

```java
Payment payment = new CardPayment();
payment.pay(500.0);
payment.showReceiptMessage();
```

**Output**

```text
Paid by card: 500.0
Payment processed
```

The caller uses the `Payment` methods without needing to know all the internal steps of card processing. This is a simplified learning example, not a real payment implementation.

```text
Caller
  |
  | calls pay(500.0)
  v
Payment abstraction
  |
  | actual object is CardPayment
  v
CardPayment implementation
  |
  v
Performs its version of pay(...)
```

**Important:** An abstract class can contain both abstract methods and concrete methods. An interface can contain abstract methods and, in modern Java, `default`, `static`, and private methods too. Therefore, it is too broad to say that every interface always gives exactly “100% abstraction.”

## 5. Pillar 3 — Inheritance

**Definition:** Inheritance lets a subclass inherit accessible fields and methods from a superclass. A class uses `extends` to inherit from another class.

**In simple words:** A child class can reuse and extend behaviour from a parent class.

```java
class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog is barking");
    }
}
```

Usage:

```java
Dog dog = new Dog();
dog.eat();  // Inherited method from Animal
dog.bark(); // Method declared in Dog
```

**Output**

```text
Animal is eating
Dog is barking
```

```text
+----------------------+
| Animal (Superclass)  |
| eat()                |
+----------------------+
           ^
           | extends
           |
+----------------------+
| Dog (Subclass)       |
| bark()               |
+----------------------+
```

This represents an **IS-A relationship**: a `Dog` is an `Animal`.

Java commonly teaches five inheritance structures: single, multilevel, hierarchical, multiple, and hybrid. Multiple inheritance through classes is not supported; classes can implement multiple interfaces. See `Inheritance.md` for diagrams and details of all five structures.

## 6. Pillar 4 — Polymorphism

**Definition:** Polymorphism means “many forms.” The same method name or common parent type can be used with different behaviours, depending on the context or actual object.

The two commonly taught types are **compile-time polymorphism** and **runtime polymorphism**.

### 6.1 Compile-time polymorphism — method overloading

**Method overloading** means having multiple methods with the same name but different parameter lists. The difference can be the number, types, or order of parameter types. Changing only the return type is not enough.

```java
class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }

    double add(double a, double b) {
        return a + b;
    }
}
```

Usage:

```java
Calculator calc = new Calculator();
System.out.println(calc.add(2, 3));
System.out.println(calc.add(2, 3, 4));
System.out.println(calc.add(2.5, 3.5));
```

**Output**

```text
5
9
6.0
```

The compiler chooses the matching overload based on the arguments and the method signatures.

### 6.2 Runtime polymorphism — method overriding

**Method overriding** means a subclass provides its own implementation of an inherited instance method with a compatible signature.

```java
class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Dog barks");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Cat meows");
    }
}
```

Usage:

```java
Animal first = new Dog();
Animal second = new Cat();

first.sound();
second.sound();
```

**Output**

```text
Dog barks
Cat meows
```

Both variables have the declared type `Animal`, but each refers to a different actual object. At runtime, the corresponding overridden method runs.

```text
             Animal reference
                /       \
               v         v
          new Dog()   new Cat()
              |          |
              v          v
         Dog.sound()  Cat.sound()
          "Dog barks"  "Cat meows"
```

## 7. Flowchart: how the four pillars help a program

```mermaid
flowchart TD
    A[Design a class and its objects] --> B[Encapsulation: control access to data]
    B --> C[Abstraction: expose essential operations]
    C --> D{Can a new class reuse an existing type?}
    D -->|Yes| E[Inheritance: extend the parent type]
    D -->|No| F[Use a suitable independent class or interface]
    E --> G[Polymorphism: allow suitable implementations to vary]
    F --> G
    G --> H[Program with organised, reusable behaviour]
```

The pillars are related but are not mandatory steps that every class must use. A small class might use encapsulation without inheritance, for example.

## 8. Your `Pen` example: class and objects

Your `Pen` example is useful for understanding a **class**, **objects**, **instance fields**, and **instance methods**. By itself, it does not fully demonstrate encapsulation because `penColor` and `inkColor` are not private.

```java
class Pen {
    String penColor;
    String inkColor;

    void write() {
        System.out.println(
            "I am writing with " + penColor
            + " pen and ink color is " + inkColor
        );
    }
}
```

Usage:

```java
Pen yellowPen = new Pen();
yellowPen.penColor = "yellow & white";
yellowPen.inkColor = "yellow";
yellowPen.write();

Pen greenPen = new Pen();
greenPen.penColor = "green & white";
greenPen.inkColor = "green";
greenPen.write();
```

**Output**

```text
I am writing with yellow & white pen and ink color is yellow
I am writing with green & white pen and ink color is green
```

The two objects have separate instance-field values. Changing `yellowPen.penColor` does not change `greenPen.penColor`.

## 9. Revision table

| Pillar | Main idea | Java feature commonly used | Example question |
|---|---|---|---|
| Encapsulation | Control access to data | `private`, methods, validation | How can a class protect its fields? |
| Abstraction | Expose essential operations; hide implementation details | `abstract` class, `interface` | How can a caller use an operation without knowing its internal steps? |
| Inheritance | Reuse and extend an existing type | `extends`, `implements` | How can `Dog` reuse `Animal` behaviour? |
| Polymorphism | Different implementations through a common method or type | Overloading and overriding | Why can `sound()` behave differently for `Dog` and `Cat`? |

## 10. Suggested study order

1. Learn **class**, **object**, **field**, **method**, and constructors.
2. Learn **encapsulation** with `private`, getters, setters, and validation.
3. Learn **abstraction** with abstract classes and interfaces.
4. Learn **inheritance** with `extends` and `implements`.
5. Learn **polymorphism** with method overloading and method overriding.
6. Practise combining the four pillars in one small project.
