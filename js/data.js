const portfolioData = {
  name: "Ekin Uyumaz",
  title: "Game Developer",
  contact: {
    email: "ekin_uyumaz@hotmail.com",
    phone: "+905316703055",
    location: "Ankara, Turkey",
    linkedin: "https://linkedin.com/in/ekinuyumaz"
  },
  summary: "A game developer with 7+ years of experience in Unity and C# building mobile games across diverse genres. Contributed to 100+ games, several surpassing millions of downloads. Skilled in gameplay implementation, optimization, testing, tool development and LiveOps.",
  experience: [
      {
          position: "Game Developer",
          company: "Warlock Arts",
          period: "09/2018 - 10/2019",
          location: "Ankara, Turkey",
          responsibilities: [
              "Developed prototype clones of well-known titles such as Guitar Hero and Slime Rancher for PC using Unity and C#.",
              "Prototyped mobile clones of Bubble Shooter, Brick Breaker, and Words of Wonders using Unity and C#."
          ],
          links: [
              "https://www.warlockarts.com/"
          ]
      },
    {
      position: "Game Developer",
      company: "APPS",
      period: "01/2020 - 06/2025",
      location: "Ankara, Turkey",
      responsibilities: [
        "Contributed to 100+ mobile games, including prototypes, feature implementation, testing, cross-company collaboration, SDK integration, and live releases.",
        "Got directly involved in all development processes, some games achieving millions of downloads worldwide."
      ],
      projects: [
        {
          name: "Fashion Battle",
          description: "A styling game where players compete to create the best combination of outfits and accessories.",
          icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/30/e0/50/30e050cc-a97f-6541-f955-dabfbe65bd0b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
          platforms: ["Unity", "C#", "Android", "iOS"],
          downloads: "115M+",
          contributions: [
            "Implemented all core gameplay mechanics",
            "Designed dynamic level looping based on user behavior",
            "Developed an AI decision-making system responsive to user behavior",
            "Integrated rewarded ads to increase monetization",
            "Built an internal level editor to improve the level design experience"
          ],
          links: [
            "https://apps.apple.com/us/app/fashion-battle-dress-up-game/id1560663843"
          ]
        },
        {
          name: "Drill and Collect",
          description: "A resource-management game built around drilling mechanics and item collection.",
          icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3f/88/45/3f8845e6-c185-57fa-e33f-c569991dff5e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
          platforms: ["Unity", "C#", "Android", "iOS"],
          downloads: "15M+",
          contributions: [
            "Implemented all underground gameplay mechanics",
            "Developed LiveOps events managed via web-based tools",
            "Integrated rewarded ads to support monetization",
            "Added character customization systems",
            "Applied multiple optimization methods to improve CPU, GPU, and RAM efficiency",
            "Refactored and reorganized code to adapt to evolving gameplay features"
          ],
          links: [
            "https://apps.apple.com/tr/app/drill-collect-idle-mine-dig/id1642304873"
          ]
        },
        {
          name: "Harvest Hustle",
          description: "A farm resource management game (in development).",
          icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/64/b1/c6/64b1c665-6f02-8a09-9bab-ac226f986a14/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
          platforms: ["Unity", "C#", "Android", "iOS"],
          contributions: [
            "Built a modular architecture using SOAP (ScriptableObject Architectural Pattern)",
            "Implemented farming mechanics: planting, harvesting, and resource collection",
            "Developed a complex resource production system to manage resource flow",
            "Built worker AI with NavMesh pathfinding for automation",
            "Optimized memory via Addressables and structured systems with Assembly Definitions"
          ],
          links: [
            "https://apps.apple.com/us/app/harvest-hustle/id6747579767"
          ]
        },
        {
          name: "Trivia Race 3D",
          description: "A competitive racing and trivia game.",
          icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/c1/47/82c14735-50fd-a505-6559-38aca77d3818/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
          platforms: ["Unity", "C#", "Android", "iOS"],
          downloads: "10M+",
          contributions: [
            "Contributed to level design",
            "Corrected numerous localization and translation issues"
          ],
          links: [
            "https://apps.apple.com/us/app/trivia-race-3d-guess-quizup/id1497867183"
          ]
        },
        {
          name: "Word Box",
          description: "A word finding puzzle game.",
          platforms: ["Unity", "C#", "Android", "iOS"],
          downloads: "1M+ before removal",
          contributions: [
            "Reworked puzzle generation algorithm for smoother gameplay"
          ]
        },
        {
          name: "Detectives & Puzzles",
          description: "A jigsaw puzzle game, awarded Best Indie Game by Google Play Store.",
          icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/48/0f/e6/480fe6c9-97f5-e3f0-9a4e-4ac38084ec56/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-85-220.png/512x512bb.jpg",
          platforms: ["Unity", "C#", "Android", "iOS"],
          contributions: [
            "Implemented the main jigsaw puzzle mechanic",
            "Developed the dialogue and story system"
          ],
          links: [
            "https://apps.apple.com/us/app/detective-puzzles-mystery/id1497671053"
          ]
        }
      ]
    }
  ],
  education: {
    degree: "B.Sc. in Computer Engineering",
    institution: "Bilkent University",
    period: "2014 - 2018",
    location: "Ankara, Turkey"
  },
  skills: {
    game_development: [
      "Unity",
      "LiveOps",
      "Addressables",
      "NavMesh",
      "Assembly Definitions",
      "SDK Integration",
      "Cinemachine",
      "SOAP (Scriptable Object Architectural Pattern)",
      "URP",
      "Optimization",
      "Analytics",
      "A/B Testing",
      "Agile Development", 
        "Photon PUN"
    ],
    programming_languages: ["C#", "Java", "C++"],
    tools: ["Unity", "Rider", "Slack", "Sourcetree", "ChatGPT"],
    platforms: ["Android", "iOS"],
    web_tools: [
      "GitHub",
      "GitLab",
      "Trello",
      "Asana",
      "Notion",
      "GameAnalytics",
      "Firebase",
      "Meta for Developers",
      "App Store Connect",
      "Google Play Console"
    ]
  },
  awards: [
    {
      name: "Best User Experience Award",
      organization: "Bilkent University CSFair",
      project: {
        name: "Cool Pets",
        description: "A PC game where you train your pet cat by rewarding its good behavior and discouraging bad behavior.",
        links: [
          "https://irmakakkuzulu.wixsite.com/coolpets"
        ]
      }
    }
  ],
  languages: [
    { language: "Turkish", proficiency: "Native/Bilingual" },
    { language: "English", proficiency: "Fluent" }
  ]
};
