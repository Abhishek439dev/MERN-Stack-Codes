function Download(url, cb){
    console.log("Downloading data from", url);
    setTimeout(function exec(){
        console.log("Downloading completed in 5 sec.");
        let content = "ABCDEF";
        cb(content);
    }, 5000);
}

Download("www.xyz.com", function cb(data){
    console.log("Downloaded data is",data);
});