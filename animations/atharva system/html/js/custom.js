$(document).ready(function(){
	$(window).resize(function(){
		if($(window).width() > 767){
			$(".slide-toggle").hide();
			$("nav ul li").css("display", "inline-block");
			$("nav").show();
		}
		else{
			$(".slide-toggle").show();
			$("nav").hide();	
		}
	});
	$(".slide-toggle").on('click',function(e){
		e.preventDefault();
		$("nav").slideToggle("slow");
		$("nav ul li").css("display","block");
	});
	$(".scroll-arrow").click(function(e){
		e.preventDefault();
		$("html, body").animate({scrollTop: 0},"slow");
		return false;
	});
	$(window).scroll(function(){
		if($(window).scrollTop() > 1){
			$(".scroll-arrow").show();
		}
		else{
			$(".scroll-arrow").hide();	
		}
	});
	$(".silde-arrow").click(function(e){
		e.preventDefault();
		$("html, body").animate({scrollTop: $(".services").offset().top}, "slow");
	});
});