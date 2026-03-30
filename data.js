var APP_DATA = {
  "scenes": [
    {
      "id": "0-scene-8_1",
      "name": "Scene 8_1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.02474260260270178,
        "pitch": 0.012323112860283203,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.26856942041495735,
          "pitch": 0.0456629932634538,
          "rotation": 0,
          "target": "1-scene-9"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-scene-9",
      "name": "Scene 9",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0051521249925557,
          "pitch": 0.06328508793192711,
          "rotation": 0,
          "target": "2-scene-10"
        },
        {
          "yaw": -1.23923683950024,
          "pitch": 0.03339813406030068,
          "rotation": 0,
          "target": "0-scene-8_1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-scene-10",
      "name": "Scene 10",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.9354120922295142,
          "pitch": 0.16929681006685726,
          "rotation": 0,
          "target": "1-scene-9"
        },
        {
          "yaw": -1.50265407511311,
          "pitch": 0.0756224438074824,
          "rotation": 6.283185307179586,
          "target": "0-scene-8_1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
