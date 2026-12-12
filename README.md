# 今天你加班了吗

基于原有单页工时打卡工具制作的 Capacitor Android 应用。

## 应用信息

- 应用名：今天你加班了吗
- Android 包名：`com.mikummym.workclock`
- Web 入口：`work-clock.html`
- 离线资源：全部打包进 APK，不依赖 Netlify

## 通过 GitHub Actions 构建 APK

1. 将项目推送到 GitHub 仓库的 `main` 分支。
2. 打开仓库的 **Actions → Build Android APK**。
3. 点击 **Run workflow**，或直接推送网页修改触发构建。
4. 构建完成后下载 `work-clock-debug-apk`。
5. 解压下载的 Artifact，得到 `app-debug.apk`，传到安卓手机安装。

## 数据迁移

Capacitor App 使用自己的本地存储，与原 Netlify 网页、Chrome 和 Via 浏览器互不共享。

首次安装新 App 前，请先在旧版本中打开 **数据备份 → 导出全部数据**。安装新 App 后，再通过 **数据备份 → 导入备份** 恢复记录。

## 本地开发

```powershell
pnpm install
pnpm run cap:sync
```

使用 Android Studio 打开 `android` 目录即可本地构建。当前电脑不安装 Android Studio 时，直接使用 GitHub Actions 构建。

## 签名说明

当前 Actions 默认生成 Debug APK，适合首次安装测试。长期使用前应改为固定签名的 Release APK，否则不同构建的 APK 可能无法直接覆盖升级。固定签名文件和密码不能丢失。