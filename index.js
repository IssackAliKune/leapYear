function leapYear(year){
    if (year % 4 === 0){
        if (year % 100 === 0){
            if (year % 400 === 0){
                return "A leap year";
                } else {
                return "Not a leap year";
            }
        } else {
            return "A leap year.";
        }
    } else {
        return "Not a leap year";
    }
    
}
console.log(leapYear(2021));