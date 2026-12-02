import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'
const pageConfig: PageConfig = {
  "title": "Meow Status",
  "links": [
    {
      "link": "https://github.com/ETC233233/MeowLauncher",
      "label": "MeowLauncher"
    }
  ],
  "group": {
    "MeowLauncher 核心服务": [
      "gateway-v2",
      "config-v2",
      "config-origin"
    ],
    "MeowLauncher 联机服务": [
      "account-health",
      "room-health",
      "online-package"
    ],
    "MeowLauncher 下载与加速": [
      "cdn1-asset",
      "cdn2-asset",
      "cf-origin-search",
      "cf-edge-search"
    ],
    "Minecraft 官方服务": [
      "mc-manifest",
      "mc-assets",
      "mc-libraries",
      "ms-login"
    ],
    "第三方资源与镜像": [
      "modrinth",
      "mcim",
      "bmclapi",
      "github"
    ],
    "Mod 加载器服务": [
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ]
  }
}
const workerConfig: WorkerConfig = {
  "monitors": [
    {
      "id": "gateway-v2",
      "name": "API 网关",
      "target": "https://ml-api.sadcgame.top/health",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "meow-gateway"
    },
    {
      "id": "config-v2",
      "name": "签名配置（网关）",
      "target": "https://ml-api.sadcgame.top/config",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "payload"
    },
    {
      "id": "config-origin",
      "name": "签名配置（源站）",
      "target": "https://meow-config.sadcgame.top/config",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "payload"
    },
    {
      "id": "account-health",
      "name": "联机账号服务",
      "target": "https://ml-api.sadcgame.top/account/health",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "ok"
    },
    {
      "id": "room-health",
      "name": "联机房间服务",
      "target": "https://ml-api.sadcgame.top/room/api/health",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "meow-room"
    },
    {
      "id": "online-package",
      "name": "联机组件下载",
      "target": "https://ml-api.sadcgame.top/dl/online/meow-online-1.0.0-api1-win-x64.zip",
      "method": "HEAD",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "文件或页面响应头可用性；不代表完整下载或哈希验证。"
    },
    {
      "id": "cdn1-asset",
      "name": "Assets CDN 1",
      "target": "https://assets.cdn.sadcgame.top/8f/8fb4f6725d8317a37e7f823ff424e66a46b9ef75",
      "method": "HEAD",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "文件或页面响应头可用性；不代表完整下载或哈希验证。"
    },
    {
      "id": "cdn2-asset",
      "name": "Assets CDN 2",
      "target": "https://assets.cdn2.sadcgame.top/8f/8fb4f6725d8317a37e7f823ff424e66a46b9ef75",
      "method": "HEAD",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "文件或页面响应头可用性；不代表完整下载或哈希验证。"
    },
    {
      "id": "cf-origin-search",
      "name": "CurseForge API 代理",
      "target": "https://cf-api.sadcgame.top/v1/mods/search?gameId=432&pageSize=1",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "data"
    },
    {
      "id": "cf-edge-search",
      "name": "CurseForge CDN 代理",
      "target": "https://cf-api.cdn2.sadcgame.top/v1/mods/search?gameId=432&pageSize=1",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "data"
    },
    {
      "id": "mc-manifest",
      "name": "Minecraft 版本清单",
      "target": "https://launchermeta.mojang.com/mc/game/version_manifest_v2.json",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "versions"
    },
    {
      "id": "mc-assets",
      "name": "Minecraft 资源下载",
      "target": "https://resources.download.minecraft.net/8f/8fb4f6725d8317a37e7f823ff424e66a46b9ef75",
      "method": "HEAD",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "文件或页面响应头可用性；不代表完整下载或哈希验证。"
    },
    {
      "id": "mc-libraries",
      "name": "Minecraft 依赖库",
      "target": "https://libraries.minecraft.net/org/lwjgl/lwjgl/3.3.3/lwjgl-3.3.3.jar",
      "method": "HEAD",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "文件或页面响应头可用性；不代表完整下载或哈希验证。"
    },
    {
      "id": "ms-login",
      "name": "Microsoft 登录元数据",
      "target": "https://login.microsoftonline.com/consumers/v2.0/.well-known/openid-configuration",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "authorization_endpoint"
    },
    {
      "id": "modrinth",
      "name": "Modrinth 搜索",
      "target": "https://api.modrinth.com/v2/search?limit=1",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "hits",
      "headers": {
        "User-Agent": "ETC233233/MeowLauncher-Status (github.com/ETC233233/UptimeFlare)"
      }
    },
    {
      "id": "mcim",
      "name": "MCIM CurseForge 镜像",
      "target": "https://mod.mcimirror.top/curseforge/v1/mods/search?gameId=432&pageSize=1",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "data"
    },
    {
      "id": "bmclapi",
      "name": "BMCLAPI 版本清单",
      "target": "https://bmclapi2.bangbang93.com/mc/game/version_manifest_v2.json",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "versions"
    },
    {
      "id": "github",
      "name": "GitHub 发布页",
      "target": "https://github.com/ETC233233/MeowLauncher/releases",
      "method": "HEAD",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "文件或页面响应头可用性；不代表完整下载或哈希验证。"
    },
    {
      "id": "fabric",
      "name": "Fabric Meta",
      "target": "https://meta.fabricmc.net/v2/versions/game",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "version"
    },
    {
      "id": "forge",
      "name": "Forge 版本清单",
      "target": "https://files.minecraftforge.net/net/minecraftforge/forge/promotions_slim.json",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "promos"
    },
    {
      "id": "neoforge",
      "name": "NeoForge Maven",
      "target": "https://maven.neoforged.net/releases/net/neoforged/neoforge/maven-metadata.xml",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "metadata"
    },
    {
      "id": "quilt",
      "name": "Quilt Meta",
      "target": "https://meta.quiltmc.org/v3/versions/game",
      "method": "GET",
      "expectedCodes": [
        200
      ],
      "timeout": 10000,
      "tooltip": "公开接口探测；不代表完整业务流程。",
      "responseKeyword": "version"
    }
  ]
}
const maintenances: MaintenanceConfig[] = []
export { maintenances, pageConfig, workerConfig }
