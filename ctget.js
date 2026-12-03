(() => {
    const ctfile = {
        version: () => { return "2.7.0" },
        buildToken: () => { return "" },
        getByLink: (link, password, token, firstcallback) => {
            console.warn("ctfile.getByLink is deprecated, use ctfile.getByID instead.");
            return ctfile.getByID(link.substring(link.lastIndexOf("/") + 1, (link.lastIndexOf("?") == -1) ? undefined : link.lastIndexOf("?")), (link.lastIndexOf("p=") == -1) ? password : link.substring(link.lastIndexOf("p=") + 2), token, firstcallback);
        },
        getByID: async (fileid, password, token = ctfile.buildToken(), firstCallback, preferNode = "dx", altchaToken = "") => {
            const origin = () => {
                if (typeof document !== "undefined" && document.location && document.location.origin && document.location.origin !== "file://" && document.location.origin !== "null") {
                    return document.location.origin;
                }
                return "https://url72.ctfile.com";
            };
            const headers = () => ({
                "origin": origin(),
                "referer": origin() + "/"
            });
            const base = {
                success: false,
                name: "",
                size: "",
                time: ""
            };
            const withMeta = file => ({
                name: (file && file.file_name) || "",
                size: (file && file.file_size) || "",
                time: (file && file.file_time) || ""
            });
            const carrierMap = { dx: 1, lt: 2, yd: 3, us: 7 };

            const query = new URLSearchParams({
                kind: "file",
                id: fileid,
                folder_id: "0",
                fk: "",
                passcode: password || "",
                type_id: "0"
            });
            if (altchaToken) {
                query.set("altcha_token", altchaToken);
            }

            let resource;
            try {
                resource = JSON.parse(await (await fetch("https://api.ctfile.com/url/resource?" + query.toString(), {
                    headers: headers(),
                    credentials: "omit"
                })).text());
            } catch (e) {
                return Object.assign({}, base, { errormsg: "解析请求失败：" + ((e && e.message) || e) });
            }

            const data = resource.data || {};
            const file = data.file || {};
            const meta = withMeta(file);
            const errorType = data.error_type;
            if (resource.code == 423 && (errorType === "captcha_required" || errorType === "captcha_invalid")) {
                return Object.assign({}, base, meta, {
                    needCaptcha: true,
                    errormsg: errorType === "captcha_invalid" ? "人机验证已失效，请重新验证" : "需要人机验证"
                });
            }
            if (resource.code != 200 || !data.file) {
                return Object.assign({}, base, meta, {
                    errormsg: resource.msg || resource.message || "解析失败"
                });
            }
            if (firstCallback) {
                firstCallback({ name: meta.name, size: meta.size, time: meta.time });
            }

            const context = {
                kind: "file",
                id: fileid,
                folder_id: "0",
                fk: "",
                passcode: password || "",
                type_id: "0"
            };
            if (data.access_pass) {
                context.access_pass = data.access_pass;
            }
            const body = {
                context: context,
                app: false,
                verifycode: String(file.verifycode || ""),
                original_file: {
                    file_id: file.file_id,
                    userid: file.userid,
                    file_chk: file.file_chk,
                    start_time: file.start_time,
                    wait_seconds: file.wait_seconds
                },
                carrier: carrierMap[preferNode] || 0
            };

            let download;
            try {
                download = JSON.parse(await (await fetch("https://api.ctfile.com/url/download", {
                    method: "POST",
                    headers: Object.assign({}, headers(), { "content-type": "application/json" }),
                    credentials: "omit",
                    body: JSON.stringify(body)
                })).text());
            } catch (e) {
                return Object.assign({}, base, meta, {
                    errormsg: "获取下载地址失败：" + ((e && e.message) || e)
                });
            }

            if (download.code == 200 && download.data && download.data.downurl) {
                const estimated = file.download_estimate && file.download_estimate.limit_speed_bytes;
                const speed = Number(download.data.maxspeed) || Number(estimated) || 0;
                return {
                    success: true,
                    name: meta.name,
                    size: meta.size,
                    time: meta.time,
                    link: download.data.downurl,
                    speed: speed
                };
            }
            if (download.code == 302) {
                return Object.assign({}, base, meta, { errormsg: "需要登录！" });
            }
            const dlError = download.data && download.data.error_type;
            if (download.code == 423 && (dlError === "captcha_required" || dlError === "captcha_invalid")) {
                return Object.assign({}, base, meta, {
                    needCaptcha: true,
                    errormsg: "人机验证已失效，请重新验证"
                });
            }
            return Object.assign({}, base, meta, {
                errormsg: download.msg || download.message || "获取下载地址失败"
            });
        }
    };
    if (window.ModuleLoader && ModuleLoader.useRedbankLoaderGlobal) {
        ModuleLoader.loadLocal({ ctfile });
    } else {
        window.ctfile = ctfile;
    }
})();
