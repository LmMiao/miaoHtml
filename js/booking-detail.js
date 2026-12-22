var dataId = $(".id").text();
var dataEmail = $(".email").text();
var dataFirstname = $(".firstname").text();
var dataLastname = $(".lastname").text();
var urlTokens = dataId + '###' + dataEmail + '###' + dataFirstname + '###' + dataLastname;
var encryptedText = '';
var encodedURL = '';
var baseUrl = 'https://booking.lavividhair.com/lvGood';
var latitude = '';
var longitude = '';
// 获取链接中的参数
function GetQueryString(name) {
	var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
	var r = window.location.search.substr(1).match(reg);
	var context = "";
	if (r != null)
		context = decodeURIComponent(r[2]);
	reg = null;
	r = null;
	return context == null || context == "" || context == "undefined" ? "" : context;
};

// 验证
var show_num = [];

function randomColor() { //得到随机的颜色值
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	return "rgb(" + r + "," + g + "," + b + ")";
}
// 页面滚动
$(window).scroll(function() {
	var hHeight = $(window).height();
	var top = $(window).scrollTop();
	if (top > 300) {
		$(".myProBookBut").addClass("act")
	} else {
		$(".myProBookBut").removeClass("act")
	}
});
$(function() {
	$(".salonNavBut").each(function() {
		var thisIdx = $(this).children('.salonNav.active').index();
		$(this).siblings('.salonTab').children('.salonTab-li').eq(thisIdx).show();
	})
	$(".salonNav").click(function() {
		var _this = $(this);
		var thisIdx = $(this).index();
		_this.addClass('active').siblings().removeClass('active');
		$(this).parent().siblings('.salonTab').children('.salonTab-li').hide();
		$(this).parent().siblings('.salonTab').children('.salonTab-li').eq(thisIdx).fadeIn();
	})
	$(".share").click(function() {
		$(".shareBg").fadeIn();
		$(".shareBox").fadeIn();
	})
	$(".shareBg").click(function() {
		$(".shareBg").fadeOut();
		$(".shareBox").fadeOut();
	})
})
var detailVue = new Vue({
	el: "#detailPage",
	data: {
		baseUrls: '',
		customerName: '',
		phone: '',
		isShop: true,
		findShopData: {},
		tonyServiceData: {},
		shopTonyList: {},
		findTonyData: {},
		portfolioData: {},
		isService: false,
		isDateTime: true,
		isSubmit: false,
		// 预约
		isOrderShow: false,
		// 预约 - 服务列表
		productServiceBOList: [],
		// 预约 - 选中的服务列表
		serviceArray: [],
		serviceIdArray: [],
		// 预约 - tony列表
		tonyBOList: [],
		tonyId: '',
		tonyName: '',
		// 预约 - 时间
		tonyReserveTimeBOList: [],
		tonyReserveTimeHourBOList: [],
		// 预约 - 选中的时间
		reserveStartTime: '',
		reserveTime: '',
		weekData: '',
		// 预约 - 店铺列表
		shopBOList: [],
		shopId: '',
		shopName: '',
		// 总价
		allMny: 0,
		// 总时长
		allDate: 0,
		verify: '',
		customerName: '',
		phone: '',
		yanzhengma: [],
		isShowButton: false,
		bookNowShow: false
	},
	created() {
		encryptedText = this.encryptWithAES(urlTokens, "ajxkidjdfsioufxoivsdxzffjsdioo32");
		encodedURL = encodeURIComponent(encryptedText);
		this.baseUrls = baseUrl;
		if(encodedURL){
			if (GetQueryString('shopId')) {
				this.findShopInfo();
				this.queryTonyServiceList();
				this.getTonyByShop();
				this.shopId = GetQueryString('shopId');
				this.isShop = true;
			} else if (GetQueryString('tonyId')) {
				this.findTonyInfo();
				this.tonyServiceList();
				this.tonyId = GetQueryString('tonyId');
				this.isShop = false;
			}
			this.getCurrentLocation();
		}else{
			window.location.href = '/Anmelden?back=https%3A%2F%2Fwww.lavividhair.de%2Fcontent%2Fbooking-77'
		}

	},
	methods: {
		encryptWithAES(text, secretKey) {
		    // 将密钥转换为与 Java 中相同长度的字节
		    var key = CryptoJS.enc.Utf8.parse(secretKey);
		    
		    // 进行 AES 加密
		    var encrypted = CryptoJS.AES.encrypt(text, key, {
		        mode: CryptoJS.mode.ECB,
		        padding: CryptoJS.pad.Pkcs7
		    });
		
		    // 返回 Base64 编码的字符串
		    return encrypted.toString();
		},
		// 验证
		clickDraw() {
			this.draw(show_num);
		},
		draw(show_num) {
			var canvas_width = 100;
			var canvas_height = 40;
			var canvas = document.getElementById("canvas"); //获取到canvas的对象，演员
			var context = canvas.getContext("2d"); //获取到canvas画图的环境，演员表演的舞台
			canvas.width = canvas_width;
			canvas.height = canvas_height;
			var sCode = "A,B,C,E,F,G,H,J,K,L,M,N,P,Q,R,S,T,W,X,Y,Z,1,2,3,4,5,6,7,8,9,0";
			var aCode = sCode.split(",");
			var aLength = aCode.length; //获取到数组的长度

			for (var i = 0; i <= 3; i++) {
				var j = Math.floor(Math.random() * aLength); //获取到随机的索引值
				var deg = Math.random() * 30 * Math.PI / 180; //产生0~30之间的随机弧度
				var txt = aCode[j]; //得到随机的一个内容
				show_num[i] = txt.toLowerCase();
				var x = 10 + i * 20; //文字在canvas上的x坐标
				var y = 20 + Math.random() * 8; //文字在canvas上的y坐标
				context.font = "bold 23px 微软雅黑";

				context.translate(x, y);
				context.rotate(deg);

				context.fillStyle = randomColor();
				context.fillText(txt, 0, 0);

				context.rotate(-deg);
				context.translate(-x, -y);
			}
			this.yanzhengma = show_num;
			for (var i = 0; i <= 5; i++) { //验证码上显示线条
				context.strokeStyle = randomColor();
				context.beginPath();
				context.moveTo(Math.random() * canvas_width, Math.random() * canvas_height);
				context.lineTo(Math.random() * canvas_width, Math.random() * canvas_height);
				context.stroke();
			}
			for (var i = 0; i <= 30; i++) { //验证码上显示小点
				context.strokeStyle = randomColor();
				context.beginPath();
				var x = Math.random() * canvas_width;
				var y = Math.random() * canvas_height;
				context.moveTo(x, y);
				context.lineTo(x + 1, y + 1);
				context.stroke();
			}
		},
		closeOrder() {
			this.isOrderShow = false;
			this.isService = false;
			this.isDateTime = true;
			this.isSubmit = false;
			// 预约
			this.isOrderShow = false;
			// 预约 - 服务列表
			this.productServiceBOList = [];
			// 预约 - 选中的服务列表
			this.serviceArray = [];
			this.serviceIdArray = [];
			// 预约 - tony列表
			this.tonyBOList = [];
			this.tonyId = GetQueryString('tonyId') ? GetQueryString('tonyId') : '';
			// 预约 - 时间
			this.tonyReserveTimeBOList = [];
			this.tonyReserveTimeHourBOList = [];
			// 预约 - 选中的时间
			this.reserveStartTime = '';
			this.reserveTime = '';
			this.weekData = '';
			this.shopBOList = [];
			this.shopId = GetQueryString('shopId') ? GetQueryString('shopId') : '';
			this.reserveChooseChange()
		},
		// 获取用户经纬度
		getCurrentLocation() {
			if ("geolocation" in navigator) {
				// 获取位置信息
				navigator.geolocation.getCurrentPosition(
					function(position) {
						latitude = position.coords.latitude;
						longitude = position.coords.longitude;
						detailVue.reserveChooseChange();
					},
					function(error) {
						switch (error.code) {
							case error.PERMISSION_DENIED:
								alert("用户拒绝了位置信息请求。");
								break;
							case error.POSITION_UNAVAILABLE:
								alert("位置信息不可用。");
								break;
							case error.TIMEOUT:
								alert("获取位置信息超时。");
								break;
							case error.UNKNOWN_ERROR:
								alert("发生未知错误。");
								break;
						}
						detailVue.reserveChooseChange();
					}
				);
			} else {
				alert("对不起，您的浏览器不支持地理位置信息获取。");
				detailVue.reserveChooseChange();
			}
		},
		// 店铺主页
		findShopInfo() {
			$.ajax({
				type: "GET",
				url: baseUrl + "/lv/shop/findShopInfo",
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},
				data: {
					shopId: GetQueryString('shopId')
				},
				success: function(res) {
					if (res.code == 0) {
						detailVue.findShopData = res.data
					}
				}
			});
		},
		// 店铺服务列表
		queryTonyServiceList() {
			$.ajax({
				type: "GET",
				url: baseUrl + "/lv/shop/queryTonyServiceList",
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},

				data: {
					shopId: GetQueryString('shopId')
				},
				success: function(res) {
					if (res.code == 0) {
						detailVue.tonyServiceData = res.data
					}
				}
			});
		},
		// 店铺发型师列表  
		getTonyByShop() {
			$.ajax({
				type: "GET",
				url: baseUrl + "/lv/shop/getTonyByShop",
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},

				data: {
					shopId: GetQueryString('shopId')
				},
				success: function(res) {
					if (res.code == 0) {
						detailVue.shopTonyList = res.data.shopTony
					}
				}
			});
		},
		// tony 主页
		findTonyInfo() {
			$.ajax({
				type: "GET",
				url: baseUrl + "/lv/tony/findTonyInfo",
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},

				data: {
					tonyId: GetQueryString('tonyId')
				},
				success: function(res) {
					if (res.code == 0) {
						detailVue.findTonyData = res.data;
						detailVue.shopTonyList = res.data.workList
					}
				}
			});
		},
		// tony 服务列表
		tonyServiceList() {
			$.ajax({
				type: "GET",
				url: baseUrl + "/lv/tony/queryTonyServiceList",
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},

				data: {
					tonyId: GetQueryString('tonyId')
				},
				success: function(res) {
					if (res.code == 0) {
						detailVue.tonyServiceData = res.data
					}
				}
			});
		},
		// 预约
		reserveChooseChange(type) {
			var type = type; //1:服务；2:店铺；3:发型师；4:时间；
			var data = {
				reserveType: '1',
				serviceIdArray: this.serviceIdArray,
				shopId: this.shopId,
				reserveStartTime: this.reserveStartTime,
				tonyId: this.tonyId,
				lat: latitude,
				lng: longitude
			};
			this.reserveChooseView(data, type);
		},
		reserveChooseView(data, type) {
			$.ajax({
				type: "POST",
				url: baseUrl + "/lv/reserve/reserveChooseView",
				contentType: "application/json",
				dataType: 'json',
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},
				data: JSON.stringify(data),
				success: function(res) {
					console.log('res', res);
					if(res.data.shopBOList.length != 0 && res.data.productServiceBOList.length != 0 && res.data.tonyBOList.length != 0 && res.data.tonyReserveTimeBOList.length != 0){
						detailVue.bookNowShow = true;
					}
					var shopList = [];
					var tonyList = [];
					if (res.code == 0) {
						// 店铺列表
						if (type != 2) {
							if (!GetQueryString('shopId')) {
								if (detailVue.shopId == '') {
									detailVue.shopBOList = res.data.shopBOList;
								}
							} else {
								for (var i in res.data.shopBOList) {
									if (GetQueryString('shopId') == res.data.shopBOList[i]
										.shopId) {
										shopList.push(res.data.shopBOList[i])
										detailVue.shopName = res.data.shopBOList[i].shopName
									}
								}
								detailVue.shopBOList = shopList;
								detailVue.shopId = GetQueryString('shopId');
							}
						}
						// 服务列表
						if (type != 1) {
							var productSerDataList = [];
							res.data.productServiceBOList.forEach((item) => {
								productSerDataList.push({
									serviceName: item.serviceName,
									serviceId: item.serviceId,
									servicePrice: item.servicePrice,
									serviceTime: item.serviceTime,
									isChecked: false
								})
							})
							if (detailVue.serviceArray.length == 0) {
								detailVue.productServiceBOList = productSerDataList;
							}
						}
						// tony列表
						if (type != 3) {
							if (!GetQueryString('tonyId')) {
								if (detailVue.tonyId == '') {
									detailVue.tonyBOList = res.data.tonyBOList;
								}
							} else {
								for (var i in res.data.tonyBOList) {
									if (GetQueryString('tonyId') == res.data.tonyBOList[i]
										.tonyId) {
										tonyList.push(res.data.tonyBOList[i])
										detailVue.tonyName = res.data.tonyBOList[i].tonyName
									}
								}
								detailVue.tonyBOList = tonyList;
								detailVue.tonyId = GetQueryString('tonyId');
							}
						}
						// 时间列表
						if (type != 4) {
							detailVue.tonyReserveTimeBOList = res.data.tonyReserveTimeBOList;
							var timeResult = false;
							if (detailVue.weekData != '') {
								for (var i in res.data.tonyReserveTimeBOList) {
									if (detailVue.weekData == res.data.tonyReserveTimeBOList[i]
										.reserveDate) {
										detailVue.tonyReserveTimeHourBOList = res.data
											.tonyReserveTimeBOList[i].tonyReserveTimeHourBOList
									} else {
										detailVue.weekData = res.data.tonyReserveTimeBOList[0]
											.reserveDate;
										detailVue.tonyReserveTimeHourBOList = res.data
											.tonyReserveTimeBOList[0].tonyReserveTimeHourBOList
									}
								}
								if (detailVue.reserveTime != '') {
									for (var j in detailVue.tonyReserveTimeHourBOList) {
										if (detailVue.reserveTime == detailVue
											.tonyReserveTimeHourBOList[j].startTime) {
											timeResult = true
										}
									}
								}
								if (!timeResult) {
									detailVue.reserveTime = ''
								}
							} else {
								detailVue.weekData = res.data.tonyReserveTimeBOList[0].reserveDate;
								detailVue.tonyReserveTimeHourBOList = res.data
									.tonyReserveTimeBOList[0].tonyReserveTimeHourBOList
							}
						}
					}
				}
			});
		},
		addProductService(data, index) {
			var allMny = 0;
			var allDate = 0;
			var productServiceList = this.productServiceBOList;
			productServiceList[index].isChecked = true;
			this.productServiceBOList = productServiceList;
			this.serviceArray.push(data);
			for (var i in this.serviceArray) {
				allMny += Number(this.serviceArray[i].servicePrice);
				allDate += Number(this.serviceArray[i].serviceTime);
			}
			this.allMny = allMny;
			this.allDate = allDate;
			this.serviceIdArray.push(data.serviceId);
			this.reserveChooseChange(1);
		},
		deleteProductService(data, index) {
			var productServiceList = this.productServiceBOList;
			productServiceList[index].isChecked = false;
			this.productServiceBOList = productServiceList;
			for (var i in this.serviceIdArray) {
				if (data.serviceId == this.serviceIdArray[i]) {
					this.serviceIdArray.splice(i, 1);
					this.serviceArray.splice(i, 1);
				}
			}
			this.reserveChooseChange(1);
		},
		// 下一步
		nextStep() {
			if (this.tonyId == '') {
				UIkit.notification({
					message: 'Please select a hair stylist!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			}
			this.isService = true;
			this.isDateTime = false;
		},
		// 上一步
		prev() {
			this.isService = false;
			this.isDateTime = true;
		},
		checkOut() {
			if (this.shopId == '') {
				UIkit.notification({
					message: 'Please select a store!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			}
			if (this.tonyId == '') {
				UIkit.notification({
					message: 'Please select a hair stylist!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			}
			if (this.reserveStartTime == '') {
				UIkit.notification({
					message: 'Please select time!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			}
			this.isService = false;
			this.isDateTime = false;
			this.isSubmit = true;
			this.clickDraw();
		},
		// 添加店铺
		addShopChange(data) {
			if (!GetQueryString('shopId')) {
				if (this.shopId != data.shopId) {
					this.shopId = data.shopId;
					this.shopName = data.shopName;
				} else {
					this.shopId = '';
					this.shopName = '';
				}
				this.reserveChooseChange(2);
			}
		},
		// 添加tony
		addTonyChange(data) {
			if (!GetQueryString('tonyId')) {
				if (this.tonyId != data.tonyId) {
					this.tonyId = data.tonyId;
					this.tonyName = data.tonyName;
				} else {
					this.tonyId = '';
					this.tonyName = '';
				}
				this.reserveChooseChange(3);
			}
		},
		// 选择周
		selectWeekData(data) {
			this.weekData = data.reserveDate;
			this.tonyReserveTimeHourBOList = data.tonyReserveTimeHourBOList;
			this.reserveStartTime = '';
			this.reserveTime = '';
			this.reserveChooseChange(4);
		},
		// 选择时间
		checkTime(data) {
			var checkDate = this.weekData + " " + data.startTime;
			if (this.reserveStartTime != checkDate) {
				this.reserveStartTime = checkDate;
				this.reserveTime = data.startTime;
			} else {
				this.reserveStartTime = '';
				this.reserveTime = '';
			}
			this.reserveChooseChange(4);
		},
		// 提交
		submit() {
			var val = this.verify.toLowerCase();
			var num = this.yanzhengma.join("");
			if (val == '') {
				UIkit.notification({
					message: 'Please enter the verification code (case insensitive)!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			} else if (val != num) {
				UIkit.notification({
					message: 'Verification code error!',
					status: 'danger',
					timeout: '1000'
				});
				this.verify = '';
				this.draw(show_num);
				return;
			}
			if (this.customerName == '') {
				UIkit.notification({
					message: 'The name cannot be blank!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			}
			if (this.phone == '') {
				UIkit.notification({
					message: 'The phone cannot be blank!',
					status: 'danger',
					timeout: '1000'
				});
				return;
			}
			var submitData = {
				reserveType: '1',
				serviceIdArray: this.serviceIdArray,
				shopId: this.shopId,
				reserveStartTime: this.reserveStartTime,
				tonyId: this.tonyId,
				customerName: this.customerName,
				phone: this.phone
			}
			$.ajax({
				type: "POST",
				url: baseUrl + "/lv/reserve/saveReserve",
				contentType: "application/json",
				dataType: 'json',
				headers: {
					"lvToken": localStorage.getItem('lvToken')
				},
				data: JSON.stringify(submitData),
				success: function(res) {
					UIkit.notification({
						message: 'Termin erfolgreich vereinbart! Buchungscode: ' + res.data,
						status: 'success',
						timeout: '1000'
					});
					detailVue.closeOrder();
				}
			})

		}


	}
})