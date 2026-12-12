callback functions have two drawbacks.
i) callback hell
ii) inversion of control

i) callback hell: when multiple asynchronous callback functions( functions which don't return their output immediately) are nested one under another, it makes the code
  pushed to the right side creating a pyramid like shape. This makes the code very hard to read and understand. Although there is no problem in the working and performance
  of the code. So, callback hell is a readability problem.

ii) inversion of control: This is a more serious problem that the callback hell. With callbacks, the control of callback functions goes to the higher order functions. 
  The HOF can use a callback as per the need, the HOF decides when to invoke the function and how it should be called. This transfers all the control from the callback
  function to the external code. 
  In a multiple team environment where one team creates a function and another team uses it, this can result in a big problem as the team which have created the callback
  may not know about how the function is being used by another team.
