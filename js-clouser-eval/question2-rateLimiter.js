function createRateLimiter (limit, interval) {
    let count = 0;
    let queue = [];
    let timer = null;
    function reset () {
        count = 0;
        timer = null;
        while(queue.length > 0 && count<limit) {
            const {fn, resolve} = 
            queue.shift();
            count++;
            resolve(fn());
        }
    }
    return function(fn) {
        return new Promise((resolve, reject)=> {
            if(count<limit){
                count++;
                if(!timer) timer = 
                setTimeout (reset, interval);
                resolve(fn());
            }else {
            queue.push({fn, resolve});
            }
        });
    };
}