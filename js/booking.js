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
// 店铺列表
var salonList = new Vue({
	el: "#salonData",
	data: {
		baseUrls: baseUrl,
		dataList: [],
		countryAct: '',//选中的国家
		stateAct: '',//选中的洲
		cityAct: '',//选中的城市
		shopAddressList: [],
		stateList: [],
		cityList: [],
		active: 'Salon',
		hairstyLists: []
	},
	created() {
		encryptedText = this.encryptWithAES(urlTokens, "ajxkidjdfsioufxoivsdxzffjsdioo32");
		encodedURL = encodeURIComponent(encryptedText);
		if(encodedURL){
			this.getShopAddressList();
			this.bannerData();
			this.hairstylist();
			this.getCurrentLocation();
		}else{
			window.location.href = '/Anmelden?back=https%3A%2F%2Fwww.lavividhair.de%2Fcontent%2Fbooking-77'
		}
	},
	methods: {
		checkList(data){
			this.active = data;
		},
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
		getCurrentLocation(){
			if ("geolocation" in navigator) {
				// 获取位置信息
				navigator.geolocation.getCurrentPosition(
					function(position) {
						latitude = position.coords.latitude;
						longitude = position.coords.longitude;
						salonList.bannerData();
					},
				);
			}
		},
		bannerData() {
			$.ajax({
			    type: "POST",
			    url: baseUrl + "/lv/shop/shopList?urlToken=" + encodedURL, 
			    data: {
					country: this.countryAct,
					state: this.stateAct,
					city: this.cityAct,
					lat: latitude,
					lng: longitude
				},
			    //timeout:'1000',
			    success: function (res) {
			        if(res.code == 0){
						salonList.dataList = res.data
					}
			    },
				error:function(e){}
			});
		},
		hairstylist(){
			$.ajax({
			    type: "POST",
			    url: baseUrl + "/lv/tony/tonyList?urlToken=" + encodedURL,
			    data: {
					lat: latitude,
					lng: longitude
				},
			    //timeout:'1000',
			    success: function (res) {
			        if(res.code == 0){
						salonList.hairstyLists = res.data.rows
					}
			    },
				error:function(e){}
			});
		},
		getShopAddressList(){
			$.ajax({
			    type: "GET",
			    url: baseUrl + "/lv/shop/getShopAddressList?urlToken=" + encodedURL,
			    data: {},
			    //timeout:'1000',
			    success: function (res) {
			        if(res.code == 0){
						salonList.shopAddressList = res.data
					}
			    },
				error:function(e){}
			});
		},
		// 选择国家
		selectCountry(data, index){
			if(data){
				this.countryAct = data.country;
				this.stateList = this.shopAddressList[index].stateList
			}else{
				this.countryAct = '';
				this.stateList = []
			}
			this.stateAct = '';
			this.cityAct = '';
			this.cityList = []
			this.bannerData();
			
		},
		// 选择洲
		selectState(data, index){
			this.stateAct = data.state;
			this.cityAct = '';
			this.cityList = this.stateList[index].cityList;
			this.bannerData();
		},
		selectCity(data){
			this.cityAct = data;
			this.bannerData();
		}
	},
});