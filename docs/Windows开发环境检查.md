# Windows 开发环境检查

检查日期：2026-05-19

## 结论

当前电脑已经满足 `showcase-web` 第一阶段开发要求，可以直接进入创建 Vite + React + TypeScript 子项目。

## 必需环境

| 项目 | 状态 | 备注 |
| --- | --- | --- |
| Git | 已安装 | `git version 2.53.0.windows.1` |
| Node.js LTS | 已安装 | `v24.15.0`，Node 报告 LTS 代号 `Krypton` |
| npm | 已安装 | `11.12.1` |
| pnpm | 已安装 | `11.1.1`，建议本项目优先使用 |
| 浏览器 | 已安装 | Chrome 和 Edge 均存在，但未加入 PATH |
| 编辑器 | 已安装 | Cursor 和 VS Code 均存在，`cursor` 命令可用 |

## 推荐环境

| 项目 | 状态 | 备注 |
| --- | --- | --- |
| PowerShell 7 (`pwsh`) | 未发现 | 当前可用 PowerShell 为 Windows PowerShell `5.1.19041.7291` |
| Windows Terminal (`wt`) | 未发现 | 不影响项目开发 |
| yarn | 未发现 | 不需要，项目计划使用 pnpm |
| corepack | 已安装 | `0.34.6` |

## 项目与端口

| 项目 | 状态 |
| --- | --- |
| 当前目录 | `G:\workspace\projects\PersonalWebSites` |
| Git 仓库 | 当前目录尚未初始化为 Git 仓库 |
| 当前文件 | 仅发现 `docs/作品展示网站规划.md` |
| Vite 默认端口 `5173` | 空闲 |
| 局域网 IPv4 | `172.20.12.7`（以太网） |
| WSL 虚拟网卡 IPv4 | `172.24.176.1` |

## Git 配置

| 配置项 | 当前值 |
| --- | --- |
| `user.name` | `黄帅` |
| `user.email` | `503159545@qq.com` |

## 建议下一步

1. 在当前目录初始化 Git 仓库。
2. 创建 `showcase-web` 子项目。
3. 使用 `pnpm` 安装依赖。
4. 启动 Vite 开发服务器，端口使用 `5173`。
5. 用 `http://localhost:5173` 本机访问，用 `http://172.20.12.7:5173` 局域网访问。
