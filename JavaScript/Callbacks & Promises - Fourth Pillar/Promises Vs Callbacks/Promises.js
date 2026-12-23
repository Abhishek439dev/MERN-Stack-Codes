function DownloadByPromise(url){
    return new Promise(function executor(resolve, reject){
        console.log("Started Downloading from", url);
        setTimeout(function exec(){
            console.log("Downloading completed in 5 sec.");
            let content = "ABCDEF";
            resolve(content);
        }, 5000);
    })
}

DownloadByPromise("www.xyz.com")
.then(
    function onFulfillment(value){
        console.log("Downloaded content is",value);
    }
);