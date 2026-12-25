//In this program, I have wrote the same logic using Promises instead of Callbacks. This code is much cleaner and understandable as compared to the one with callbacks.
function Download(url){
    return new Promise(function executor(resolve, reject){
        console.log("Starting downloading from url", url);
        setTimeout(function exec(){
            console.log("Downloading completed in 4.0 sec.");
            let content = "Unstopable.mp3 by Sia 320kbps pagalworld.com"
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

Download("www.PagalWorld.com")
.then(
    function downloadProcess(name){
        console.log("Downloaded file is", name);
        return writeContent(name);
    }
)

.then(
    function writingProcess(Filename){
        console.log("Wrote the content into file",Filename);
        return uploadingFile("www.MygDrive.com", Filename);
    }
)

.then(
    function uploadingProcess(result){
        console.log("File uploaded",result);
    }
)
