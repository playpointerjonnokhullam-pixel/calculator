function calculate(){
    let values = [
        parseFloat(document.getElementById('v1').value) || 0,
        parseFloat(document.getElementById('v2').value) || 0,
        parseFloat(document.getElementById('v3').value) || 0,
        parseFloat(document.getElementById('v4').value) || 0,
        parseFloat(document.getElementById('v5').value) || 0
    ];

    let avg = values.reduce((a,b)=>a+b,0)/values.length;
    let gpy = avg/6;
    let variance = values.reduce((sum,v)=>sum + Math.pow(v-avg,2),0)/values.length;
    let sd = Math.sqrt(variance);
    let cv = avg===0 ? 0 : (sd/avg)*100;

    document.getElementById('avg').innerText = 'Average: '+avg.toFixed(4);
    document.getElementById('gpy').innerText = 'G.P.Y: '+gpy.toFixed(4);
    document.getElementById('cv').innerText = 'CV%: '+cv.toFixed(2)+'%';
}