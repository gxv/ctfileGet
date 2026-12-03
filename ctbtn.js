(() => {
    const ctfile = {
        version: "2.6.10-button",
        buildToken: () => { return "" },
        IconPack: {
            load: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0iI2U4N2E5MCI+DQogICAgPHBhdGggb3BhY2l0eT0iLjI1IiBkPSJNMTYgMCBBMTYgMTYgMCAwIDAgMTYgMzIgQTE2IDE2IDAgMCAwIDE2IDAgTTE2IDQgQTEyIDEyIDAgMCAxIDE2IDI4IEExMiAxMiAwIDAgMSAxNiA0IiAvPg0KICAgIDxwYXRoIGQ9Ik0xNiAwIEExNiAxNiAwIDAgMSAzMiAxNiBMMjggMTYgQTEyIDEyIDAgMCAwIDE2IDR6Ij4NCiAgICAgICAgPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIGZyb209IjAgMTYgMTYiIHRvPSIzNjAgMTYgMTYiIGR1cj0iMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiAvPg0KICAgIDwvcGF0aD4NCjwvc3ZnPg==",
            fail: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz48c3ZnIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgdmlld0JveD0iMCAwIDQ4IDQ4IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0xMCA0NEgzOEMzOS4xMDQ2IDQ0IDQwIDQzLjEwNDYgNDAgNDJWMTRMMzEgNEgxMEM4Ljg5NTQzIDQgOCA0Ljg5NTQzIDggNlY0MkM4IDQzLjEwNDYgOC44OTU0MyA0NCAxMCA0NFoiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMTggMjJMMzAgMzQiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMzAgMjJMMTggMzQiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMzAgNFYxNEg0MCIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==",
            down: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz48c3ZnIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgdmlld0JveD0iMCAwIDQ4IDQ4IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgZmlsbD0id2hpdGUiIGZpbGwtb3BhY2l0eT0iMC4wMSIvPjxwYXRoIGQ9Ik0xMS42Nzc3IDIwLjI3MUM3LjI3NDc2IDIxLjMxODEgNCAyNS4yNzY2IDQgMzBDNCAzNS41MjI4IDguNDc3MTUgNDAgMTQgNDBWNDBDMTQuOTQ3NCA0MCAxNS44NjQgMzkuODY4MyAxNi43MzI1IDM5LjYyMjEiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMzYuMDU0NyAyMC4yNzFDNDAuNDU3NyAyMS4zMTgxIDQzLjczMjQgMjUuMjc2NiA0My43MzI0IDMwQzQzLjczMjQgMzUuNTIyOCAzOS4yNTUzIDQwIDMzLjczMjQgNDBWNDBDMzIuNzg1IDQwIDMxLjg2ODQgMzkuODY4MyAzMC45OTk5IDM5LjYyMjEiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMzYgMjBDMzYgMTMuMzcyNiAzMC42Mjc0IDggMjQgOEMxNy4zNzI2IDggMTIgMTMuMzcyNiAxMiAyMCIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xNy4wNjU0IDMwLjExOUwyMy45OTk5IDM3LjA3NjRMMzEuMTMxOCAzMCIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik0yNCAyMFYzMy41MzgyIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+"
        },
        makeBtn: (fileid, password) => {
            let btn = document.createElement("div");
            btn.style = "user-select: none;-webkit-user-select: none;-webkit-tap-highlight-color: transparent;display: flex;flex-direction: row;margin: 4px;height: 32px;border: 1px solid #666;border-radius: 4px;background-color: #ffffff;cursor: wait;transition: background-color 0.5s;"
            let dlicon = document.createElement("img");
            dlicon.style = "margin: 2px;width: 28px;height: 28px;transition: filter 0.5s;"
            btn.appendChild(dlicon);
            let dltitle = document.createElement("h2");
            dltitle.style = "font-size: 1.5em !important;margin:0px;text-align: center;width: 100%;transition: color 0.5s;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;";
            dltitle.innerText = "请稍等";
            btn.appendChild(dltitle);
            dlicon.src = ctfile.IconPack.load;
            let initBtn = async (btn, icon, title, fileid, password) => {
                let fileInfo = await ctfile.getByID(fileid, password);
                let isOutDate = false;
                console.log(fileInfo);
                if (fileInfo.success) {
                    icon.src = ctfile.IconPack.down;
                    btn.style.backgroundColor = "#A8D8B9";
                    btn.style.cursor = "pointer";
                    btn.title = fileInfo.name;
                    title.innerText = fileInfo.size;
                    btn.addEventListener("mouseenter", event => { event.composedPath()[0].style.backgroundColor = "#86C166"; })
                    btn.addEventListener("mouseleave", event => { event.composedPath()[0].style.backgroundColor = isOutDate ? "#EB7A77" : "#A8D8B9"; })
                    btn.addEventListener("click", () => {
                        if (isOutDate) {
                            btn.style.backgroundColor = "";
                            dlicon.src = ctfile.IconPack.load;
                            dltitle.innerText = "请稍等";
                            initBtn(btn, dlicon, dltitle, fileid, password);
                        } else {
                            let eleLink = document.createElement('a');
                            eleLink.download = fileInfo.name;
                            eleLink.style.display = 'none';
                            eleLink.href = fileInfo.link;
                            document.body.appendChild(eleLink);
                            eleLink.click();
                            document.body.removeChild(eleLink);
                        }
                    })
                    setTimeout(() => {
                        icon.src = ctfile.IconPack.fail;
                        title.innerText = "链接已过期";
                        btn.style.backgroundColor = "#EB7A77";
                        btn.style.cursor = "not-allowed";
                        isOutDate = true;
                    }, 18000000)
                } else {
                    icon.src = ctfile.IconPack.fail;
                    title.innerText = fileInfo.needCaptcha ? "需要人机验证" : "下载不可用";
                    btn.style.backgroundColor = "#EB7A77";
                    btn.style.cursor = "not-allowed";
                    btn.title = fileInfo.errormsg || "下载不可用";
                }
            }
            initBtn(btn, dlicon, dltitle, fileid, password);
            return btn;
        },
        getByLink: (link, password, token, firstCallback) => {
            console.warn("ctfile.getByLink is deprecated, use ctfile.getByID instead.");
            return ctfile.getByID(link.substring(link.lastIndexOf("/") + 1, (link.lastIndexOf("?") == -1) ? undefined : link.lastIndexOf("?")), (link.lastIndexOf("p=") == -1) ? password : link.substring(link.lastIndexOf("p=") + 2), token, firstCallback);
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
