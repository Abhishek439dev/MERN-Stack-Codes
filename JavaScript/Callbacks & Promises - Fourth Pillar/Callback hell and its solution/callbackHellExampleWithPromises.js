//In this program, I have wrote the same logic using Promises instead of Callbacks. This code is much cleaner and understandable as compared to the one with callbacks.
function Download(url){
    //the remaining code of the functions is similar except the change that these functions return promise objects. 
    return new Promise(function executor(resolve, reject){
        console.log("Starting downloading from url", url);
        setTimeout(function exec(){
            console.log("Downloading completed in 4.0 sec.");
            let content = "Unstopable.mp3 by Sia 320kbps pagalworld.com"
            //here instead of calling the callbacks we can call the state changing functions like resolve() or reject(). These functions are implemented with similar logic as of the callbacks in the .then function.
            resolve(content); 
        },4000);
    });
}

function writeContent(data){
    return new Promise(function executor(resolve, reject){
        console.log(`writing the file name ${data} in a file`);
        setTimeout(function exec(){
            console.log("Writing completed in 3.0 sec.");
            let fileName = "Songs.txt";
            resolve(fileName);
        },3000);
    });
}

function uploadingFile(url, file){
    return new Promise(function executor(resolve, reject){
        console.log(`Uploading the ${file} to ${url}`)
        setTimeout(function exec(){
            console.log("Uploading completed in 2.0 sec.");
            let response = "Sucessfully";
            resolve(response);
        },2000);
    });
}

//defining the state handler functions using .then for each function while calling them and passing the required values.
Download("www.PagalWorld.com")
//this is the first .then function which defines the state handling functions for Download() function.
.then(
    //only one function is defined which acts as the onFulfilment() function.
    function downloadProcess(name){
        console.log("Downloaded file is", name);
        //As the second function writeContent() also returns a Promise object it can also have a set of state handler functions.
        //here the state handling function calls the second function and returns it. This statement connects the onFulfillment function of this promise with the onFulfillment 
        //function of second promise (returned by second function writeContent).
        return writeContent(name);
    }
)
//defining state handling functions for Promise returned by second function.
.then(
    function writingProcess(Filename){
        console.log("Wrote the content into file",Filename);
        //calling and returning the third function which connects this Promise's onFulfillment function with that of the third function.
        return uploadingFile("www.MygDrive.com", Filename);
    }
)
//defining state handling functions for Promise returned by third function.
.then(
    function uploadingProcess(result){
        console.log("File uploaded",result);
    }
)

/*
Output:
Starting downloading from url www.PagalWorld.com
Downloading completed in 4.0 sec.
Downloaded file is Unstopable.mp3 by Sia 320kbps pagalworld.com
writing the file name Unstopable.mp3 by Sia 320kbps pagalworld.com in a file
Writing completed in 3.0 sec.
Wrote the content into file Songs.txt
Uploading the Songs.txt to www.MygDrive.com
Uploading completed in 2.0 sec.
File uploaded Sucessfully
*/
