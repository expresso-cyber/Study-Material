# Java Modifiers — Clear Study Notes

> **Goal:** Understand packages, access modifiers, non-access modifiers, getters/setters, and a common cause of `StackOverflowError`.

## 1. Package

A **package** groups related classes, interfaces, and other Java types. It helps organise code and avoid naming conflicts.

```java
package oops;
```

The statement above places the class in the `oops` package. The package declaration, when used, appears at the beginning of the source file.

## 2. What is a modifier?

A **modifier** changes the accessibility or behaviour of a class, field, method, or constructor.

```text
                         MODIFIERS
                             |
                +------------+------------+
                |                         |
         ACCESS MODIFIERS          NON-ACCESS MODIFIERS
                |                         |
       public, protected,          static, final, abstract,
       private, package-private    and other Java modifiers
```

## 3. Access modifiers

Access modifiers control **where a class member can be accessed**.

| Access level | Same class | Same package | Subclass in another package | Unrelated class in another package |
|---|---:|---:|---:|---:|
| `public` | Yes | Yes | Yes, if the declaring type is accessible | Yes, if the declaring type is accessible |
| `protected` | Yes | Yes | Yes, subject to Java's protected-access rules | No |
| Package-private (no modifier) | Yes | Yes | No, unless it is also in the same package | No |
| `private` | Yes | No | No | No |

**Important notes:**

- `public` does not automatically make an inaccessible class accessible. The declaring class must also be accessible.
- `private` members are accessible only within the class that declares them.
- `protected` members are accessible within the same package and, under specific rules, by subclasses in other packages.
- **Package-private** is the name for the access level used when no access modifier is written. `default` is not a keyword for this access level.
- A top-level class can be `public` or package-private. It cannot be declared `private` or `protected`.

### Access decision flowchart

```mermaid
flowchart TD
    A[Need to access a member?] --> B{Where is the code?}
    B -->|Inside the declaring class| C[private and other access levels may be usable]
    B -->|Inside the same package| D[public, protected, and package-private are usable]
    B -->|Subclass in another package| E{Is the member protected or public?}
    E -->|Yes| F[Check Java protected-access rules]
    E -->|No| G[Not accessible directly]
    B -->|Unrelated class in another package| H{Is the member public?}
    H -->|Yes| I[Also check whether the declaring class is accessible]
    H -->|No| G
```

## 4. Non-access modifiers

Non-access modifiers change the behaviour or meaning of a class or member rather than simply deciding who may access it.

### `static`

A `static` field or method belongs to the **class**, not to each individual object.

```java
class Counter {
    static int total = 0; // Shared by all Counter objects
    int value = 0;        // Each object has its own value
}
```

Access static members through the class name when practical:

```java
Counter.total = 5;
System.out.println(Counter.total);
```

A static method has no current object. Therefore, it cannot directly use instance fields or instance methods, and it cannot use `this` or `super` directly. It can access instance members through an object reference.

```text
Counter class
+---------------------------+
| static total = 5          |  <-- one class-level field
+---------------------------+
       /             \
  Counter object 1  Counter object 2
  value = 10        value = 20
  (own field)       (own field)
```

### `abstract`

- An **abstract class** cannot be instantiated directly.
- An **abstract method** has a declaration but no method body.
- A concrete subclass must implement inherited abstract methods. An abstract subclass may leave them unimplemented.

```java
abstract class Animal {
    abstract void sound();
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}
```

### `final`

The meaning of `final` depends on what it modifies.

| Use | Meaning |
|---|---|
| `final` variable | Can be assigned only once |
| `final` method | Cannot be overridden in a subclass |
| `final` class | Cannot be extended |

For an object reference, `final` prevents the reference from being reassigned. It does **not** automatically make the object itself immutable.

```java
final int MAX_RETRIES = 3;
// MAX_RETRIES = 4; // Compilation error
```

## 5. Encapsulation: using a getter and setter

**Encapsulation** means keeping data and the methods that work with it together in a class, while controlling access to the data. A common approach is to make fields `private` and provide public methods where access is needed.

```java
class PrivateDemo {
    private static int b = 30;

    public static int getB() {
        return b;
    }

    public static void setB(int newValue) {
        b = newValue;
    }
}
```

Usage:

```java
PrivateDemo.setB(40);              // Update through the setter
System.out.println(PrivateDemo.getB()); // Read through the getter
```

```text
Caller
  |
  | setB(40) / getB()
  v
+--------------------------------+
|          PrivateDemo           |
|  private static int b           |
|              ^                 |
|      controlled access          |
+--------------------------------+
```

A setter can validate data before changing a field. Getters and setters are useful tools for encapsulation, but not every field must always have both.

## 6. Example based on your code

```java
package oops;

public class Modifier {
    public static void main(String[] args) {
        PublicDemo.a = 20;
        System.out.println(PublicDemo.a);

        // PrivateDemo.b = 30; // Compilation error: b is private
        PrivateDemo.setB(30);
        System.out.println(PrivateDemo.getB());
    }
}

class PublicDemo {
    public static int a = 10;
}

class PrivateDemo {
    private static int b = 30;

    public static int getB() {
        return b;
    }

    public static void setB(int b) {
        PrivateDemo.b = b;
    }
}
```

**Output**

```text
20
30
```

`PublicDemo.a` is a `public static` field, so the example accesses it through the class name. `PrivateDemo.b` is private, so `Modifier` must use the public getter/setter methods instead of accessing `b` directly.

> **Note:** `PublicDemo` and `PrivateDemo` have no class-level access modifier, so they are package-private. Their `public` members do not make those classes themselves accessible from every package.

## 7. `StackOverflowError`

A `StackOverflowError` can occur when a thread's call stack runs out of space. A common cause is recursion that continues without reaching a proper **base case**.

```java
static void repeatForever() {
    repeatForever(); // No stopping condition
}
```

This example illustrates the problem; do not run it as a normal application test. Recursion is not automatically wrong. A recursive method should have a base case that stops further recursive calls.

## 8. Quick revision

- A **package** organises related Java types.
- **Access modifiers** control where classes and members can be used.
- **Non-access modifiers** such as `static`, `abstract`, and `final` change behaviour or meaning.
- **Encapsulation** helps protect data by controlling access through class methods.
- A `StackOverflowError` can occur when the call stack is exhausted, often because of unbounded recursion.
