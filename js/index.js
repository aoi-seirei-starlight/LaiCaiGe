let okBool = true;
let isPlay = false; 
let audioLength = 0;

$(function(){
	//移动设备适配
	if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
	
	  var meta = document.createElement('meta');
	  meta.name = 'viewport';
	  meta.content = 'width=device-width, height=device-height, initial-scale=1.0, user-scalable=no, shrink-to-fit=yes';
	  document.getElementsByTagName('head')[0].appendChild(meta);
	}
	  
	//数据合法性
	if (!getQueryVariable("id") || !getQueryVariable("time") || !getQueryVariable("length")) {
		okBool = false;
		document.getElementById("error").innerHTML = "错误_500";
		return;
	}
	
	var a = ""
	
	//打印audioDom
	let audioDom = document.createElement('Audio');
	// id模式
	// audioDom.src = "http://music.163.com/song/media/outer/url?id=" + getQueryVariable("id");
	audioDom.src = getQueryVariable("vipurl");
	audioDom.id = "audio";
	// audioDom.controls = "controls";
	document.getElementById("par").appendChild(audioDom);
	
	//初始化场景
	var length = getQueryVariable("length");
	$(".ctl>span").eq(1).html(parseInt(length/600)+":"+parseInt((length%600)/10));
	$("#mainBtn").on("click",function(){
		Play();
	});
	let musicDom = $("#audio")[0]
	musicDom.load();
	musicDom.oncanplay = function(){
		audioLength = musicDom.duration;
		$(".loading").css("display","none");
		$(".main").css("display","block");
	}
	//离开页面时使用
	document.addEventListener('visibilitychange', function() {
		if (document.visibilityState == 'hidden') {
			normal_title = document.title;
			document.title = '记得回来哦~';
			if(isPlay) $("#audio")[0].pause();
		} else {
			document.title = normal_title;
			if(isPlay) $("#audio")[0].play();
		}
	});
});

function Play() {
	if (!okBool) {
		return;
	}
	//图片控制
	SwitchImg(1);
	//音频控制
	let audioDomHtml = document.getElementById("audio");
	let playOnTime = getQueryVariable("time");
	let length = getQueryVariable("length");
	if(playOnTime > audioLength){
		audioDomHtml.currentTime = 0;
	}else{
		audioDomHtml.currentTime = playOnTime;
	}
	audioDomHtml.play();
	isPlay = true;
	//播放计时器
	okBool = false;
	var time = 0;
	var a = setInterval(function() {
		time++;
		$(".ctl>span").eq(0).html(parseInt(time/600)+":"+parseInt((time%600)/10)+"."+parseInt((time%600)%10));
		$(".ctl>div>div").css("width",(time/length)*100+"%")
		if (time >= length) {
			SwitchImg(2);
			audioDomHtml.pause();
			isPlay = false;
			okBool = true;
			clearInterval(a);
		}
	}, 100);
}

//工具
function getQueryVariable(variable) {
	var query = window.location.search.substring(1);
	var vars = query.split("&");
	for (var i = 0; i < vars.length; i++) {
		var pair = vars[i].split("=");
		if (pair[0] == variable) {
			return pair[1];
		}
	}
	return (false);
}
function SwitchImg(num){
	let imgJQDom = $(".main>img");
	for (var i = 0; i < imgJQDom.length; i++) {
		imgJQDom.eq(i).css("display","none");
	}
	$(".main>img").eq(num).css("display","block");
}
