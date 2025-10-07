const enddate=new Date("23 Sep,2024 20:00:00").getTime();
const startdate=new Date().getTime();

function updatetimer(){
    const now=new Date().getTime();
    const distancecovered=now.startdate;
    const distancepending=enddate-now;
    const days=Math.floor(distancepending/(24*60*60*1000));
    const hrs=Math.floor((distancepending%(24*60*60*1000)/(60*60*1000)));
    const min=Math.floor((distancepending%(60*60*1000))/(60*1000));
    const sec=Math.floor((distancepending%(60*1000))/(1000));
    //populate karn HI UI ME
    document.getElementById("Days").innerHTML=days;
        document.getElementById("Hrs").innerHTML=hrs;
    document.getElementById("Min").innerHTML=min;
    document.getElementById("Sec").innerHTML=sec;


}
setInterval(updatetimer,1000);