function mySetInterval (callback, delay){
let timerId = null;
function tick(){
    callback();
    timerId = setTimeout(tick, delay);
}
timerId = setTimeout(tick, delay);
return{
    id : timerId,
    clear() {
        clearTimeOut(timerId);
    }
};
}