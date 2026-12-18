Single threaded:
JavaScript is a single threaded language which means, it has one main execution thread or call stack so it runs one code at a time in a sequence. Unlike multithreaded
languages like java which can create a new thread to execute another task in parallel, javascript executes the functions in a sequence-wise manner. 

Sync nature:
JavaScript is synchronous in nature which means it will execute the code line by line and wait for the code to finish if a block of code is taking time to execute.
This makes the javascript code blocking but this nature of javaScript is only limitied for the native javascript code i.e. the code which is present in the ECMAScript
documentation like loops, conditional statements etc. 

Async nature:
The code which is not native to JavaScript and provided by runtime like node.js or dino or browser is non-blocking. JavaScript does not wait for such code it skips this
code and moves to next line. If this code takes time to execute, this block of code is sent to the runtime, where it waits until the call stack(which executes all the 
functions one by one) and global code finishes executing. 
After the time-taking code waits for the specified time in the runtime, it is sent to the callback-queue for execution once the call stack and global code finished.
The event-loop keeps checking for any function in the call-stack or any global piece of code to execute, if there's any, it will execute first then only the runtime
code will run.

Example of such runtime code is setTimeout() function. 
* It is a time taking function as it waits for a specified time before executing the specified function. 
* So, once this code line is encountered in the program, it is sent to the runtime to wait for the appropriate time while the next line of code in program executes.
* Once, the function has spent the specified time in the runtime it is not immediately executed. 
* It is sent to the callback-queue where it waits till all the other functions and global code finishes execution. An event-loop continuously checks for the call-stack and
global code to be empty because then only the callback-queue code can execute. 
* Once the call stack and global code is empty, the callback-queue code executes, thus the output of the runtime code like setTimeout is seen at the last.

<img width="1280" height="829" alt="js program execution" src="https://github.com/user-attachments/assets/f51eb316-e6f6-472a-9174-fd52fd0d1099" />
