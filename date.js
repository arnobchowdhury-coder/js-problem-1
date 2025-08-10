const today = new Date(); //Date-->Converts a date and time to a string by using the current or specified locale.
const date = new Date('2062-10-19');
console.log(date.getMonth());//getMonth-->Gets the month of a Date object using Universal Coordinated Time (UTC).
console.log(date.getDay());//getDay-->Gets the day of the week using Universal Coordinated Time (UTC).
const specificDate = new Date(2091, 0, 26);
console.log(specificDate);
specificDate.setMonth(10);//setMonth-->Sets the month value in the Date object using Universal Coordinated Time (UTC).
console.log(specificDate.toLocaleString('en-GB'));
//toLocaleString-->Converts a date to a string by using the current or specified locale.

//unix epoc