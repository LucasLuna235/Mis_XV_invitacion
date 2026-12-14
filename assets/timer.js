const getRemainTime = deadline =>{
   let now = new Date(),
       remainTime = (new Date(deadline) - now + 1000)/1000,
       remainSeconds = ( '0'+ Math.floor(remainTime % 60)).slice(-2),
       remainMinutes = ( '0'+ Math.floor(remainTime / 60 % 60)).slice(-2),
       remainHours =   ( '0'+ Math.floor(remainTime / 3600 % 24)).slice(-2), 
       remainDays =   Math.floor(remainTime / (3600 * 24)) 
        
    return{
        remainTime,
        remainSeconds,
        remainMinutes,
        remainHours,
        remainDays
    }   

};

const countdown = (deadline,elem,finalMessage)=>{
    // const el = document.getElementById(elem);

    const days = document.getElementById('days');
    const hours = document.getElementById('hours');
    const minutes = document.getElementById('minutes');
    const seconds = document.getElementById('seconds');

    const timerUpdate = setInterval(()=>{
        let t = getRemainTime(deadline);
        // el.innerHTML= `Dias:  ${t.remainDays} | Horas: ${t.remainHours} | Minutos: ${t.remainMinutes} | Segundos: ${t.remainSeconds}`;
        if(t.remainTime <= 1){
           clearInterval(timerUpdate)
        //    el.innerHTML = finalMessage;
             days.innerHTML='00';
             hours.innerHTML='00';
             minutes.innerHTML='00';
             seconds.innerHTML='00';
             return;
        }
        days.innerHTML= t.remainDays;
        hours.innerHTML = t.remainHours;
        minutes.innerHTML = t.remainMinutes;
        seconds.innerHTML = t.remainSeconds;
    },1000);
}

// console.log(getRemainTime('Oct 08 2026 02:52:55 GMT-0600'));
countdown('Feb 15 2027 14:32:48 GMT-0600','Tiempo terminado');