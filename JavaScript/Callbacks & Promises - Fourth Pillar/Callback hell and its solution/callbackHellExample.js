/*In this example, we have created three dummy functions. The first fuction is a downloading function which gives a feeling that some file is downloading. The second function
is another dummy function which is intended to write the name of the downloaded file into a text file. The third function is a dummy uploading function which gives a sense of 
uploading that text file to another website. 
These functions are time taking, thus to provide a sense of real functions they use a setTimeout function which delays the function execution by a few seconds and makes it
feel like the process is going on like downloading, uploading, writing.

All the functions execute one another starting from the downloading of a file, then writing its name in a text file and finally uploading that text file to a url.*/
function Download(url, cb){
    console.log("Starting downloading from url", url);
    setTimeout(function exec(){
        console.log("Downloading completed in 4.0 sec.");
        let content = "Unstopable.mp3 by Sia 320kbps pagalworld.com"
        cb(content); 
    },4000);
}

function writeContent(data, cb){
    console.log(`writing the file name ${data} in a file`);
    setTimeout(function exec(){
        console.log("Writing completed in 3.0 sec.");
        let fileName = "Songs.txt";
        cb(fileName);
    },3000);
}

function uploadingFile(url, file, cb){
    console.log(`Uploading the ${file} to ${url}`);
    setTimeout(function exec(){
        console.log("Uploading completed in 2.0 sec.");
        let response = "Sucessfully";
        cb(response);
    },2000);
}

/*here we are calling all the functions one by one and passing the callback function as well which they need as argument. As we can see the calling of these functions with
their callbacks has resulted in a clutered code which is hard to read. Although it works flawlessly but its hard to read and understand. This is called as callback hell.*/
Download("www.pagalworld.com", function downloadProcess(name){
    console.log("Downloaded file is", name);
    writeContent(name, function writingProcess(Filename){
        console.log("Writing the content into file",Filename);
        uploadingFile("www.MygDrive.com", Filename, function uploadingProcess(response){
            console.log("File uploaded", response);
        });
    });
});

/*
Output:
Starting downloading from url www.pagalworld.com
Downloading completed in 4.0 sec.
Downloaded file is Unstopable.mp3 by Sia 320kbps pagalworld.com
writing the file name Unstopable.mp3 by Sia 320kbps pagalworld.com in a file
Writing completed in 3.0 sec.
Writing the content into file Songs.txt
Uploading the Songs.txt to www.MygDrive.com
Uploading completed in 2.0 sec.
File uploaded Sucessfully
*/
