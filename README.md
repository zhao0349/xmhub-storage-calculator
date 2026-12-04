# 录像容量计算器

填写可用于录像的磁盘容量、每通道平均码率与通道数，页面会显示保留天数和每日写入量。输入目标保留天数还可反算需要的磁盘容量。TB 与 GB 使用十进制，TiB 与 GiB 使用二进制。

它使用原生 HTML 与 JavaScript，计算在浏览器中完成。 本插件作为独立仓库开发和发版。程序与安装包内的网关适配器使用 GPL-3.0-only。

## 在 NAS 上安装

需要支持外部软件源的 Xiaomi NAS Plugin Hub 1.3.2 或更高版本。在市场的软件源管理中添加以下清单，核对签名公钥指纹后启用来源。在市场选择「录像容量计算器」即可安装、打开或更新。

```text
https://raw.githubusercontent.com/zhao0349/xmhub-storage-calculator/catalog/catalog.json
```

本源的公钥 DER SHA-256 指纹为 `e19511ebc6d84d561181bf0d867db0e27ead2dfa714542044aed9c2e31ef355e`。

发行标签提供单独的 `.mihub` 附件。机主开启开发者模式后，也可手动安装签名包。[插件发行页](https://github.com/zhao0349/xmhub-storage-calculator/releases)

## 开发与发版

直接修改 `ui/` 中的网页即可。可先用 `python -m http.server --bind 127.0.0.1 --directory ui 8000` 在本机预览。 修改 `plugin.json` 中的版本后，可用开发工具检查项目或生成开发模式手动安装包。

```sh
# 首次在本仓库目录中获取与发布工作流一致的 SDK，开发机需要 Git 与 Python 3.11 或更高版本
git init ../xmhub-sdk-src
git -C ../xmhub-sdk-src fetch --depth=1 https://github.com/zhao0349/xiaomi-nas-plugin-hub.git 95dbe9f7cbbe54255bcbdbee643609343a56f2e8
git -C ../xmhub-sdk-src checkout --detach FETCH_HEAD
python ../xmhub-sdk-src/scripts/build_plugin_sdk.py --output ../xmhub-plugin.pyz

python ../xmhub-plugin.pyz check .
python ../xmhub-plugin.pyz dev . --port 8000
# 打开终端打印的本机地址，预览结束后按 Ctrl+C
python ../xmhub-plugin.pyz pack . --unsigned --out dist
```

GitHub Actions 的 **发布插件** 工作流从主分支发布当前 `plugin.json` 版本。维护者需配置长期 P-256 私钥的 Actions Secret `PLUGIN_SOURCE_SIGNING_KEY`。工作流会公开已签名的发行附件，回读并验证，再更新同仓库的 `catalog` 分支。[开发工具和协议](https://github.com/zhao0349/xiaomi-nas-plugin-hub/blob/95dbe9f7cbbe54255bcbdbee643609343a56f2e8/docs/EXTENSION_DEVELOPMENT.md)
