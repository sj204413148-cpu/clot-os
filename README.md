# Clot OS

Clot 的个人主页：一个模拟桌面操作系统的个人网站，分电脑版和手机版，访客可以像用电脑一样打开窗口、看项目和名片。



## 目录结构

```
index.html               入口，按设备跳转到电脑版或手机版
desktop.html     桌面版（窗口管理、Dock）
mobile.html     手机版（iOS 风格主屏）
os/                      桌面版脚本、样式与素材（content.js 项目列表，cases.js 案例列表）
ios/                     手机版脚本与样式
```

## 本地运行

纯静态页面，不需要构建：

```
python3 -m http.server 8000
```

## 部署

把根目录页面和 `os/`、`ios/`、`image-slot.js` 部署到任意静态托管即可。本站部署于 Cloudzyro（替换原 clot 个人主页）。

## 开源协议

MIT（见 LICENSE，源自 xiaozao-os）。项目内置的第三方库遵循各自协议。
