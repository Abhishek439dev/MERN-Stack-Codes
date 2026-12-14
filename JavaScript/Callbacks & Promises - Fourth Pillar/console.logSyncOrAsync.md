console.log() is the function used to print output on the browser's console or terminal of an IDE. 
This function is not native to JavaScript means it is also not present in the official ECMAScript documentation.
This function is also provided by Runtime which can be a browser or other runtime environments like Node.js
So, if console.log is a runtime function it should also be sent to runtime first and should be executed asynchronously like the other runtime functions. Ex- setTimeout()
But, commonly console.log() is not treated in the same way as setTimeout() or other runtime functions.

This is because the console.log() function behaviour differs, it can act synchronously or asynchronously depending upon the operating system and where the output has to
print.
i) Files: if the output will print on a file like output.txt, it will work synchronously on both Windows and POSIX (Portable Operating System Interface) - UNIX based 
OS like Linux or Mac. 
ii) TTYs (Terminals): asynchronous on Windows and synchronous on POSIX.
iii) Pipes(and sockets): It refers to runtimes like Node.js. Here the console.log works synchronously on Windows and asynchronously on POSIX.
