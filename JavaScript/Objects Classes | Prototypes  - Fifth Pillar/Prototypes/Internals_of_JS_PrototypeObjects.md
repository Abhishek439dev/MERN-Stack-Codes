How the Prototypes and Objects in JavaScript work internally ?

Internally JavaScript has an important Function called as 'Object'. There's an unnamed object also present internally. The function 'Object' is connected with the unnamed
object via Object.prototype and the unnamed object is connected with the function 'Object' via Object.prototype.constructor.
The unnamed object has a number of important foundational methods like toString(), valueOf(), isPrototype() etc.

On the other side where we can write our code, create classes and objects, when we create a function-constructor or class (Which is also a function internally), an unnamed
object also creates. The class is linked with this unnamed object and the object is linked to the class in the similar manner as internally linked.
We can add properties or methods (variables or functions) in the unnamed object through syntax,
className.prototype.<propertyName> = implementation of variable or function.

There is a link between the unnamed object present internally and the unnamed object created after the creation of the class or function constructor.

When we create a new empty object of the class using new keyword, this object links to the unnamed object of the class. 

If we search for a function or variable upon the newly created object, javascript first searches for that property within that object. If it is not found there then it
searches for that property in the unnamed object of the class, if it is not present there as well it moves deeper to check the unnamed object present internally. If it is
not found in that object as well then that value is returned 'undefined'.

These unnamed objects connecting to the class, function Object, with each other and with the object instances created via 'new' keyword are called "Prototypes". These 
prototype objects acts as shared storage for storing methods and properties.
In this manner the objects and classes are connected with each other.

<img width="2560" height="1652" alt="photo_2027-01-01_22-51-47" src="https://github.com/user-attachments/assets/2e40d091-e83f-42f1-b3ed-11f4c3ac40ac" />
