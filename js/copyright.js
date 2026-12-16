/*jshint bitwise: false*/

function ShowNowYear() {
    var now = new Date();
    var year = now.getFullYear();
    document.write(year);
}

function ShowModified() {
    var modified = new Date(document.lastModified);
    var y = modified.getFullYear();
    var m = modified.getMonth() + 1;
    var d = modified.getDate();
    document.write(y + "年" + m + "月" + d + "日");
}

function ShowModifiedEn() {
    var modified = new Date(document.lastModified);
    var yy = modified.getFullYear();
    var mm = modified.getMonth();
    var dd = modified.getDate();
    var MonthNames =["January","February","March","April","May","June","July","August","September","October","November","December"];
    switch(dd){
    case 1:
    case 21:
    case 31:
	document.write(dd + "st/" + MonthNames[mm] + "/" + yy);
	break;
    case 2:
    case 22:
	document.write(dd + "nd/" + MonthNames[mm] + "/" + yy);
	break;
    case 3:
    case 23:
	document.write(dd + "rd/" + MonthNames[mm] + "/" + yy);
	break;
    default:
	document.write(dd + "th/" + MonthNames[mm] + "/" + yy);
	break;
    }
}
