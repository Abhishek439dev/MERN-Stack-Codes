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


Download("www.pagalworld.com", function downloadProcess(name){
    console.log("Downloaded file is", name);
    writeContent(name, function writingProcess(Filename){
        console.log("Writing the content into file",Filename);
        uploadingFile("www.MygDrive.com", Filename, function uploadingProcess(response){
            console.log("File uploaded", response);
        });
    });
});