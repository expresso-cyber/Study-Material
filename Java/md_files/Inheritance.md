# Java Inheritance — Clear Study Notes

> **Goal:** Understand inheritance, the five commonly taught inheritance structures, method overriding, and the diamond problem in Java.

## 1. What is inheritance?

**Inheritance** is an OOP feature in which a child class (also called a **subclass**) inherits accessible fields and methods from a parent class (also called a **superclass**).

In Java, a class inherits from another class using `extends`.

```text
Parent class (Superclass)
        |
        | extends
        v
Child class (Subclass)
```

Inheritance supports **code reusability** and can represent an **IS-A relationship**. For example, `Dog` is an `Animal`.

## 2. Your example: single inheritance

```java
package oops;

public class Inheritance {
    public static void main(String[] args) {
        B b = new B();
        b.show();
    }
}

class A {
    int a;
    int b;

    void show() {
        System.out.println("Class A");
    }
}

class B extends A {
    int c;
    int d;

    @Override
    void show() {
        System.out.println("Class B");
    }
}
```

**Output**

```text
Class B
```

### What happens step by step?

1. `B extends A` declares that `B` inherits from `A`.
2. `B` gets access to the inherited fields `a`, `b` and the accessible method `show()`.
3. `B` declares its own `show()` method with the same signature.
4. This is **method overriding**. `@Override` asks the compiler to check that the method really overrides an inherited method.
5. `new B()` creates a `B` object. Calling `b.show()` runs `B`'s implementation, so it prints `Class B`.

```text
              +-----------------------+
              |       Class A         |
              |  int a, int b         |
              |  show()               |
              +-----------------------+
                         ^
                         | extends
                         |
              +-----------------------+
              |       Class B         |
              |  int c, int d         |
              |  overrides show()     |
              +-----------------------+
                         |
                         v
                 b.show() call
                         |
                         v
                   "Class B"
```

**Important:** Constructors are not inherited. Also, private members are not directly accessible from a subclass. Inheritance does not mean every member of the parent can be used freely by the child.

## 3. Types of inheritance

These five names are commonly taught when describing inheritance structures. Java supports some directly with classes and uses interfaces for structures requiring multiple parent types.

### 3.1 Single inheritance

One child class extends one parent class.

```text
A (Parent)
    |
    v
B (Child)
```

```java
class A { }
class B extends A { }
```

Java supports this using classes.

### 3.2 Multilevel inheritance

A class extends a class that already extends another class.

```text
A (Grandparent)
        |
        v
B (Parent)
        |
        v
C (Child)
```

```java
class A { }
class B extends A { }
class C extends B { }
```

`C` inherits accessible members from `B` and, through the chain, from `A`.

### 3.3 Hierarchical inheritance

Multiple child classes extend the same parent class.

```text
             A (Parent)
           /     |     \
          v      v      v
         B       C       D
       (Child) (Child) (Child)
```

```java
class A { }
class B extends A { }
class C extends A { }
class D extends A { }
```

Java supports this using classes.

### 3.4 Multiple inheritance

Multiple inheritance means that one child type inherits from more than one parent type.

```text
A (Parent 1)       B (Parent 2)
       \             /
        \           /
         v         v
           C (Child)
```

**Java does not allow a class to extend two or more classes.** However, a class can implement multiple interfaces:

```java
interface Printable {
    void print();
}

interface Saveable {
    void save();
}

class Document implements Printable, Saveable {
    @Override
    public void print() {
        System.out.println("Printing document");
    }

    @Override
    public void save() {
        System.out.println("Saving document");
    }
}
```

### 3.5 Hybrid inheritance

**Hybrid inheritance** is a combination of two or more inheritance structures.

A structure that would require a class to inherit from multiple classes cannot be written that way in Java. Related designs can be built with interfaces.

```text
             +----------------+
             |   Interface I  |
             +----------------+
                  ^       ^
                  |       |
          +-------+       +-------+
          |                       |
  +---------------+       +---------------+
  | Interface J   |       | Interface K   |
  +---------------+       +---------------+
          ^                       ^
          |                       |
          +-----------+-----------+
                      |
                      v
               +-------------+
               | Class D     |
               | implements  |
               | J and K     |
               +-------------+
```

The exact structure depends on the design. The key point is that Java interfaces can support multiple type inheritance without allowing a class to extend multiple classes.

## 4. Flowchart: which inheritance structure is it?

```mermaid
flowchart TD
    A[Start: inspect parent-child relationships] --> B{How many direct parent classes?}
    B -->|One| C{Does the chain have more than one level?}
    C -->|No| D[Single inheritance]
    C -->|Yes| E[Multilevel inheritance]
    B -->|One parent has several children| F[Hierarchical inheritance]
    B -->|A child needs multiple parent types| G[Java: use interfaces for multiple type inheritance]
    G --> H[May form a hybrid structure]
```

## 5. Method overriding and `@Override`

**Method overriding** occurs when a subclass supplies its own implementation of an inherited instance method with a compatible signature.

```java
class Parent {
    void show() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    @Override
    void show() {
        System.out.println("Child");
    }
}
```

- `@Override` is written above the method in `Child`, not above the original `show()` method in `Parent`.
- If `@Override` is placed on a method that does not actually override or implement an applicable method, the compiler reports an error.
- Overriding is related to **runtime polymorphism** because the implementation selected for an overridden instance method depends on the actual object.

## 6. The diamond problem

The **diamond problem** describes ambiguity that can arise when a type could inherit the same method implementation through multiple paths.

```text
          A
         / \
        B   C
         \ /
          D
```

Java avoids the classic multiple-class inheritance version because a class cannot extend both `B` and `C`. Interfaces can still create a default-method conflict. When a class inherits conflicting interface `default` methods, it must resolve the conflict, usually by overriding the method.

## 7. Key terms

| Term | Meaning |
|---|---|
| `extends` | Declares class inheritance |
| `implements` | Declares that a class implements one or more interfaces |
| Superclass / parent class | The class being inherited from |
| Subclass / child class | The class that extends another class |
| Method overriding | A subclass provides its own implementation of an inherited method |
| `@Override` | An annotation that asks the compiler to verify overriding/implementation |
| IS-A relationship | A relationship such as “a Dog is an Animal” |

## 8. Quick revision

- **Single:** one parent class, one child class.
- **Multilevel:** inheritance continues through a chain.
- **Hierarchical:** several child classes share one parent.
- **Multiple:** Java disallows multiple parent classes, but a class can implement multiple interfaces.
- **Hybrid:** a combination of structures; interfaces can be used to model combinations that classes alone cannot express.
- **Method overriding:** a subclass changes an inherited method's implementation.
