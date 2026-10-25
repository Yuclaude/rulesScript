/*******************************
脚本功能：https://wx.17u.cn/flightorderdetail/order/querydetailcoreinfo
脚本作者：票
脚本频道：https://t.me/afengye
注意事项：无
使用声明：️仅供学习交流
********************************
[rewrite_local]

^https:\/\/wx\.17u\.cn\/mihawkapi\/bto\/querypanel url reject-200

^https:\/\/file\.40017\.cn\/flightbehind\/polariswechat\/b\.3893\.4e727945\.chunk\.js url reject-200


^https:\/\/wx\.17u\.cn\/flightorderdetail\/order\/querydetailcoreinfo url script-response-body https://raw.githubusercontent.com/Yuclaude/rewrite/main/QX/js/airplanetype.js
[mitm] 
hostname = wx.17u.cn
********************************/
var body=$response.body.replaceAll("公务舱","经济舱");
$done({body});