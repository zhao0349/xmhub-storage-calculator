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

直接修改 `ui/` 中的网页即可。只看静态页面时，也可以运行 `python -m http.server --bind 127.0.0.1 --directory ui 8000`。

开发机需要 Python 3.11 或更高版本，以及用于验签的 OpenSSL。请从可信渠道取得 Hub 的[独立下载脚本](https://github.com/zhao0349/xiaomi-nas-plugin-hub/blob/main/scripts/download_plugin_sdk.py)，保存到本仓库的上一级目录。待 SDK 1.6.2 正式发布后，在本仓库运行以下命令。版本查询应只输出 `1.6.2`。

```sh
python ../download_plugin_sdk.py 1.6.2 --output ../xmhub-plugin.pyz
python ../xmhub-plugin.pyz --version
python ../xmhub-plugin.pyz check .
python ../xmhub-plugin.pyz dev . --port 8000
# 打开终端打印的本机地址，预览结束后按 Ctrl+C
python ../xmhub-plugin.pyz pack . --unsigned --out dist
```

### 从 GitHub Actions 发布

1. 切换前，确认 Hub 的 `sdk-v1.6.2` 标签下有 `.github/workflows/publish-extension.yml`，并用上面的命令验签该版本的 `.pyz` 和 `.pyz.sig`。以后升级时要一起更新[发布工作流](.github/workflows/release.yml)中的标签和 `sdk_version`。
2. 沿用本软件源的长期 P-256 私钥，将其保存在仓库 Actions Secret `PLUGIN_SOURCE_SIGNING_KEY`。发布新版本前递增 `plugin.json` 的版本并合入 `main`，不要复用已有发行标签。
3. 打开 **Actions → 发布插件 → Run workflow**，选择 `main`。工作流会先验证 SDK 的公钥指纹、签名和内置版本，再签名发布 `.mihub`。公开附件回读一致后才会更新 `catalog` 分支。可在上面的安装地址核对新版本和签名身份。

### 使用 SDK 1.6.1 手动发布

如果 1.6.2 尚未就绪，可继续用已发布的 1.6.1，沿用同一枚源私钥。1.6.1 不提供可复用工作流，也不支持 `--version`。把下面的包名换成 `pack` 的实际输出，清单输出目录须为空。

```sh
python ../download_plugin_sdk.py 1.6.1 --output ../xmhub-plugin-1.6.1.pyz
python ../xmhub-plugin-1.6.1.pyz check .
python ../xmhub-plugin-1.6.1.pyz pack . --key ../source-keys/private.pem --out dist
python ../xmhub-plugin-1.6.1.pyz catalog dist/storage-calculator-0.1.2.mihub --key ../source-keys/private.pem --out ../storage-calculator-catalog
```

将已签名的原包上传至对应的 `plugin-storage-calculator-v<版本>` Release，核对公开下载的文件与本地完全一致，再将生成的清单、签名、公钥和图标发布到 `catalog` 分支根目录。[开发工具和协议](https://github.com/zhao0349/xiaomi-nas-plugin-hub/blob/main/docs/EXTENSION_DEVELOPMENT.md)
