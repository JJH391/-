$(function () {

    $(".dropdown > ul").hover(function () {
        $(".dropdown li ul").stop().slideDown(300);
    }, function () {
        $(".dropdown li ul").stop().slideUp(300);
    });

    var num = 0;

    setInterval(function () {
        num++;
        $(".slide_box").animate({ top: -300 * num }, 800, function () {
            if (num == 3) {
                num = 0;
                $(this).css("top", 0);
            }
        });
    }, 3000);

    $(".tab_menu a").click(function () {
        $(this).addClass("on").siblings().removeClass("on");
        $(".tab_box").removeClass("on").eq($(this).index()).addClass("on");
        return false;
    });

    $(".popup_open").click(function () {
        $("#popup").show();
        return false;
    });

    $(".popup_close").click(function () {
        $("#popup").hide();
        return false;
    });

});
