//This is a dummy downloading function which gives a feel that some data is downloading with the help of a setTimeout() which delays the further execution of code.
//Here the function Download takes two arguments where the second one is a callback function. 
function Download(url, cb){
    console.log("Downloading data from", url);
    //this setTimeout() function delays the further statements execution by 5 seconds(to give a feel that downloading has taken some time). It then calls the callback with an argument passed to it.
    setTimeout(function exec(){
        console.log("Downloading completed in 5 sec.");
        let content = "ABCDEF";
        cb(content);  //calling the callback.
    }, 5000);
}

//calling the function and defining the callback for the Download HOF.
Download("www.xyz.com", function cb(data){
    console.log("Downloaded data is",data);
});

/*
Output:
1) Downloading data from www.xyz.com
(after 5 sec)
2) Downloading completed in 5 sec.
3) Downloaded data is ABCDEF
*/

/*
PROBLEM: The problem with callbacks is that the control of the callbacks is transferreed to the HOFs, the HOF decides when to call, how to call, whether to call and where to call
the callback function. This is called Inversion of control.
*/
