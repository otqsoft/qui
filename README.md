# Q-UI V2.0

<div align="center">
	<img src="images/logo.png" >
</div>

Q-UI 是一个全栈前后端分离的管理系统，它基于多种现代技术和框架构建，旨在提供一个高效、灵活且易于扩展的后台管理解决方案。

## 平台简介

Q-UI 的后台基于 Go Frame 2.3 和 Python tornado 框架，前端则采用了 vue-next-admin、Vue、Element UI+ 和 pinia。这种组合确保了平台的高性能和良好的用户体验。

## 特征

- **高生产率**：几分钟即可搭建一个后台管理系统。
- **模块化**：支持单应用多系统的模式，便于扩展和代码复用。
- **插件化**：通过插件方式扩展系统功能。
- **认证机制**：采用 gtoken 进行用户状态认证及 casbin 的权限认证。
- **路由模式**：得益于 goframe2.0 提供的规范化路由注册方式，无需注解即可自动生成 API 文档。
- **面向接口开发**：支持更清晰的代码结构和更好的可测试性。

## 内置功能

Q-UI 提供了一系列内置功能，包括但不限于：

1. 用户管理
2. 部门管理
3. 岗位管理
4. 菜单管理
5. 角色管理
6. 字典管理
7. 参数管理
8. 操作日志
9. 登录日志
10. 在线用户监控
11. 服务监控
12. 文件上传和缓存标签
13. AI 测试模块
14. 各种常用模块和测试模块

## 自定义组件

Q-UI 基于 Element UI 组件进行了二次封装，以实现更方便快捷的开发。例如，封装的组件 `q-table-v2` 可以根据数据字典自动生成表格和搜索项等。

## 配置

要配置 Q-UI，请导入数据库文件 `data/db.sql` 并修改配置文件 `manifest/config/config.yaml`。具体配置示例如下：

```yaml
gfToken:
  cacheKey: "gfToken_"
  timeOut: 10800
  maxRefresh: 5400
  multiLogin: true
  encryptKey: "49c54195e750b04e74a8429b17896586"
  cacheModel: "redis"
  excludePaths:
    - "/api/v1/system/login"
```

## 演示地址

您可以访问以下地址进行体验：

- Q-UI 演示地址：http://124.223.182.186:8888/（用户名：admin，密码：111111）
- 基于 Q-UI 的测试系统：http://124.223.182.186:8889/（用户名：admin，密码：111111）

## 免责声明

1. Q-UI 仅限个人学习使用，与任何商业行为无关。
2. 用户不得利用 Q-UI 从事非法活动。Q-UI 有权配合相关机关进行调查或向政府部门举报用户的非法行为。
3. 所有与使用 Q-UI 相关的资源直接风险均由用户自行承担。

## 商用说明

- Q-UI 快速开发平台采用 Apache-2.0 协议。
- 如用于商业用途，请遵守 Apache 2.0 协议并保留作者的技术支持声明。
- 允许商用，但不允许二次开源并收费。
- 如在项目中使用了 Q-UI 的扩展或模块，请在项目介绍中明确说明。

## 特别鸣谢

- 感谢 [VUE-NEXT-ADMIN](https://gitee.com/link?target=https%3A%2F%2Fgithub.com%2Flyt-Top%2Fvue-next-admin)
- 感谢 [GFAST-UI](https://gitee.com/tiger1103/gfast-ui)
- 感谢 [SC-UI](https://gitee.com/lolicode/scui)

## 项目启动

按照以下步骤启动项目：

```bash
# 进入项目目录
cd qui-master

# 安装依赖
npm install

# 启动运行
npm run dev
```

Q-UI 提供了一个强大且灵活的平台，适合需要快速开发和部署后台管理系统的开发者和企业使用。