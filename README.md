# 智停 - 智能停车助手

一款高级停车计时器，支持免费时长设置、自动计费及停车位置拍照记录。

## 📱 功能特点

- ⏱ 自定义免费停车时长
- 💰 自动计费（支持按30分钟/小时计费）
- 📷 拍照记录停车位置
- 🎨 精美暗色主题界面

---

## 🚀 如何通过 GitHub Actions 自动打包 APK

### 第一步：创建 GitHub 仓库

1. 登录 [github.com](https://github.com)
2. 点击右上角 **"+"** → **"New repository"**
3. 填写仓库名称，例如 `smart-parking`
4. 选择 **Public**（公开，免费使用 Actions）
5. 点击 **"Create repository"**

### 第二步：上传项目文件

在你的电脑上，打开终端/命令行，执行：

```bash
# 进入项目目录
cd 智停项目文件夹路径

# 初始化 Git
git init
git add .
git commit -m "初始提交"

# 关联 GitHub 仓库（替换为你的用户名和仓库名）
git remote add origin https://github.com/你的用户名/smart-parking.git
git branch -M main
git push -u origin main
```

### 第三步：等待自动构建

1. 推送代码后，GitHub 会**自动开始构建 APK**
2. 打开仓库页面 → 点击顶部 **"Actions"** 标签
3. 可以看到构建进度（大约需要 **5-10 分钟**）

### 第四步：下载 APK

1. 构建完成后，点击对应的 workflow 运行记录
2. 页面底部找到 **"Artifacts"** 区域
3. 点击 **"智停-智能停车助手-APK"** 即可下载
4. 解压下载的 zip，得到 `app-debug.apk`

### 第五步：安装到手机

1. 将 APK 传输到 Android 手机
2. 手机设置 → 安全 → 开启"**允许安装未知来源应用**"
3. 点击 APK 文件安装

---

## 💡 注意事项

- 每次你修改代码并 `git push` 后，都会自动重新构建 APK
- 也可以在 Actions 页面手动点击 **"Run workflow"** 触发构建
- 构建产物保留 **30 天**

