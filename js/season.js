//季節の日付設定 =============================================
var m = new Date(); //今日の日時を取得
var this_year = m.getFullYear(); //今年の年号（西暦）を取得
var n;
var x;


     // 春1 桜/蝶 ===============
        n = Date.parse(this_year + "/" + "3/16");
　　　　　// 3月16日のミリ秒を取得
        x = (m - n) / 1000 / 60 / 60 / 24;
　　　　　// 今日のミリ秒から3月16日のミリ秒を引いてミリ秒を１日単位に変換
　　　　　// xが0より大きければ過去の日付、0より小さければ未来の日付
        var spr1 = Math.floor(x); 
　　　　　// xを整数化して変数に代入

        n = Date.parse(this_year + "/" + "4/15");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var spr2 = Math.floor(x);

     // 春2 金魚/鯉 ===============
        n = Date.parse(this_year + "/" + "4/16");
　　　　　// 3月1日のミリ秒を取得
        x = (m - n) / 1000 / 60 / 60 / 24;
　　　　　// 今日のミリ秒から3月1日のミリ秒を引いてミリ秒を１日単位に変換
　　　　　// xが0より大きければ過去の日付、0より小さければ未来の日付
        var spr3 = Math.floor(x); 
　　　　　// xを整数化して変数に代入

        n = Date.parse(this_year + "/" + "5/31");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var spr4 = Math.floor(x);

     // 夏1 紫陽花/雨 ===============
        n = Date.parse(this_year + "/" + "6/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var sum1 = Math.floor(x);

        n = Date.parse(this_year + "/" + "6/31");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var sum2 = Math.floor(x);

     // 夏2 雲/海 ===============
        n = Date.parse(this_year + "/" + "7/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var sum3 = Math.floor(x);

        n = Date.parse(this_year + "/" + "8/31");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var sum4 = Math.floor(x);

     // 秋1 紅葉/菊 ===============
        n = Date.parse(this_year + "/" + "9/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var aut1 = Math.floor(x);

        n = Date.parse(this_year + "/" + "9/30");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var aut2 = Math.floor(x);

     // 秋2 ハロウィーン ===============
        n = Date.parse(this_year + "/" + "10/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var aut3 = Math.floor(x);

        n = Date.parse(this_year + "/" + "10/31");
        x = (m - n) / 1000 / 60 / 60 / 24;
var aut4 = Math.floor(x);

     // 秋3 紅葉/菊 ===============
        n = Date.parse(this_year + "/" + "11/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var aut5 = Math.floor(x);

        n = Date.parse(this_year + "/" + "11/30");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var aut6 = Math.floor(x);

     // 冬1 クリスマス ===============
        n = Date.parse(this_year + "/" + "12/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var win1 = Math.floor(x);

        n = Date.parse(this_year + "/" + "12/31");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var win2 = Math.floor(x);

     // 冬2 お正月 ===============
        n = Date.parse(this_year + "/" + "1/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var win3 = Math.floor(x);

        n = Date.parse(this_year + "/" + "1/31");
        x = (m - n) / 1000 / 60 / 60 / 24;
var win4 = Math.floor(x);

     // 冬3 松/梅 ===============
        n = Date.parse(this_year + "/" + "2/1");
        x = (m - n) / 1000 / 60 / 60 / 24;
        var win5 = Math.floor(x);

        n = Date.parse(this_year + "/" + "3/15");
        x = (m - n) / 1000 / 60 / 60 / 24;
var win6 = Math.floor(x);


$(function(){if ((spr1 >= 0) && (spr2 <= 0)){

    // 春1に表示したい内容
    $('body').attr("class","cherry");
  } else if ((spr3 >= 0) && (spr4 <= 0)){

    // 春2に表示したい内容
    $('body').attr("class","spr");
  } else if ((sum1 >= 0) && (sum2 <= 0)){

    // 夏1に表示したい内容
    $('body').attr("class","rain");
  } else if ((sum3 >= 0) && (sum4 <= 0)){

    // 夏2に表示したい内容
    $('body').attr("class","sum");
  } else if ((aut1 >= 0) && (aut2 <= 0)){

    // 秋1に表示したい内容
    $('body').attr("class","aut");
  } else if ((aut3 >= 0) && (aut4 <= 0)){

    // 秋2に表示したい内容
    $('body').attr("class","halloween");
  } else if ((aut5 >= 0) && (aut6<= 0)){

    // 秋3に表示したい内容
    $('body').attr("class","aut");
  } else if ((win1 >= 0) && (win2 <= 0)){

    // 冬1に表示したい内容
    $('body').attr("class","christmas");
  } else if ((win3 >= 0) && (win4 <= 0)){

    // 冬2に表示したい内容
      $('body').attr("class","newyear");
} else if ((win5 >= 0) && (win6 <= 0)){

    // 冬2に表示したい内容
    $('body').attr("class","win");
}
	    });	     
