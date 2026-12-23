export const catalog = [
  {
    "id": "chloride-precip",
    "book": "必修1",
    "topic": "卤素",
    "title": "氯离子检验",
    "equation": "AgNO3 + NaCl → AgCl + NaNO3",
    "scene": "precip",
    "point": "离子反应与沉淀",
    "note": "白色氯化银沉淀；旁观离子不参与净离子反应。",
    "species": [
      {
        "id": "AgNO3",
        "formula": "AgNO3",
        "charge": 0,
        "state": "other",
        "name": "AgNO3",
        "initial": 1
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 1
      },
      {
        "id": "AgCl",
        "formula": "AgCl",
        "charge": 0,
        "state": "other",
        "name": "AgCl",
        "initial": 0
      },
      {
        "id": "NaNO3",
        "formula": "NaNO3",
        "charge": 0,
        "state": "other",
        "name": "NaNO3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "chloride-precip",
        "stoichiometry": {
          "AgNO3": -1,
          "NaCl": -1,
          "AgCl": 1,
          "NaNO3": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "bromide-precip",
    "book": "必修1",
    "topic": "卤素",
    "title": "溴离子检验",
    "equation": "AgNO3 + KBr → AgBr + KNO3",
    "scene": "precip",
    "point": "卤化银",
    "note": "浅黄色沉淀。",
    "species": [
      {
        "id": "AgNO3",
        "formula": "AgNO3",
        "charge": 0,
        "state": "other",
        "name": "AgNO3",
        "initial": 1
      },
      {
        "id": "KBr",
        "formula": "KBr",
        "charge": 0,
        "state": "other",
        "name": "KBr",
        "initial": 1
      },
      {
        "id": "AgBr",
        "formula": "AgBr",
        "charge": 0,
        "state": "other",
        "name": "AgBr",
        "initial": 0
      },
      {
        "id": "KNO3",
        "formula": "KNO3",
        "charge": 0,
        "state": "other",
        "name": "KNO3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "bromide-precip",
        "stoichiometry": {
          "AgNO3": -1,
          "KBr": -1,
          "AgBr": 1,
          "KNO3": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iodide-precip",
    "book": "必修1",
    "topic": "卤素",
    "title": "碘离子检验",
    "equation": "AgNO3 + KI → AgI + KNO3",
    "scene": "precip",
    "point": "卤化银",
    "note": "黄色沉淀。",
    "species": [
      {
        "id": "AgNO3",
        "formula": "AgNO3",
        "charge": 0,
        "state": "other",
        "name": "AgNO3",
        "initial": 1
      },
      {
        "id": "KI",
        "formula": "KI",
        "charge": 0,
        "state": "other",
        "name": "KI",
        "initial": 1
      },
      {
        "id": "AgI",
        "formula": "AgI",
        "charge": 0,
        "state": "other",
        "name": "AgI",
        "initial": 0
      },
      {
        "id": "KNO3",
        "formula": "KNO3",
        "charge": 0,
        "state": "other",
        "name": "KNO3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iodide-precip",
        "stoichiometry": {
          "AgNO3": -1,
          "KI": -1,
          "AgI": 1,
          "KNO3": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "halogen-br",
    "book": "必修1",
    "topic": "卤素",
    "title": "氯置换溴",
    "equation": "Cl2 + 2KBr → 2KCl + Br2",
    "scene": "symbol",
    "point": "卤素氧化性",
    "note": "溴的生成是总反应示意；仅概念观察。",
    "species": [
      {
        "id": "Cl2",
        "formula": "Cl2",
        "charge": 0,
        "state": "other",
        "name": "Cl2",
        "initial": 1
      },
      {
        "id": "KBr",
        "formula": "KBr",
        "charge": 0,
        "state": "other",
        "name": "KBr",
        "initial": 2
      },
      {
        "id": "KCl",
        "formula": "KCl",
        "charge": 0,
        "state": "other",
        "name": "KCl",
        "initial": 0
      },
      {
        "id": "Br2",
        "formula": "Br2",
        "charge": 0,
        "state": "other",
        "name": "Br2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "halogen-br",
        "stoichiometry": {
          "Cl2": -1,
          "KBr": -2,
          "KCl": 2,
          "Br2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "halogen-i",
    "book": "必修1",
    "topic": "卤素",
    "title": "氯置换碘",
    "equation": "Cl2 + 2KI → 2KCl + I2",
    "scene": "symbol",
    "point": "卤素氧化性",
    "note": "碘的生成是总反应示意；仅概念观察。",
    "species": [
      {
        "id": "Cl2",
        "formula": "Cl2",
        "charge": 0,
        "state": "other",
        "name": "Cl2",
        "initial": 1
      },
      {
        "id": "KI",
        "formula": "KI",
        "charge": 0,
        "state": "other",
        "name": "KI",
        "initial": 2
      },
      {
        "id": "KCl",
        "formula": "KCl",
        "charge": 0,
        "state": "other",
        "name": "KCl",
        "initial": 0
      },
      {
        "id": "I2",
        "formula": "I2",
        "charge": 0,
        "state": "other",
        "name": "I2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "halogen-i",
        "stoichiometry": {
          "Cl2": -1,
          "KI": -2,
          "KCl": 2,
          "I2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "bromine-i",
    "book": "必修1",
    "topic": "卤素",
    "title": "溴置换碘",
    "equation": "Br2 + 2KI → 2KBr + I2",
    "scene": "symbol",
    "point": "氧化还原",
    "note": "碘生成，比较氧化性。",
    "species": [
      {
        "id": "Br2",
        "formula": "Br2",
        "charge": 0,
        "state": "other",
        "name": "Br2",
        "initial": 1
      },
      {
        "id": "KI",
        "formula": "KI",
        "charge": 0,
        "state": "other",
        "name": "KI",
        "initial": 2
      },
      {
        "id": "KBr",
        "formula": "KBr",
        "charge": 0,
        "state": "other",
        "name": "KBr",
        "initial": 0
      },
      {
        "id": "I2",
        "formula": "I2",
        "charge": 0,
        "state": "other",
        "name": "I2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "bromine-i",
        "stoichiometry": {
          "Br2": -1,
          "KI": -2,
          "KBr": 2,
          "I2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "chlorine-water",
    "book": "必修1",
    "topic": "卤素",
    "title": "氯与水的平衡",
    "equation": "Cl2 + H2O ⇌ HCl + HClO",
    "scene": "equilibrium",
    "point": "可逆反应",
    "note": "定性展示组成变化，不预测真实平衡。",
    "species": [
      {
        "id": "Cl2",
        "formula": "Cl2",
        "charge": 0,
        "state": "other",
        "name": "Cl2",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 0
      },
      {
        "id": "HClO",
        "formula": "HClO",
        "charge": 0,
        "state": "other",
        "name": "HClO",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "chlorine-water",
        "stoichiometry": {
          "Cl2": -1,
          "H2O": -1,
          "HCl": 1,
          "HClO": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "neutral",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "盐酸与氢氧化钠中和",
    "equation": "HCl + NaOH → NaCl + H2O",
    "scene": "neutral",
    "point": "酸碱中和",
    "note": "净反应为水合氢离子与氢氧根生成水；不将示意进度当成 pH。",
    "species": [
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "neutral",
        "stoichiometry": {
          "HCl": -1,
          "NaOH": -1,
          "NaCl": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "neutral-h2so4",
    "book": "必修1",
    "topic": "离子反应",
    "title": "硫酸与氢氧化钠中和",
    "equation": "H2SO4 + 2NaOH → Na2SO4 + 2H2O",
    "scene": "neutral",
    "point": "酸碱中和",
    "note": "化学计量关系。",
    "species": [
      {
        "id": "H2SO4",
        "formula": "H2SO4",
        "charge": 0,
        "state": "other",
        "name": "H2SO4",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 2
      },
      {
        "id": "Na2SO4",
        "formula": "Na2SO4",
        "charge": 0,
        "state": "other",
        "name": "Na2SO4",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "neutral-h2so4",
        "stoichiometry": {
          "H2SO4": -1,
          "NaOH": -2,
          "Na2SO4": 1,
          "H2O": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "barium-sulfate",
    "book": "必修1",
    "topic": "硫",
    "title": "硫酸根检验",
    "equation": "BaCl2 + Na2SO4 → BaSO4 + 2NaCl",
    "scene": "precip",
    "point": "离子反应",
    "note": "白色硫酸钡沉淀。",
    "species": [
      {
        "id": "BaCl2",
        "formula": "BaCl2",
        "charge": 0,
        "state": "other",
        "name": "BaCl2",
        "initial": 1
      },
      {
        "id": "Na2SO4",
        "formula": "Na2SO4",
        "charge": 0,
        "state": "other",
        "name": "Na2SO4",
        "initial": 1
      },
      {
        "id": "BaSO4",
        "formula": "BaSO4",
        "charge": 0,
        "state": "other",
        "name": "BaSO4",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "barium-sulfate",
        "stoichiometry": {
          "BaCl2": -1,
          "Na2SO4": -1,
          "BaSO4": 1,
          "NaCl": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "sulfur-oxide",
    "book": "必修1",
    "topic": "硫",
    "title": "硫氧化",
    "equation": "S + O2 → SO2",
    "scene": "symbol",
    "point": "氧化还原",
    "note": "概念示意；不提供实际操作条件。",
    "species": [
      {
        "id": "S",
        "formula": "S",
        "charge": 0,
        "state": "other",
        "name": "S",
        "initial": 1
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "SO2",
        "formula": "SO2",
        "charge": 0,
        "state": "other",
        "name": "SO2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sulfur-oxide",
        "stoichiometry": {
          "S": -1,
          "O2": -1,
          "SO2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "sulfur-trioxide",
    "book": "必修1",
    "topic": "硫",
    "title": "二氧化硫氧化平衡",
    "equation": "2SO2 + O2 ⇌ 2SO3",
    "scene": "industrial",
    "point": "可逆反应",
    "note": "工业流程的反应核心；不提供工况。",
    "species": [
      {
        "id": "SO2",
        "formula": "SO2",
        "charge": 0,
        "state": "other",
        "name": "SO2",
        "initial": 2
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "SO3",
        "formula": "SO3",
        "charge": 0,
        "state": "other",
        "name": "SO3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sulfur-trioxide",
        "stoichiometry": {
          "SO2": -2,
          "O2": -1,
          "SO3": 2
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "sulfuric",
    "book": "必修1",
    "topic": "硫",
    "title": "三氧化硫与水总反应",
    "equation": "SO3 + H2O → H2SO4",
    "scene": "symbol",
    "point": "化合反应",
    "note": "方程式层面的总反应，并非工业吸收步骤。",
    "species": [
      {
        "id": "SO3",
        "formula": "SO3",
        "charge": 0,
        "state": "other",
        "name": "SO3",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "H2SO4",
        "formula": "H2SO4",
        "charge": 0,
        "state": "other",
        "name": "H2SO4",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sulfuric",
        "stoichiometry": {
          "SO3": -1,
          "H2O": -1,
          "H2SO4": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "sulfur-base",
    "book": "必修1",
    "topic": "硫",
    "title": "二氧化硫与碱总反应",
    "equation": "SO2 + 2NaOH → Na2SO3 + H2O",
    "scene": "symbol",
    "point": "酸性氧化物",
    "note": "足量碱条件下的总反应。",
    "species": [
      {
        "id": "SO2",
        "formula": "SO2",
        "charge": 0,
        "state": "other",
        "name": "SO2",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 2
      },
      {
        "id": "Na2SO3",
        "formula": "Na2SO3",
        "charge": 0,
        "state": "other",
        "name": "Na2SO3",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sulfur-base",
        "stoichiometry": {
          "SO2": -1,
          "NaOH": -2,
          "Na2SO3": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ammonium",
    "book": "必修1",
    "topic": "氮",
    "title": "铵根与氢氧根总反应",
    "equation": "NH4Cl + NaOH → NaCl + NH3 + H2O",
    "scene": "symbol",
    "point": "铵盐性质",
    "note": "概念展示，不提供有害气体制取步骤。",
    "species": [
      {
        "id": "NH4Cl",
        "formula": "NH4Cl",
        "charge": 0,
        "state": "other",
        "name": "NH4Cl",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      },
      {
        "id": "NH3",
        "formula": "NH3",
        "charge": 0,
        "state": "other",
        "name": "NH3",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ammonium",
        "stoichiometry": {
          "NH4Cl": -1,
          "NaOH": -1,
          "NaCl": 1,
          "NH3": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ammonia",
    "book": "选必1",
    "topic": "平衡与化工",
    "title": "合成氨",
    "equation": "N2 + 3H2 ⇌ 2NH3",
    "scene": "industrial",
    "point": "化学平衡",
    "note": "可逆总反应；示意进度不是平衡预测。",
    "species": [
      {
        "id": "N2",
        "formula": "N2",
        "charge": 0,
        "state": "other",
        "name": "N2",
        "initial": 1
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 3
      },
      {
        "id": "NH3",
        "formula": "NH3",
        "charge": 0,
        "state": "other",
        "name": "NH3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ammonia",
        "stoichiometry": {
          "N2": -1,
          "H2": -3,
          "NH3": 2
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "ammonia-water",
    "book": "必修1",
    "topic": "氮",
    "title": "氨在水中的平衡",
    "equation": "NH3 + H2O ⇌ NH4+ + OH-",
    "scene": "equilibrium",
    "point": "弱碱电离",
    "note": "氨在水中的电离平衡。",
    "species": [
      {
        "id": "NH3",
        "formula": "NH3",
        "charge": 0,
        "state": "other",
        "name": "NH3",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "NH4+",
        "formula": "NH4",
        "charge": 1,
        "state": "other",
        "name": "NH4+",
        "initial": 0
      },
      {
        "id": "OH-",
        "formula": "OH",
        "charge": -1,
        "state": "other",
        "name": "OH-",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ammonia-water",
        "stoichiometry": {
          "NH3": -1,
          "H2O": -1,
          "NH4+": 1,
          "OH-": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "nitrogen-oxide",
    "book": "必修1",
    "topic": "氮",
    "title": "一氧化氮氧化",
    "equation": "2NO + O2 → 2NO2",
    "scene": "symbol",
    "point": "氧化还原",
    "note": "概念示意，不提供有害气体操作条件。",
    "species": [
      {
        "id": "NO",
        "formula": "NO",
        "charge": 0,
        "state": "other",
        "name": "NO",
        "initial": 2
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "NO2",
        "formula": "NO2",
        "charge": 0,
        "state": "other",
        "name": "NO2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "nitrogen-oxide",
        "stoichiometry": {
          "NO": -2,
          "O2": -1,
          "NO2": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "nitrogen-dioxide",
    "book": "必修1",
    "topic": "氮",
    "title": "二氧化氮与水总反应",
    "equation": "3NO2 + H2O → 2HNO3 + NO",
    "scene": "symbol",
    "point": "氧化还原",
    "note": "概念展示，不提供实际操作条件。",
    "species": [
      {
        "id": "NO2",
        "formula": "NO2",
        "charge": 0,
        "state": "other",
        "name": "NO2",
        "initial": 3
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "HNO3",
        "formula": "HNO3",
        "charge": 0,
        "state": "other",
        "name": "HNO3",
        "initial": 0
      },
      {
        "id": "NO",
        "formula": "NO",
        "charge": 0,
        "state": "other",
        "name": "NO",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "nitrogen-dioxide",
        "stoichiometry": {
          "NO2": -3,
          "H2O": -1,
          "HNO3": 2,
          "NO": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "hydrate",
    "book": "必修1",
    "topic": "硫",
    "title": "硫酸铜晶体失去结晶水",
    "equation": "CuSO4·5H2O → CuSO4 + 5H2O",
    "scene": "solid",
    "point": "晶体与结晶水",
    "note": "蓝色晶体与无水硫酸铜的差异。",
    "species": [
      {
        "id": "CuSO4·5H2O",
        "formula": "CuSO4·5H2O",
        "charge": 0,
        "state": "other",
        "name": "CuSO4·5H2O",
        "initial": 1
      },
      {
        "id": "CuSO4",
        "formula": "CuSO4",
        "charge": 0,
        "state": "other",
        "name": "CuSO4",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "hydrate",
        "stoichiometry": {
          "CuSO4·5H2O": -1,
          "CuSO4": 1,
          "H2O": 5
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "magnesium",
    "book": "必修2",
    "topic": "金属",
    "title": "镁与氧气",
    "equation": "2Mg + O2 → 2MgO",
    "scene": "solid",
    "point": "金属氧化",
    "note": "白色氧化镁；不模拟实际点火。",
    "species": [
      {
        "id": "Mg",
        "formula": "Mg",
        "charge": 0,
        "state": "other",
        "name": "Mg",
        "initial": 2
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "MgO",
        "formula": "MgO",
        "charge": 0,
        "state": "other",
        "name": "MgO",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "magnesium",
        "stoichiometry": {
          "Mg": -2,
          "O2": -1,
          "MgO": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "aluminum",
    "book": "必修2",
    "topic": "金属",
    "title": "铝与氧气",
    "equation": "4Al + 3O2 → 2Al2O3",
    "scene": "solid",
    "point": "金属氧化",
    "note": "氧化铝保护层概念。",
    "species": [
      {
        "id": "Al",
        "formula": "Al",
        "charge": 0,
        "state": "other",
        "name": "Al",
        "initial": 4
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 3
      },
      {
        "id": "Al2O3",
        "formula": "Al2O3",
        "charge": 0,
        "state": "other",
        "name": "Al2O3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "aluminum",
        "stoichiometry": {
          "Al": -4,
          "O2": -3,
          "Al2O3": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron-oxygen",
    "book": "必修2",
    "topic": "金属",
    "title": "铁与氧气",
    "equation": "3Fe + 2O2 → Fe3O4",
    "scene": "solid",
    "point": "金属氧化",
    "note": "特定总反应，不等同于自然锈蚀。",
    "species": [
      {
        "id": "Fe",
        "formula": "Fe",
        "charge": 0,
        "state": "other",
        "name": "Fe",
        "initial": 3
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 2
      },
      {
        "id": "Fe3O4",
        "formula": "Fe3O4",
        "charge": 0,
        "state": "other",
        "name": "Fe3O4",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-oxygen",
        "stoichiometry": {
          "Fe": -3,
          "O2": -2,
          "Fe3O4": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "copper-oxygen",
    "book": "必修2",
    "topic": "金属",
    "title": "铜与氧气",
    "equation": "2Cu + O2 → 2CuO",
    "scene": "solid",
    "point": "金属氧化",
    "note": "生成黑色氧化铜。",
    "species": [
      {
        "id": "Cu",
        "formula": "Cu",
        "charge": 0,
        "state": "other",
        "name": "Cu",
        "initial": 2
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "CuO",
        "formula": "CuO",
        "charge": 0,
        "state": "other",
        "name": "CuO",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "copper-oxygen",
        "stoichiometry": {
          "Cu": -2,
          "O2": -1,
          "CuO": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron-copper",
    "book": "必修2",
    "topic": "金属",
    "title": "铁置换铜",
    "equation": "Fe + CuSO4 → FeSO4 + Cu",
    "scene": "solid",
    "point": "金属活动性",
    "note": "铜的析出，溶液颜色随组成变化。",
    "species": [
      {
        "id": "Fe",
        "formula": "Fe",
        "charge": 0,
        "state": "other",
        "name": "Fe",
        "initial": 1
      },
      {
        "id": "CuSO4",
        "formula": "CuSO4",
        "charge": 0,
        "state": "other",
        "name": "CuSO4",
        "initial": 1
      },
      {
        "id": "FeSO4",
        "formula": "FeSO4",
        "charge": 0,
        "state": "other",
        "name": "FeSO4",
        "initial": 0
      },
      {
        "id": "Cu",
        "formula": "Cu",
        "charge": 0,
        "state": "other",
        "name": "Cu",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-copper",
        "stoichiometry": {
          "Fe": -1,
          "CuSO4": -1,
          "FeSO4": 1,
          "Cu": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "zinc-copper",
    "book": "必修2",
    "topic": "金属",
    "title": "锌置换铜",
    "equation": "Zn + CuSO4 → ZnSO4 + Cu",
    "scene": "solid",
    "point": "金属活动性",
    "note": "红色铜析出。",
    "species": [
      {
        "id": "Zn",
        "formula": "Zn",
        "charge": 0,
        "state": "other",
        "name": "Zn",
        "initial": 1
      },
      {
        "id": "CuSO4",
        "formula": "CuSO4",
        "charge": 0,
        "state": "other",
        "name": "CuSO4",
        "initial": 1
      },
      {
        "id": "ZnSO4",
        "formula": "ZnSO4",
        "charge": 0,
        "state": "other",
        "name": "ZnSO4",
        "initial": 0
      },
      {
        "id": "Cu",
        "formula": "Cu",
        "charge": 0,
        "state": "other",
        "name": "Cu",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "zinc-copper",
        "stoichiometry": {
          "Zn": -1,
          "CuSO4": -1,
          "ZnSO4": 1,
          "Cu": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "zinc-acid",
    "book": "必修2",
    "topic": "金属",
    "title": "锌与酸",
    "equation": "Zn + 2HCl → ZnCl2 + H2",
    "scene": "gas",
    "point": "金属活动性",
    "note": "氢气形成；虚拟示意。",
    "species": [
      {
        "id": "Zn",
        "formula": "Zn",
        "charge": 0,
        "state": "other",
        "name": "Zn",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 2
      },
      {
        "id": "ZnCl2",
        "formula": "ZnCl2",
        "charge": 0,
        "state": "other",
        "name": "ZnCl2",
        "initial": 0
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "zinc-acid",
        "stoichiometry": {
          "Zn": -1,
          "HCl": -2,
          "ZnCl2": 1,
          "H2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "magnesium-acid",
    "book": "必修2",
    "topic": "金属",
    "title": "镁与酸",
    "equation": "Mg + 2HCl → MgCl2 + H2",
    "scene": "gas",
    "point": "金属活动性",
    "note": "氢气形成；虚拟示意。",
    "species": [
      {
        "id": "Mg",
        "formula": "Mg",
        "charge": 0,
        "state": "other",
        "name": "Mg",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 2
      },
      {
        "id": "MgCl2",
        "formula": "MgCl2",
        "charge": 0,
        "state": "other",
        "name": "MgCl2",
        "initial": 0
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "magnesium-acid",
        "stoichiometry": {
          "Mg": -1,
          "HCl": -2,
          "MgCl2": 1,
          "H2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron-acid",
    "book": "必修2",
    "topic": "金属",
    "title": "铁与酸",
    "equation": "Fe + 2HCl → FeCl2 + H2",
    "scene": "gas",
    "point": "金属活动性",
    "note": "亚铁盐与氢气生成。",
    "species": [
      {
        "id": "Fe",
        "formula": "Fe",
        "charge": 0,
        "state": "other",
        "name": "Fe",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 2
      },
      {
        "id": "FeCl2",
        "formula": "FeCl2",
        "charge": 0,
        "state": "other",
        "name": "FeCl2",
        "initial": 0
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-acid",
        "stoichiometry": {
          "Fe": -1,
          "HCl": -2,
          "FeCl2": 1,
          "H2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "al-oxide-acid",
    "book": "必修2",
    "topic": "金属",
    "title": "氧化铝与酸",
    "equation": "Al2O3 + 6HCl → 2AlCl3 + 3H2O",
    "scene": "solid",
    "point": "两性氧化物",
    "note": "酸性环境中的总反应。",
    "species": [
      {
        "id": "Al2O3",
        "formula": "Al2O3",
        "charge": 0,
        "state": "other",
        "name": "Al2O3",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 6
      },
      {
        "id": "AlCl3",
        "formula": "AlCl3",
        "charge": 0,
        "state": "other",
        "name": "AlCl3",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "al-oxide-acid",
        "stoichiometry": {
          "Al2O3": -1,
          "HCl": -6,
          "AlCl3": 2,
          "H2O": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "al-hydroxide-acid",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化铝与酸",
    "equation": "Al(OH)3 + 3HCl → AlCl3 + 3H2O",
    "scene": "solid",
    "point": "两性氢氧化物",
    "note": "沉淀消耗。",
    "species": [
      {
        "id": "Al(OH)3",
        "formula": "Al(OH)3",
        "charge": 0,
        "state": "other",
        "name": "Al(OH)3",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 3
      },
      {
        "id": "AlCl3",
        "formula": "AlCl3",
        "charge": 0,
        "state": "other",
        "name": "AlCl3",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "al-hydroxide-acid",
        "stoichiometry": {
          "Al(OH)3": -1,
          "HCl": -3,
          "AlCl3": 1,
          "H2O": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "al-hydroxide-base",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化铝与碱",
    "equation": "Al(OH)3 + NaOH → NaAlO2 + 2H2O",
    "scene": "solid",
    "point": "两性氢氧化物",
    "note": "传统总式简写；水溶液铝酸根常表示为四羟基合铝酸根。",
    "species": [
      {
        "id": "Al(OH)3",
        "formula": "Al(OH)3",
        "charge": 0,
        "state": "other",
        "name": "Al(OH)3",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "NaAlO2",
        "formula": "NaAlO2",
        "charge": 0,
        "state": "other",
        "name": "NaAlO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "al-hydroxide-base",
        "stoichiometry": {
          "Al(OH)3": -1,
          "NaOH": -1,
          "NaAlO2": 1,
          "H2O": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "al-precip",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化铝沉淀",
    "equation": "AlCl3 + 3NaOH → Al(OH)3 + 3NaCl",
    "scene": "precip",
    "point": "两性氢氧化物",
    "note": "白色胶状沉淀；过量碱可使其溶解。",
    "species": [
      {
        "id": "AlCl3",
        "formula": "AlCl3",
        "charge": 0,
        "state": "other",
        "name": "AlCl3",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 3
      },
      {
        "id": "Al(OH)3",
        "formula": "Al(OH)3",
        "charge": 0,
        "state": "other",
        "name": "Al(OH)3",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "al-precip",
        "stoichiometry": {
          "AlCl3": -1,
          "NaOH": -3,
          "Al(OH)3": 1,
          "NaCl": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron2-precip",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化亚铁沉淀",
    "equation": "FeSO4 + 2NaOH → Fe(OH)2 + Na2SO4",
    "scene": "precip",
    "point": "铁的价态",
    "note": "新生沉淀易受空气氧化，颜色随氧化变化。",
    "species": [
      {
        "id": "FeSO4",
        "formula": "FeSO4",
        "charge": 0,
        "state": "other",
        "name": "FeSO4",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 2
      },
      {
        "id": "Fe(OH)2",
        "formula": "Fe(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Fe(OH)2",
        "initial": 0
      },
      {
        "id": "Na2SO4",
        "formula": "Na2SO4",
        "charge": 0,
        "state": "other",
        "name": "Na2SO4",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron2-precip",
        "stoichiometry": {
          "FeSO4": -1,
          "NaOH": -2,
          "Fe(OH)2": 1,
          "Na2SO4": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron3-precip",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化铁沉淀",
    "equation": "FeCl3 + 3NaOH → Fe(OH)3 + 3NaCl",
    "scene": "precip",
    "point": "铁的价态",
    "note": "红褐色沉淀。",
    "species": [
      {
        "id": "FeCl3",
        "formula": "FeCl3",
        "charge": 0,
        "state": "other",
        "name": "FeCl3",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 3
      },
      {
        "id": "Fe(OH)3",
        "formula": "Fe(OH)3",
        "charge": 0,
        "state": "other",
        "name": "Fe(OH)3",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron3-precip",
        "stoichiometry": {
          "FeCl3": -1,
          "NaOH": -3,
          "Fe(OH)3": 1,
          "NaCl": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron2-oxidation",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化亚铁氧化",
    "equation": "4Fe(OH)2 + O2 + 2H2O → 4Fe(OH)3",
    "scene": "solid",
    "point": "铁的价态",
    "note": "沉淀向红褐色转变的总反应。",
    "species": [
      {
        "id": "Fe(OH)2",
        "formula": "Fe(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Fe(OH)2",
        "initial": 4
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 2
      },
      {
        "id": "Fe(OH)3",
        "formula": "Fe(OH)3",
        "charge": 0,
        "state": "other",
        "name": "Fe(OH)3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron2-oxidation",
        "stoichiometry": {
          "Fe(OH)2": -4,
          "O2": -1,
          "H2O": -2,
          "Fe(OH)3": 4
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "copper-precip",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化铜沉淀",
    "equation": "CuSO4 + 2NaOH → Cu(OH)2 + Na2SO4",
    "scene": "precip",
    "point": "离子反应",
    "note": "蓝色沉淀。",
    "species": [
      {
        "id": "CuSO4",
        "formula": "CuSO4",
        "charge": 0,
        "state": "other",
        "name": "CuSO4",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 2
      },
      {
        "id": "Cu(OH)2",
        "formula": "Cu(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Cu(OH)2",
        "initial": 0
      },
      {
        "id": "Na2SO4",
        "formula": "Na2SO4",
        "charge": 0,
        "state": "other",
        "name": "Na2SO4",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "copper-precip",
        "stoichiometry": {
          "CuSO4": -1,
          "NaOH": -2,
          "Cu(OH)2": 1,
          "Na2SO4": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "copper-decomp",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化铜分解",
    "equation": "Cu(OH)2 → CuO + H2O",
    "scene": "solid",
    "point": "分解反应",
    "note": "蓝色固体转变为黑色氧化铜。",
    "species": [
      {
        "id": "Cu(OH)2",
        "formula": "Cu(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Cu(OH)2",
        "initial": 1
      },
      {
        "id": "CuO",
        "formula": "CuO",
        "charge": 0,
        "state": "other",
        "name": "CuO",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "copper-decomp",
        "stoichiometry": {
          "Cu(OH)2": -1,
          "CuO": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "carbonate-acid",
    "book": "必修2",
    "topic": "金属",
    "title": "碳酸钙与酸",
    "equation": "CaCO3 + 2HCl → CaCl2 + CO2 + H2O",
    "scene": "gas",
    "point": "碳酸盐",
    "note": "产生二氧化碳气泡。",
    "species": [
      {
        "id": "CaCO3",
        "formula": "CaCO3",
        "charge": 0,
        "state": "other",
        "name": "CaCO3",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 2
      },
      {
        "id": "CaCl2",
        "formula": "CaCl2",
        "charge": 0,
        "state": "other",
        "name": "CaCl2",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "carbonate-acid",
        "stoichiometry": {
          "CaCO3": -1,
          "HCl": -2,
          "CaCl2": 1,
          "CO2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "carbonate-sodium",
    "book": "必修2",
    "topic": "金属",
    "title": "碳酸钠与酸总反应",
    "equation": "Na2CO3 + 2HCl → 2NaCl + CO2 + H2O",
    "scene": "gas",
    "point": "碳酸盐",
    "note": "足量酸时的总反应。",
    "species": [
      {
        "id": "Na2CO3",
        "formula": "Na2CO3",
        "charge": 0,
        "state": "other",
        "name": "Na2CO3",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 2
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "carbonate-sodium",
        "stoichiometry": {
          "Na2CO3": -1,
          "HCl": -2,
          "NaCl": 2,
          "CO2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "bicarbonate",
    "book": "必修2",
    "topic": "金属",
    "title": "碳酸氢钠与酸",
    "equation": "NaHCO3 + HCl → NaCl + CO2 + H2O",
    "scene": "gas",
    "point": "碳酸氢盐",
    "note": "气泡形成。",
    "species": [
      {
        "id": "NaHCO3",
        "formula": "NaHCO3",
        "charge": 0,
        "state": "other",
        "name": "NaHCO3",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 1
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "bicarbonate",
        "stoichiometry": {
          "NaHCO3": -1,
          "HCl": -1,
          "NaCl": 1,
          "CO2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "bicarbonate-heat",
    "book": "必修2",
    "topic": "金属",
    "title": "碳酸氢钠分解",
    "equation": "2NaHCO3 → Na2CO3 + CO2 + H2O",
    "scene": "solid",
    "point": "热分解",
    "note": "产物组成示意。",
    "species": [
      {
        "id": "NaHCO3",
        "formula": "NaHCO3",
        "charge": 0,
        "state": "other",
        "name": "NaHCO3",
        "initial": 2
      },
      {
        "id": "Na2CO3",
        "formula": "Na2CO3",
        "charge": 0,
        "state": "other",
        "name": "Na2CO3",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "bicarbonate-heat",
        "stoichiometry": {
          "NaHCO3": -2,
          "Na2CO3": 1,
          "CO2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "lime",
    "book": "必修2",
    "topic": "金属",
    "title": "二氧化碳与石灰水",
    "equation": "CO2 + Ca(OH)2 → CaCO3 + H2O",
    "scene": "precip",
    "point": "碳酸盐",
    "note": "适量二氧化碳下白色沉淀。",
    "species": [
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 1
      },
      {
        "id": "Ca(OH)2",
        "formula": "Ca(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Ca(OH)2",
        "initial": 1
      },
      {
        "id": "CaCO3",
        "formula": "CaCO3",
        "charge": 0,
        "state": "other",
        "name": "CaCO3",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "lime",
        "stoichiometry": {
          "CO2": -1,
          "Ca(OH)2": -1,
          "CaCO3": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "lime-excess",
    "book": "必修2",
    "topic": "金属",
    "title": "碳酸钙与过量二氧化碳",
    "equation": "CaCO3 + CO2 + H2O → Ca(HCO3)2",
    "scene": "solid",
    "point": "沉淀溶解",
    "note": "生成水溶性碳酸氢钙。",
    "species": [
      {
        "id": "CaCO3",
        "formula": "CaCO3",
        "charge": 0,
        "state": "other",
        "name": "CaCO3",
        "initial": 1
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "Ca(HCO3)2",
        "formula": "Ca(HCO3)2",
        "charge": 0,
        "state": "other",
        "name": "Ca(HCO3)2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "lime-excess",
        "stoichiometry": {
          "CaCO3": -1,
          "CO2": -1,
          "H2O": -1,
          "Ca(HCO3)2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "lime-decomp",
    "book": "必修2",
    "topic": "金属",
    "title": "碳酸钙分解",
    "equation": "CaCO3 ⇌ CaO + CO2",
    "scene": "industrial",
    "point": "化工与平衡",
    "note": "分解方向和碳酸盐循环；不预测真实工况。",
    "species": [
      {
        "id": "CaCO3",
        "formula": "CaCO3",
        "charge": 0,
        "state": "other",
        "name": "CaCO3",
        "initial": 1
      },
      {
        "id": "CaO",
        "formula": "CaO",
        "charge": 0,
        "state": "other",
        "name": "CaO",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "lime-decomp",
        "stoichiometry": {
          "CaCO3": -1,
          "CaO": 1,
          "CO2": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "peroxide",
    "book": "必修2",
    "topic": "速率与能量",
    "title": "过氧化氢分解",
    "equation": "2H2O2 → 2H2O + O2",
    "scene": "gas",
    "point": "分解与催化",
    "note": "气泡生成；归一化速率用于示意。",
    "species": [
      {
        "id": "H2O2",
        "formula": "H2O2",
        "charge": 0,
        "state": "other",
        "name": "H2O2",
        "initial": 2
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "peroxide",
        "stoichiometry": {
          "H2O2": -2,
          "H2O": 2,
          "O2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "water-electro",
    "book": "选必1",
    "topic": "电化学",
    "title": "水电解",
    "equation": "2H2O → 2H2 + O2",
    "scene": "electro",
    "point": "电解和电荷守恒",
    "note": "气体计量比 2:1；不展示实操参数。",
    "species": [
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 2
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 0
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "water-electro",
        "stoichiometry": {
          "H2O": -2,
          "H2": 2,
          "O2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "zinc-cell",
    "book": "选必1",
    "topic": "电化学",
    "title": "锌铜原电池总反应",
    "equation": "Zn + CuSO4 → ZnSO4 + Cu",
    "scene": "galvanic",
    "point": "原电池",
    "note": "总反应与普通置换相同，但电子经外电路。",
    "species": [
      {
        "id": "Zn",
        "formula": "Zn",
        "charge": 0,
        "state": "other",
        "name": "Zn",
        "initial": 1
      },
      {
        "id": "CuSO4",
        "formula": "CuSO4",
        "charge": 0,
        "state": "other",
        "name": "CuSO4",
        "initial": 1
      },
      {
        "id": "ZnSO4",
        "formula": "ZnSO4",
        "charge": 0,
        "state": "other",
        "name": "ZnSO4",
        "initial": 0
      },
      {
        "id": "Cu",
        "formula": "Cu",
        "charge": 0,
        "state": "other",
        "name": "Cu",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "zinc-cell",
        "stoichiometry": {
          "Zn": -1,
          "CuSO4": -1,
          "ZnSO4": 1,
          "Cu": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "copper-electro",
    "book": "选必1",
    "topic": "电化学",
    "title": "铜盐电解总反应",
    "equation": "2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4",
    "scene": "electro",
    "point": "电解",
    "note": "惰性电极理想总反应，实际条件需另行分析。",
    "species": [
      {
        "id": "CuSO4",
        "formula": "CuSO4",
        "charge": 0,
        "state": "other",
        "name": "CuSO4",
        "initial": 2
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 2
      },
      {
        "id": "Cu",
        "formula": "Cu",
        "charge": 0,
        "state": "other",
        "name": "Cu",
        "initial": 0
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 0
      },
      {
        "id": "H2SO4",
        "formula": "H2SO4",
        "charge": 0,
        "state": "other",
        "name": "H2SO4",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "copper-electro",
        "stoichiometry": {
          "CuSO4": -2,
          "H2O": -2,
          "Cu": 2,
          "O2": 1,
          "H2SO4": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "water-ion",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "水的自电离",
    "equation": "H2O ⇌ H+ + OH-",
    "scene": "equilibrium",
    "point": "水的电离",
    "note": "H+ 为水合氢离子的简写；不计算真实浓度。",
    "species": [
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "H+",
        "formula": "H",
        "charge": 1,
        "state": "other",
        "name": "H+",
        "initial": 0
      },
      {
        "id": "OH-",
        "formula": "OH",
        "charge": -1,
        "state": "other",
        "name": "OH-",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "water-ion",
        "stoichiometry": {
          "H2O": -1,
          "H+": 1,
          "OH-": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "acetic-ion",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "乙酸电离",
    "equation": "CH3COOH ⇌ H+ + CH3COO-",
    "scene": "equilibrium",
    "point": "弱酸",
    "note": "可逆总式；不预测 pH。",
    "species": [
      {
        "id": "CH3COOH",
        "formula": "CH3COOH",
        "charge": 0,
        "state": "other",
        "name": "CH3COOH",
        "initial": 1
      },
      {
        "id": "H+",
        "formula": "H",
        "charge": 1,
        "state": "other",
        "name": "H+",
        "initial": 0
      },
      {
        "id": "CH3COO-",
        "formula": "CH3COO",
        "charge": -1,
        "state": "other",
        "name": "CH3COO-",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "acetic-ion",
        "stoichiometry": {
          "CH3COOH": -1,
          "H+": 1,
          "CH3COO-": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "ammonium-hydrolysis",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "铵根水解",
    "equation": "NH4+ + H2O ⇌ NH3 + H3O+",
    "scene": "equilibrium",
    "point": "盐类水解",
    "note": "酸性来源的定性示意。",
    "species": [
      {
        "id": "NH4+",
        "formula": "NH4",
        "charge": 1,
        "state": "other",
        "name": "NH4+",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "NH3",
        "formula": "NH3",
        "charge": 0,
        "state": "other",
        "name": "NH3",
        "initial": 0
      },
      {
        "id": "H3O+",
        "formula": "H3O",
        "charge": 1,
        "state": "other",
        "name": "H3O+",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ammonium-hydrolysis",
        "stoichiometry": {
          "NH4+": -1,
          "H2O": -1,
          "NH3": 1,
          "H3O+": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "acetate-hydrolysis",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "乙酸根水解",
    "equation": "CH3COO- + H2O ⇌ CH3COOH + OH-",
    "scene": "equilibrium",
    "point": "盐类水解",
    "note": "碱性来源的定性示意。",
    "species": [
      {
        "id": "CH3COO-",
        "formula": "CH3COO",
        "charge": -1,
        "state": "other",
        "name": "CH3COO-",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "CH3COOH",
        "formula": "CH3COOH",
        "charge": 0,
        "state": "other",
        "name": "CH3COOH",
        "initial": 0
      },
      {
        "id": "OH-",
        "formula": "OH",
        "charge": -1,
        "state": "other",
        "name": "OH-",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "acetate-hydrolysis",
        "stoichiometry": {
          "CH3COO-": -1,
          "H2O": -1,
          "CH3COOH": 1,
          "OH-": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "silver-equilibrium",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "氯化银沉淀溶解平衡",
    "equation": "AgCl ⇌ Ag+ + Cl-",
    "scene": "equilibrium",
    "point": "溶度积",
    "note": "显示可逆总反应；不计算真实溶解度。",
    "species": [
      {
        "id": "AgCl",
        "formula": "AgCl",
        "charge": 0,
        "state": "other",
        "name": "AgCl",
        "initial": 1
      },
      {
        "id": "Ag+",
        "formula": "Ag",
        "charge": 1,
        "state": "other",
        "name": "Ag+",
        "initial": 0
      },
      {
        "id": "Cl-",
        "formula": "Cl",
        "charge": -1,
        "state": "other",
        "name": "Cl-",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "silver-equilibrium",
        "stoichiometry": {
          "AgCl": -1,
          "Ag+": 1,
          "Cl-": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "barium-equilibrium",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "硫酸钡沉淀溶解平衡",
    "equation": "BaSO4 ⇌ Ba^2+ + SO4^2-",
    "scene": "equilibrium",
    "point": "溶度积",
    "note": "难溶平衡示意。",
    "species": [
      {
        "id": "BaSO4",
        "formula": "BaSO4",
        "charge": 0,
        "state": "other",
        "name": "BaSO4",
        "initial": 1
      },
      {
        "id": "Ba^2+",
        "formula": "Ba",
        "charge": 2,
        "state": "other",
        "name": "Ba^2+",
        "initial": 0
      },
      {
        "id": "SO4^2-",
        "formula": "SO4",
        "charge": -2,
        "state": "other",
        "name": "SO4^2-",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "barium-equilibrium",
        "stoichiometry": {
          "BaSO4": -1,
          "Ba^2+": 1,
          "SO4^2-": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "iron-complex",
    "book": "选必2",
    "topic": "物质结构",
    "title": "铁离子与硫氰酸根配位",
    "equation": "Fe^3+ + SCN- ⇌ FeSCN^2+",
    "scene": "equilibrium",
    "point": "配位与平衡",
    "note": "红色络合物的一步简写，实际可有多个配合物。",
    "species": [
      {
        "id": "Fe^3+",
        "formula": "Fe",
        "charge": 3,
        "state": "other",
        "name": "Fe^3+",
        "initial": 1
      },
      {
        "id": "SCN-",
        "formula": "SCN",
        "charge": -1,
        "state": "other",
        "name": "SCN-",
        "initial": 1
      },
      {
        "id": "FeSCN^2+",
        "formula": "FeSCN",
        "charge": 2,
        "state": "other",
        "name": "FeSCN^2+",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-complex",
        "stoichiometry": {
          "Fe^3+": -1,
          "SCN-": -1,
          "FeSCN^2+": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "methane",
    "book": "必修2",
    "topic": "有机化学",
    "title": "甲烷完全氧化",
    "equation": "CH4 + 2O2 → CO2 + 2H2O",
    "scene": "organic",
    "point": "烷烃氧化",
    "note": "总反应与原子守恒；不模拟点火。",
    "species": [
      {
        "id": "CH4",
        "formula": "CH4",
        "charge": 0,
        "state": "other",
        "name": "CH4",
        "initial": 1
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 2
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "methane",
        "stoichiometry": {
          "CH4": -1,
          "O2": -2,
          "CO2": 1,
          "H2O": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethylene-water",
    "book": "必修2",
    "topic": "有机化学",
    "title": "乙烯与水加成",
    "equation": "C2H4 + H2O → C2H5OH",
    "scene": "organic",
    "point": "加成反应",
    "note": "展示总式，不展示具体操作条件。",
    "species": [
      {
        "id": "C2H4",
        "formula": "C2H4",
        "charge": 0,
        "state": "other",
        "name": "C2H4",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethylene-water",
        "stoichiometry": {
          "C2H4": -1,
          "H2O": -1,
          "C2H5OH": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethylene-hydrogen",
    "book": "选必3",
    "topic": "烃与卤代烃",
    "title": "乙烯加氢",
    "equation": "C2H4 + H2 → C2H6",
    "scene": "organic",
    "point": "加成反应",
    "note": "碳碳双键转变为单键。",
    "species": [
      {
        "id": "C2H4",
        "formula": "C2H4",
        "charge": 0,
        "state": "other",
        "name": "C2H4",
        "initial": 1
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 1
      },
      {
        "id": "C2H6",
        "formula": "C2H6",
        "charge": 0,
        "state": "other",
        "name": "C2H6",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethylene-hydrogen",
        "stoichiometry": {
          "C2H4": -1,
          "H2": -1,
          "C2H6": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethylene-bromine",
    "book": "必修2",
    "topic": "有机化学",
    "title": "乙烯与溴加成",
    "equation": "C2H4 + Br2 → C2H4Br2",
    "scene": "organic",
    "point": "加成反应",
    "note": "溴的颜色变化，概念示意。",
    "species": [
      {
        "id": "C2H4",
        "formula": "C2H4",
        "charge": 0,
        "state": "other",
        "name": "C2H4",
        "initial": 1
      },
      {
        "id": "Br2",
        "formula": "Br2",
        "charge": 0,
        "state": "other",
        "name": "Br2",
        "initial": 1
      },
      {
        "id": "C2H4Br2",
        "formula": "C2H4Br2",
        "charge": 0,
        "state": "other",
        "name": "C2H4Br2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethylene-bromine",
        "stoichiometry": {
          "C2H4": -1,
          "Br2": -1,
          "C2H4Br2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethanol-oxidation",
    "book": "必修2",
    "topic": "有机化学",
    "title": "乙醇氧化为乙醛",
    "equation": "2C2H5OH + O2 → 2CH3CHO + 2H2O",
    "scene": "organic",
    "point": "醇的氧化",
    "note": "官能团变化的总式。",
    "species": [
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 2
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "CH3CHO",
        "formula": "CH3CHO",
        "charge": 0,
        "state": "other",
        "name": "CH3CHO",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethanol-oxidation",
        "stoichiometry": {
          "C2H5OH": -2,
          "O2": -1,
          "CH3CHO": 2,
          "H2O": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethanol-combustion",
    "book": "必修2",
    "topic": "有机化学",
    "title": "乙醇完全氧化",
    "equation": "C2H5OH + 3O2 → 2CO2 + 3H2O",
    "scene": "organic",
    "point": "醇的氧化",
    "note": "总反应与原子守恒。",
    "species": [
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 1
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 3
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethanol-combustion",
        "stoichiometry": {
          "C2H5OH": -1,
          "O2": -3,
          "CO2": 2,
          "H2O": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ester",
    "book": "必修2",
    "topic": "有机化学",
    "title": "乙酸与乙醇酯化",
    "equation": "CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O",
    "scene": "organic",
    "point": "酯化与平衡",
    "note": "可逆总式；不预测真实平衡。",
    "species": [
      {
        "id": "CH3COOH",
        "formula": "CH3COOH",
        "charge": 0,
        "state": "other",
        "name": "CH3COOH",
        "initial": 1
      },
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 1
      },
      {
        "id": "CH3COOC2H5",
        "formula": "CH3COOC2H5",
        "charge": 0,
        "state": "other",
        "name": "CH3COOC2H5",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ester",
        "stoichiometry": {
          "CH3COOH": -1,
          "C2H5OH": -1,
          "CH3COOC2H5": 1,
          "H2O": 1
        },
        "reversible": true
      }
    ]
  },
  {
    "id": "ester-hydrolysis",
    "book": "选必3",
    "topic": "含氧衍生物",
    "title": "乙酸乙酯碱性水解",
    "equation": "CH3COOC2H5 + NaOH → CH3COONa + C2H5OH",
    "scene": "organic",
    "point": "酯水解",
    "note": "碱性水解总式。",
    "species": [
      {
        "id": "CH3COOC2H5",
        "formula": "CH3COOC2H5",
        "charge": 0,
        "state": "other",
        "name": "CH3COOC2H5",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "CH3COONa",
        "formula": "CH3COONa",
        "charge": 0,
        "state": "other",
        "name": "CH3COONa",
        "initial": 0
      },
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ester-hydrolysis",
        "stoichiometry": {
          "CH3COOC2H5": -1,
          "NaOH": -1,
          "CH3COONa": 1,
          "C2H5OH": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethanol-elimination",
    "book": "选必3",
    "topic": "含氧衍生物",
    "title": "乙醇消去",
    "equation": "C2H5OH → C2H4 + H2O",
    "scene": "organic",
    "point": "消去反应",
    "note": "总反应，未展示机理。",
    "species": [
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 1
      },
      {
        "id": "C2H4",
        "formula": "C2H4",
        "charge": 0,
        "state": "other",
        "name": "C2H4",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethanol-elimination",
        "stoichiometry": {
          "C2H5OH": -1,
          "C2H4": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "ethanol-sodium",
    "book": "选必3",
    "topic": "含氧衍生物",
    "title": "乙醇与钠总反应",
    "equation": "2C2H5OH + 2Na → 2C2H5ONa + H2",
    "scene": "symbol",
    "point": "醇羟基",
    "note": "仅总反应示意。",
    "species": [
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 2
      },
      {
        "id": "Na",
        "formula": "Na",
        "charge": 0,
        "state": "other",
        "name": "Na",
        "initial": 2
      },
      {
        "id": "C2H5ONa",
        "formula": "C2H5ONa",
        "charge": 0,
        "state": "other",
        "name": "C2H5ONa",
        "initial": 0
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "ethanol-sodium",
        "stoichiometry": {
          "C2H5OH": -2,
          "Na": -2,
          "C2H5ONa": 2,
          "H2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "aldehyde-acid",
    "book": "选必3",
    "topic": "含氧衍生物",
    "title": "乙醛氧化为乙酸",
    "equation": "2CH3CHO + O2 → 2CH3COOH",
    "scene": "organic",
    "point": "醛的氧化",
    "note": "醛基转化为羧基。",
    "species": [
      {
        "id": "CH3CHO",
        "formula": "CH3CHO",
        "charge": 0,
        "state": "other",
        "name": "CH3CHO",
        "initial": 2
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "CH3COOH",
        "formula": "CH3COOH",
        "charge": 0,
        "state": "other",
        "name": "CH3COOH",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "aldehyde-acid",
        "stoichiometry": {
          "CH3CHO": -2,
          "O2": -1,
          "CH3COOH": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "acetic-carbonate",
    "book": "必修2",
    "topic": "有机化学",
    "title": "乙酸与碳酸钠",
    "equation": "2CH3COOH + Na2CO3 → 2CH3COONa + CO2 + H2O",
    "scene": "gas",
    "point": "羧酸的酸性",
    "note": "产生二氧化碳。",
    "species": [
      {
        "id": "CH3COOH",
        "formula": "CH3COOH",
        "charge": 0,
        "state": "other",
        "name": "CH3COOH",
        "initial": 2
      },
      {
        "id": "Na2CO3",
        "formula": "Na2CO3",
        "charge": 0,
        "state": "other",
        "name": "Na2CO3",
        "initial": 1
      },
      {
        "id": "CH3COONa",
        "formula": "CH3COONa",
        "charge": 0,
        "state": "other",
        "name": "CH3COONa",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "acetic-carbonate",
        "stoichiometry": {
          "CH3COOH": -2,
          "Na2CO3": -1,
          "CH3COONa": 2,
          "CO2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "phenol-base",
    "book": "选必3",
    "topic": "含氧衍生物",
    "title": "苯酚与氢氧化钠",
    "equation": "C6H5OH + NaOH → C6H5ONa + H2O",
    "scene": "neutral",
    "point": "酚的酸性",
    "note": "酚羟基的弱酸性。",
    "species": [
      {
        "id": "C6H5OH",
        "formula": "C6H5OH",
        "charge": 0,
        "state": "other",
        "name": "C6H5OH",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "C6H5ONa",
        "formula": "C6H5ONa",
        "charge": 0,
        "state": "other",
        "name": "C6H5ONa",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "phenol-base",
        "stoichiometry": {
          "C6H5OH": -1,
          "NaOH": -1,
          "C6H5ONa": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "glucose",
    "book": "必修2",
    "topic": "生物大分子",
    "title": "葡萄糖完全氧化",
    "equation": "C6H12O6 + 6O2 → 6CO2 + 6H2O",
    "scene": "organic",
    "point": "能量转化",
    "note": "总反应，不等同于生命代谢的逐步机理。",
    "species": [
      {
        "id": "C6H12O6",
        "formula": "C6H12O6",
        "charge": 0,
        "state": "other",
        "name": "C6H12O6",
        "initial": 1
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 6
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "glucose",
        "stoichiometry": {
          "C6H12O6": -1,
          "O2": -6,
          "CO2": 6,
          "H2O": 6
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "fermentation",
    "book": "选必3",
    "topic": "生物大分子",
    "title": "葡萄糖发酵总反应",
    "equation": "C6H12O6 → 2C2H5OH + 2CO2",
    "scene": "organic",
    "point": "发酵",
    "note": "总反应示意。",
    "species": [
      {
        "id": "C6H12O6",
        "formula": "C6H12O6",
        "charge": 0,
        "state": "other",
        "name": "C6H12O6",
        "initial": 1
      },
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "fermentation",
        "stoichiometry": {
          "C6H12O6": -1,
          "C2H5OH": 2,
          "CO2": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "sucrose",
    "book": "必修2",
    "topic": "生物大分子",
    "title": "蔗糖水解",
    "equation": "C12H22O11 + H2O → C6H12O6 + C6H12O6",
    "scene": "organic",
    "point": "糖类水解",
    "note": "两个 C6H12O6 分别为葡萄糖与果糖，分子式相同而结构不同。",
    "species": [
      {
        "id": "C12H22O11",
        "formula": "C12H22O11",
        "charge": 0,
        "state": "other",
        "name": "C12H22O11",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "C6H12O6",
        "formula": "C6H12O6",
        "charge": 0,
        "state": "other",
        "name": "C6H12O6",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sucrose",
        "stoichiometry": {
          "C12H22O11": -1,
          "H2O": -1,
          "C6H12O6": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "sodium-oxidation",
    "book": "必修2",
    "topic": "金属",
    "title": "钠与氧气总反应",
    "equation": "4Na + O2 → 2Na2O",
    "scene": "symbol",
    "point": "金属氧化",
    "note": "特定总反应，不代表所有氧化条件。",
    "species": [
      {
        "id": "Na",
        "formula": "Na",
        "charge": 0,
        "state": "other",
        "name": "Na",
        "initial": 4
      },
      {
        "id": "O2",
        "formula": "O2",
        "charge": 0,
        "state": "other",
        "name": "O2",
        "initial": 1
      },
      {
        "id": "Na2O",
        "formula": "Na2O",
        "charge": 0,
        "state": "other",
        "name": "Na2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sodium-oxidation",
        "stoichiometry": {
          "Na": -4,
          "O2": -1,
          "Na2O": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "sodium-water",
    "book": "必修2",
    "topic": "金属",
    "title": "钠与水总反应",
    "equation": "2Na + 2H2O → 2NaOH + H2",
    "scene": "symbol",
    "point": "金属活动性",
    "note": "仅概念式，禁止实际操作示范。",
    "species": [
      {
        "id": "Na",
        "formula": "Na",
        "charge": 0,
        "state": "other",
        "name": "Na",
        "initial": 2
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 2
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 0
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "sodium-water",
        "stoichiometry": {
          "Na": -2,
          "H2O": -2,
          "NaOH": 2,
          "H2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "calcium-oxide",
    "book": "必修2",
    "topic": "金属",
    "title": "氧化钙与水",
    "equation": "CaO + H2O → Ca(OH)2",
    "scene": "solid",
    "point": "化合与能量",
    "note": "总式和放热方向。",
    "species": [
      {
        "id": "CaO",
        "formula": "CaO",
        "charge": 0,
        "state": "other",
        "name": "CaO",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 1
      },
      {
        "id": "Ca(OH)2",
        "formula": "Ca(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Ca(OH)2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "calcium-oxide",
        "stoichiometry": {
          "CaO": -1,
          "H2O": -1,
          "Ca(OH)2": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "calcium-precip",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "碳酸钙沉淀",
    "equation": "CaCl2 + Na2CO3 → CaCO3 + 2NaCl",
    "scene": "precip",
    "point": "沉淀反应",
    "note": "白色碳酸钙。",
    "species": [
      {
        "id": "CaCl2",
        "formula": "CaCl2",
        "charge": 0,
        "state": "other",
        "name": "CaCl2",
        "initial": 1
      },
      {
        "id": "Na2CO3",
        "formula": "Na2CO3",
        "charge": 0,
        "state": "other",
        "name": "Na2CO3",
        "initial": 1
      },
      {
        "id": "CaCO3",
        "formula": "CaCO3",
        "charge": 0,
        "state": "other",
        "name": "CaCO3",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "calcium-precip",
        "stoichiometry": {
          "CaCl2": -1,
          "Na2CO3": -1,
          "CaCO3": 1,
          "NaCl": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "magnesium-precip",
    "book": "必修2",
    "topic": "金属",
    "title": "氢氧化镁沉淀",
    "equation": "MgCl2 + 2NaOH → Mg(OH)2 + 2NaCl",
    "scene": "precip",
    "point": "离子反应",
    "note": "白色沉淀。",
    "species": [
      {
        "id": "MgCl2",
        "formula": "MgCl2",
        "charge": 0,
        "state": "other",
        "name": "MgCl2",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 2
      },
      {
        "id": "Mg(OH)2",
        "formula": "Mg(OH)2",
        "charge": 0,
        "state": "other",
        "name": "Mg(OH)2",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "magnesium-precip",
        "stoichiometry": {
          "MgCl2": -1,
          "NaOH": -2,
          "Mg(OH)2": 1,
          "NaCl": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "copper-oxide",
    "book": "必修2",
    "topic": "金属",
    "title": "氧化铜与酸",
    "equation": "CuO + 2HCl → CuCl2 + H2O",
    "scene": "solid",
    "point": "碱性氧化物",
    "note": "黑色氧化铜消耗，铜盐生成。",
    "species": [
      {
        "id": "CuO",
        "formula": "CuO",
        "charge": 0,
        "state": "other",
        "name": "CuO",
        "initial": 1
      },
      {
        "id": "HCl",
        "formula": "HCl",
        "charge": 0,
        "state": "other",
        "name": "HCl",
        "initial": 2
      },
      {
        "id": "CuCl2",
        "formula": "CuCl2",
        "charge": 0,
        "state": "other",
        "name": "CuCl2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "copper-oxide",
        "stoichiometry": {
          "CuO": -1,
          "HCl": -2,
          "CuCl2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron-reduction",
    "book": "必修2",
    "topic": "金属",
    "title": "氧化铁还原总反应",
    "equation": "Fe2O3 + 3CO → 2Fe + 3CO2",
    "scene": "industrial",
    "point": "金属冶炼",
    "note": "仅总反应示意，不提供实际操作条件。",
    "species": [
      {
        "id": "Fe2O3",
        "formula": "Fe2O3",
        "charge": 0,
        "state": "other",
        "name": "Fe2O3",
        "initial": 1
      },
      {
        "id": "CO",
        "formula": "CO",
        "charge": 0,
        "state": "other",
        "name": "CO",
        "initial": 3
      },
      {
        "id": "Fe",
        "formula": "Fe",
        "charge": 0,
        "state": "other",
        "name": "Fe",
        "initial": 0
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-reduction",
        "stoichiometry": {
          "Fe2O3": -1,
          "CO": -3,
          "Fe": 2,
          "CO2": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron-oxidation",
    "book": "必修2",
    "topic": "金属",
    "title": "亚铁离子氧化",
    "equation": "2FeCl2 + Cl2 → 2FeCl3",
    "scene": "symbol",
    "point": "氧化还原",
    "note": "价态变化总式。",
    "species": [
      {
        "id": "FeCl2",
        "formula": "FeCl2",
        "charge": 0,
        "state": "other",
        "name": "FeCl2",
        "initial": 2
      },
      {
        "id": "Cl2",
        "formula": "Cl2",
        "charge": 0,
        "state": "other",
        "name": "Cl2",
        "initial": 1
      },
      {
        "id": "FeCl3",
        "formula": "FeCl3",
        "charge": 0,
        "state": "other",
        "name": "FeCl3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-oxidation",
        "stoichiometry": {
          "FeCl2": -2,
          "Cl2": -1,
          "FeCl3": 2
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "iron-reaction",
    "book": "必修2",
    "topic": "金属",
    "title": "铁与铁盐反应",
    "equation": "Fe + 2FeCl3 → 3FeCl2",
    "scene": "symbol",
    "point": "氧化还原",
    "note": "归中反应。",
    "species": [
      {
        "id": "Fe",
        "formula": "Fe",
        "charge": 0,
        "state": "other",
        "name": "Fe",
        "initial": 1
      },
      {
        "id": "FeCl3",
        "formula": "FeCl3",
        "charge": 0,
        "state": "other",
        "name": "FeCl3",
        "initial": 2
      },
      {
        "id": "FeCl2",
        "formula": "FeCl2",
        "charge": 0,
        "state": "other",
        "name": "FeCl2",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "iron-reaction",
        "stoichiometry": {
          "Fe": -1,
          "FeCl3": -2,
          "FeCl2": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "acid-carbonate-ion",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "碳酸根与氢离子",
    "equation": "CO3^2- + 2H+ → CO2 + H2O",
    "scene": "gas",
    "point": "离子方程式",
    "note": "气体生成。",
    "species": [
      {
        "id": "CO3^2-",
        "formula": "CO3",
        "charge": -2,
        "state": "other",
        "name": "CO3^2-",
        "initial": 1
      },
      {
        "id": "H+",
        "formula": "H",
        "charge": 1,
        "state": "other",
        "name": "H+",
        "initial": 2
      },
      {
        "id": "CO2",
        "formula": "CO2",
        "charge": 0,
        "state": "other",
        "name": "CO2",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "acid-carbonate-ion",
        "stoichiometry": {
          "CO3^2-": -1,
          "H+": -2,
          "CO2": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "neutral-ion",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "中和离子方程式",
    "equation": "H+ + OH- → H2O",
    "scene": "neutral",
    "point": "离子方程式",
    "note": "水合氢离子的简写。",
    "species": [
      {
        "id": "H+",
        "formula": "H",
        "charge": 1,
        "state": "other",
        "name": "H+",
        "initial": 1
      },
      {
        "id": "OH-",
        "formula": "OH",
        "charge": -1,
        "state": "other",
        "name": "OH-",
        "initial": 1
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "neutral-ion",
        "stoichiometry": {
          "H+": -1,
          "OH-": -1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "silver-ion",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "氯化银沉淀离子方程式",
    "equation": "Ag+ + Cl- → AgCl",
    "scene": "precip",
    "point": "离子方程式",
    "note": "白色沉淀。",
    "species": [
      {
        "id": "Ag+",
        "formula": "Ag",
        "charge": 1,
        "state": "other",
        "name": "Ag+",
        "initial": 1
      },
      {
        "id": "Cl-",
        "formula": "Cl",
        "charge": -1,
        "state": "other",
        "name": "Cl-",
        "initial": 1
      },
      {
        "id": "AgCl",
        "formula": "AgCl",
        "charge": 0,
        "state": "other",
        "name": "AgCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "silver-ion",
        "stoichiometry": {
          "Ag+": -1,
          "Cl-": -1,
          "AgCl": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "barium-ion",
    "book": "选必1",
    "topic": "酸碱与水溶液",
    "title": "硫酸钡沉淀离子方程式",
    "equation": "Ba^2+ + SO4^2- → BaSO4",
    "scene": "precip",
    "point": "离子方程式",
    "note": "白色沉淀。",
    "species": [
      {
        "id": "Ba^2+",
        "formula": "Ba",
        "charge": 2,
        "state": "other",
        "name": "Ba^2+",
        "initial": 1
      },
      {
        "id": "SO4^2-",
        "formula": "SO4",
        "charge": -2,
        "state": "other",
        "name": "SO4^2-",
        "initial": 1
      },
      {
        "id": "BaSO4",
        "formula": "BaSO4",
        "charge": 0,
        "state": "other",
        "name": "BaSO4",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "barium-ion",
        "stoichiometry": {
          "Ba^2+": -1,
          "SO4^2-": -1,
          "BaSO4": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "chloride-hydrolysis",
    "book": "选必3",
    "topic": "烃与卤代烃",
    "title": "氯乙烷水解",
    "equation": "C2H5Cl + NaOH → C2H5OH + NaCl",
    "scene": "organic",
    "point": "取代反应",
    "note": "总反应，区分消去。",
    "species": [
      {
        "id": "C2H5Cl",
        "formula": "C2H5Cl",
        "charge": 0,
        "state": "other",
        "name": "C2H5Cl",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "C2H5OH",
        "formula": "C2H5OH",
        "charge": 0,
        "state": "other",
        "name": "C2H5OH",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "chloride-hydrolysis",
        "stoichiometry": {
          "C2H5Cl": -1,
          "NaOH": -1,
          "C2H5OH": 1,
          "NaCl": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "chloride-eliminate",
    "book": "选必3",
    "topic": "烃与卤代烃",
    "title": "氯乙烷消去",
    "equation": "C2H5Cl + NaOH → C2H4 + NaCl + H2O",
    "scene": "organic",
    "point": "消去反应",
    "note": "总反应，区分取代。",
    "species": [
      {
        "id": "C2H5Cl",
        "formula": "C2H5Cl",
        "charge": 0,
        "state": "other",
        "name": "C2H5Cl",
        "initial": 1
      },
      {
        "id": "NaOH",
        "formula": "NaOH",
        "charge": 0,
        "state": "other",
        "name": "NaOH",
        "initial": 1
      },
      {
        "id": "C2H4",
        "formula": "C2H4",
        "charge": 0,
        "state": "other",
        "name": "C2H4",
        "initial": 0
      },
      {
        "id": "NaCl",
        "formula": "NaCl",
        "charge": 0,
        "state": "other",
        "name": "NaCl",
        "initial": 0
      },
      {
        "id": "H2O",
        "formula": "H2O",
        "charge": 0,
        "state": "other",
        "name": "H2O",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "chloride-eliminate",
        "stoichiometry": {
          "C2H5Cl": -1,
          "NaOH": -1,
          "C2H4": 1,
          "NaCl": 1,
          "H2O": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "benzene-h",
    "book": "选必3",
    "topic": "烃与卤代烃",
    "title": "苯加氢",
    "equation": "C6H6 + 3H2 → C6H12",
    "scene": "organic",
    "point": "芳香烃",
    "note": "环状结构由不饱和转向饱和；不展示实际操作条件。",
    "species": [
      {
        "id": "C6H6",
        "formula": "C6H6",
        "charge": 0,
        "state": "other",
        "name": "C6H6",
        "initial": 1
      },
      {
        "id": "H2",
        "formula": "H2",
        "charge": 0,
        "state": "other",
        "name": "H2",
        "initial": 3
      },
      {
        "id": "C6H12",
        "formula": "C6H12",
        "charge": 0,
        "state": "other",
        "name": "C6H12",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "benzene-h",
        "stoichiometry": {
          "C6H6": -1,
          "H2": -3,
          "C6H12": 1
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "phenol-bromine",
    "book": "选必3",
    "topic": "含氧衍生物",
    "title": "苯酚与溴取代",
    "equation": "C6H5OH + 3Br2 → C6H2Br3OH + 3HBr",
    "scene": "symbol",
    "point": "芳香取代",
    "note": "仅概念式，白色产物示意。",
    "species": [
      {
        "id": "C6H5OH",
        "formula": "C6H5OH",
        "charge": 0,
        "state": "other",
        "name": "C6H5OH",
        "initial": 1
      },
      {
        "id": "Br2",
        "formula": "Br2",
        "charge": 0,
        "state": "other",
        "name": "Br2",
        "initial": 3
      },
      {
        "id": "C6H2Br3OH",
        "formula": "C6H2Br3OH",
        "charge": 0,
        "state": "other",
        "name": "C6H2Br3OH",
        "initial": 0
      },
      {
        "id": "HBr",
        "formula": "HBr",
        "charge": 0,
        "state": "other",
        "name": "HBr",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "phenol-bromine",
        "stoichiometry": {
          "C6H5OH": -1,
          "Br2": -3,
          "C6H2Br3OH": 1,
          "HBr": 3
        },
        "reversible": false
      }
    ]
  },
  {
    "id": "glucose-fermentation",
    "book": "选必3",
    "topic": "生物大分子",
    "title": "乳酸发酵总式",
    "equation": "C6H12O6 → 2C3H6O3",
    "scene": "organic",
    "point": "生物大分子",
    "note": "简化代谢总式。",
    "species": [
      {
        "id": "C6H12O6",
        "formula": "C6H12O6",
        "charge": 0,
        "state": "other",
        "name": "C6H12O6",
        "initial": 1
      },
      {
        "id": "C3H6O3",
        "formula": "C3H6O3",
        "charge": 0,
        "state": "other",
        "name": "C3H6O3",
        "initial": 0
      }
    ],
    "reactions": [
      {
        "id": "glucose-fermentation",
        "stoichiometry": {
          "C6H12O6": -1,
          "C3H6O3": 2
        },
        "reversible": false
      }
    ]
  }
];
