function runSequential(tasks, delay){
const result =[];
let index=0;
return new Promise((resolve, reject) =>
{
    function runNext() {
        if(index >= tasks.length) return
        resolve(results);
        const tasks = tasks[index];
        tasks()
        .then(res => {
            result.push(res);
            index++;
            setTimeout(runNext, delay);
        })
        .catch(err=> reject(err));
    }
    runNext();
});
}