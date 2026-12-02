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
    "Core services": [
      "gateway",
      "config"
    ],
    "Resource delivery": [
      "assets",
      "cdn1",
      "cdn2",
      "cdn3",
      "dl",
      "dlcdn",
      "apicdn",
      "cfcdn"
    ]
  }
}
const workerConfig: WorkerConfig = {
  "monitors": [
    {
      "id": "gateway",
      "name": "API Gateway",
      "method": "GET",
      "target": "https://ml-api.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "config",
      "name": "Configuration",
      "method": "GET",
      "target": "https://meow-config.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "assets",
      "name": "Assets Origin",
      "method": "GET",
      "target": "https://assets.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "cdn1",
      "name": "Assets CDN 1",
      "method": "GET",
      "target": "https://assets.cdn.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "cdn2",
      "name": "Assets CDN 2",
      "method": "GET",
      "target": "https://assets.cdn2.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "cdn3",
      "name": "Assets CDN 3",
      "method": "GET",
      "target": "https://assets.cdn3.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "dl",
      "name": "Download Origin",
      "method": "GET",
      "target": "https://dl.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "dlcdn",
      "name": "Download CDN",
      "method": "GET",
      "target": "https://dl.cdn.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "apicdn",
      "name": "API CDN",
      "method": "GET",
      "target": "https://ml-api.cdn.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    },
    {
      "id": "cfcdn",
      "name": "CurseForge CDN",
      "method": "GET",
      "target": "https://cf-api.cdn2.sadcgame.top/",
      "tooltip": "HTTP reachability only; not functional health or download integrity.",
      "expectedCodes": [
        200,
        204,
        301,
        302,
        307,
        308,
        401,
        403,
        404,
        405
      ],
      "timeout": 10000
    }
  ]
}
const maintenances: MaintenanceConfig[] = []
export { maintenances, pageConfig, workerConfig }
