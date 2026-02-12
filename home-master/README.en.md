# Home Warehouse

![主页预览图](./preview.png)  
<!-- 上方换成自己的截图；若放在 docs 文件夹外，可写成 ./preview.png -->

## Warehouse Introduction

This repository stores the source code of a personal homepage created by **imsyy**, which has been modified by **Nanhuai Flower Sauce** and is now the third version repository. Currently, **Bubble** is responsible for long-term maintenance, feature iteration, and problem fixing.
The project is developed based on native HTML/CSS/JavaScript, without third-party framework dependencies. It is lightweight, efficient, and easy to customize, suitable for quickly building personal display pages, blog entrances, or personalized navigation sites.

## Language Switch
- Chinese Version: [README.md](README.md) （Click to view Chinese instructions）

## Project version
Current Latest Version: v1.2.0

## Change Log
### v1.2.0（2025-12-26）
- Fix: Fix random background image calling logic
- New: Page access statistics card, brand new page prompt component, added page settings section, optimized welcome to enter the page

## core message

| role        | person in charge            |
|-------------|-------------------|
|Initial Creator | imsyy|
|Second Modifier | Nanhuai Flower Sauce|
|Current maintainer | Bubble|
|Technical Stack | HTML+CSS+JS|
|Deployment Method | Local Preview/Server Deployment|

## Quick Start

### Environmental Requirements

- Browser: Modern browsers such as Chrome, Firefox, Safari, Edge, etc. (version ≥ 90)
- No additional dependencies (no need for running environments such as Node.js, PHP, etc.)

### 1. Local preview (recommended)

```bash
# Clone repository
git clone https://gitee.com/mpyd/home.git
cd 个人主页

# Double click on index.html to preview locally
```

## 2. Server deployment

```bash
Upload all files and folders in the warehouse to the website root directory (such as' wwwroot ') or subdirectories in their entirety;   
Simply access the corresponding domain name or IP address.
```

## Features

- ✅ Responsive layout: perfectly compatible with mobile, tablet, and desktop devices
- ✅ Highly customized: personal information, navigation links, color schemes, and display modules can all be modified
- ✅ Lightweight and efficient: native code without redundancy, fast loading speed
- ✅ Easy to expand: clear structure, standardized annotations, convenient for secondary development
- ✅ No dependency deployment: No need to build tools, just upload and run directly

---

## Directory Structure

```bash
├── index.html     # Homepage entrance
├── css/
│   └── style.css  # Core Style
├── js/
│   └── main.js     # Interactive Logic
├── img/         # Image resources
└── LICENSE         # MIT License
```

## Customization Guide

|Requirement | Operation location|
|--------------|-----------------------------------|
|Modify personal information | ` index. html ` corresponding tag content|
|Adjust Style | ` css/style. css ` Variables and Parameters|
|Add navigation | ` index. html ` navigation bar with `<a>` tag added|
|Replace image | Place in 'img/' and update reference path|
## Contribution Guide

1. **Submit Issue**: Provide feedback on bugs or functional requirements, please specify the replication scenario
2. **Initiate Pull Request**:
-Fork this repository → Create feature branches based on 'main' (either 'feature/xxx' or 'fix/xxx')
-Ensure local testing passes → Submit PR and specify changes and testing status

## Frequently Asked Questions

**Q1: Is the local opening style disorderly?**  
A: Confirm that 'css/', 'js/', 'images/' and 'index. html' are at the same level and the path has not been changed.

**Q2: 404 or blank after server deployment?**  
A: Check if the file has been fully uploaded, if the directory permissions are 755, and if the domain/IP resolution is effective.

## License

This project adopts the [MIT](./LICENSE) open source license, which allows free use, modification, and distribution. Please keep the original author statement and license file.
