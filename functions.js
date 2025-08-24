//פונקציה לחישוב אורך קטע  על פי 2 נקודות
function destination(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}
//פונצקיה לחשוב ערך זווית
function AngleCalculation(a,b,c){
    let cosC = (a*a + b*b - c*c) / (2 * a * b);
    let angleC = Math.acos(cosC); 
    //החזרה במעלות
    return angleC * (180 / Math.PI); 
}