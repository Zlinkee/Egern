var url  = $request.url;
var body = $response.body;

if (/api\/ucenter\/users\/(pub|login)/i.test(url)) {
    var obj = JSON.parse(body);
    if (obj.data) {
        if (obj.data.userInfo) {
        var userInfo = obj.data.userInfo;
            userInfo.authType = 7;
            userInfo.isVip = 1;
            userInfo.vipType = 1;
            userInfo.payVipType = 1;
        }
        if (obj.data.payInfo) {
        var payInfo = obj.data.payInfo;
            payInfo.isVip = 1;
            payInfo.isVipBoolean = true;
            payInfo.signType = 1;
            payInfo.vipType = 1;
            payInfo.isPayVipBoolean = true;
            payInfo.isBigVipBoolean = true;
            payInfo.isBigPayVipBoolean = true;
            payInfo.isCtVipBoolean = true;
            payInfo.payVipType = 1;
            payInfo.actVipType = 1;
            payInfo.expireDate = 2555856000000;
            payInfo.payExpireDate = 2555856000000;
            payInfo.bigExpireDate = 2555856000000;
            payInfo.bigPayExpireDate = 2555856000000;
            payInfo.ctExpireDate = 2555856000000;
            payInfo.ctPayExpireDate = 2555856000000;
            payInfo.actExpireDate = 2555856000000;
            payInfo.signedCount = 2;
            payInfo.lastPayment = 3;
        }
    }
    $done({ body: JSON.stringify(obj) });

} else if (/api\/play\/music\/v2\/checkRight/i.test(url)) {
    var obj = JSON.parse(body);
    var che = {
        code: 200,
        msg: "success",
        reqId: obj.reqId,
        data: {
            status: 7
        },
        profileId: "site",
        curTime: Date.now()
    };
    $done({ body: JSON.stringify(che) });

} else if (/api\/play\/music\/v2\/audioUrl/i.test(url)) {
    var obj = JSON.parse(body);
    var mid = (url.match(/[?&]musicId=([^&]+)/i) || [])[1];
    var api = {
        url: "https://mobi.kuwo.cn/mobi.s?f=web&source=kwplayer_ar_5.1.0.1_B_jiakong_vh.apk&type=convert_url_with_sign&format=flac&user=" + Math.floor(10000000 + Math.random() * 90000000) + "&rid=" + mid,
        headers: {
            "User-Agent": "Mozilla/5.0 (Linux; Android 11) AppleWebKit/537.36"
        }
    };
    var fetchAuto = function() {
        return new Promise((resolve, reject) => {
            $httpClient.get(api, function(error, response, data) {
                if (error || !response || response.status !== 200) {
                    reject();
                    return;
                }
                var mobi = JSON.parse(data);
                if (mobi.code !== 200) {
                    api.url = api.url.replace("flac","mp3");
                    resolve(fetchAuto());
                    return;
                }
                if (mobi.data.duration < 15) {
                    reject();
                    return;
                }
                if (mobi.data.ekey) {
                    api.url = api.url.replace("flac","mp3");
                    resolve(fetchAuto());
                    return;
                }
                var kuwo = {
                    code: 200,
                    msg: "success",
                    reqId: obj.reqId,
                    data: {
                        audioUrl: mobi.data.url,
                        format: mobi.data.format,
                        duration: mobi.data.duration,
                        bitrate: mobi.data.bitrate,
                        respCode: mobi.code,
                        p2pAudioSourceId: mobi.data.p2p_audiosourceid,
                        audioHttpsUrl: mobi.data.url
                    },
                    profileId: "site",
                    curTime: Date.now()
                };
                $done({ body: JSON.stringify(kuwo) });
                resolve();
            });
        });
    };
    fetchAuto().catch(() => {
        $done({ body });
    });

} else {
    $done({ body });
}
