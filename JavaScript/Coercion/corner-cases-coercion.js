//ToString abstract operation. To mimic ToString we can concatenate the argument or value with an empty string. "" + value

//ToString converts 0 or -0 to "0".
console.log("" + 0); // 0 -> "0"
console.log("" + (-0)); // -0 -> "0"

//ToString converts array to a string, removing the square brackets and making all the content a string including the commas.
console.log("" + []); // [] -> "" (empty string)
console.log("" + [1,2,3]); // 1,2,3

//object type values in ToString undergo ToPrimitive first. An object with string hint will call toString() method first returning "[object Object]".
console.log("" + {}); // [object Object]

//null and undefined values are completely removed from the output by ToString abstract operation.
console.log("" + [null, undefined]); // ,
console.log("" + [1,2,null,4]); // 1,2, ,4


//ToNumber abstract operation.
console.log(0 - "010"); // 0 - 10 = -10  ("010" -> decimal number conversion)
console.log(0 - "o10"); // 0 - NaN = NaN
console.log(0 - 010); // 0 - 8 = -8 (010 -> octal number conversion).
console.log(0 - "0xb"); // 0 - 11 = -11 ("0xb" -> 0xb -> hexadecimal number conversion).
console.log(0 - 0xb); // 0 - 11 = -11 (0xb -> hexadecimal number conversion).

//ToNumber converts empty arrays into 0.
console.log([] - 1); // 0 - 1 = -1
console.log([""] - 1); // 0 - 1 = -1
console.log(["0"] -1); // 0 - 1 = -1
