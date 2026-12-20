/* Reproducible local diagnostic, generated using benchmark.mjs. Neural mode NOT evaluated. */
export const benchmarkResults={
 "k": 10,
 "queries": 24,
 "intents": 12,
 "catalog": 605,
 "baseline": {
  "precision": 0.03333333333333333,
  "recall": 0.041666666666666664,
  "ndcg": 0.030679545488042928,
  "diversity": 0.9118233001566339
 },
 "hybrid": {
  "precision": 0.4625000000000001,
  "recall": 0.578125,
  "ndcg": 0.5737241019709697,
  "diversity": 0.8008221001843078
 },
 "rows": [
  {
   "id": "loneliness",
   "lang": "pt",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.12647135138382856,
    "diversity": 0.7918870018870018
   },
   "hybrid": {
    "precision": 0.7,
    "recall": 0.875,
    "ndcg": 0.7834052120901203,
    "diversity": 0.7003169669836339
   },
   "baselineTop": [
    "tt0098635",
    "tt0317248",
    "tt0118694",
    "tt0145487",
    "tt0211915",
    "tt0097814",
    "tt0125439",
    "tt0468569",
    "tt0112471",
    "tt0316654"
   ],
   "hybridTop": [
    "tt0118694",
    "tt0075314",
    "tt1856101",
    "tt0112913",
    "tt1235841",
    "tt1798709",
    "tt0335266",
    "tt7286456",
    "tt27503384",
    "tt0109424"
   ]
  },
  {
   "id": "loneliness",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.5,
    "recall": 0.625,
    "ndcg": 0.6259741393903246,
    "diversity": 0.7197527780861115
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0118694",
    "tt0075314",
    "tt1856101",
    "tt1235841",
    "tt27503384",
    "tt0112913",
    "tt4034228",
    "tt7286456",
    "tt1798709",
    "tt0053604"
   ]
  },
  {
   "id": "grief",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.3236978499432302,
    "diversity": 0.8714108844372002
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt2194499",
    "tt19770238",
    "tt2380307",
    "tt7784604",
    "tt0948470",
    "tt5873150",
    "tt6587046",
    "tt27714581",
    "tt0120363",
    "tt0101985"
   ]
  },
  {
   "id": "grief",
   "lang": "en",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.10893649261775588,
    "diversity": 0.8176469209802542
   },
   "hybrid": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.0843142342558857,
    "diversity": 0.7203799903799906
   },
   "baselineTop": [
    "tt0816692",
    "tt2883512",
    "tt0101414",
    "tt19770238",
    "tt3742378",
    "tt0317705",
    "tt0926084",
    "tt0382932",
    "tt26218316",
    "tt0087884"
   ],
   "hybridTop": [
    "tt2380307",
    "tt0087884",
    "tt0241527",
    "tt2194499",
    "tt0041154",
    "tt0338348",
    "tt19770238",
    "tt0046438",
    "tt16233952",
    "tt0417741"
   ]
  },
  {
   "id": "longing",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.8255857570917465,
    "diversity": 0.6993381310047977
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0118694",
    "tt0034583",
    "tt0112579",
    "tt0037558",
    "tt8613070",
    "tt33764258",
    "tt0112913",
    "tt0117905",
    "tt4016934",
    "tt7277634"
   ]
  },
  {
   "id": "longing",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.8219345592466819,
    "diversity": 0.6993381310047977
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0037558",
    "tt0118694",
    "tt0034583",
    "tt0112579",
    "tt8613070",
    "tt33764258",
    "tt7277634",
    "tt0112913",
    "tt0117905",
    "tt4016934"
   ]
  },
  {
   "id": "class",
   "lang": "pt",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.09785159463516042,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.488675120609937,
    "diversity": 0.9152252685586021
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt6751668",
    "tt0097564",
    "tt0100405",
    "tt1392170",
    "tt0072684",
    "tt0245574",
    "tt6857112",
    "tt28627868",
    "tt0317248",
    "tt0120338"
   ]
  },
  {
   "id": "class",
   "lang": "en",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.09785159463516042,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.488675120609937,
    "diversity": 0.923179413179413
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt6751668",
    "tt0097564",
    "tt0100405",
    "tt0072684",
    "tt1392170",
    "tt0245574",
    "tt6857112",
    "tt28627868",
    "tt0317248",
    "tt0049261"
   ]
  },
  {
   "id": "art",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.7560966886192179,
    "diversity": 0.7544500561167229
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt2582802",
    "tt0338751",
    "tt5776858",
    "tt14444726",
    "tt0947798",
    "tt0040725",
    "tt0019760",
    "tt3783958",
    "tt2872718",
    "tt0482571"
   ]
  },
  {
   "id": "art",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.7560966886192179,
    "diversity": 0.7544500561167229
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt2582802",
    "tt0338751",
    "tt5776858",
    "tt14444726",
    "tt0947798",
    "tt0040725",
    "tt0019760",
    "tt3783958",
    "tt2872718",
    "tt0482571"
   ]
  },
  {
   "id": "morality",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.5876802961187615,
    "diversity": 0.6453206669873336
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt5027774",
    "tt1392214",
    "tt0047445",
    "tt20215234",
    "tt0120689",
    "tt15398776",
    "tt14961016",
    "tt0050083",
    "tt0056058",
    "tt27403986"
   ]
  },
  {
   "id": "morality",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.5818945217222795,
    "diversity": 0.6445566778900114
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt5027774",
    "tt1392214",
    "tt0047445",
    "tt15398776",
    "tt0120689",
    "tt14961016",
    "tt0051201",
    "tt0056058",
    "tt20215234",
    "tt0050083"
   ]
  },
  {
   "id": "identity",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.6672627586698947,
    "diversity": 0.8945470578803911
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt3110958",
    "tt0083658",
    "tt12299608",
    "tt1798709",
    "tt0133093",
    "tt1856101",
    "tt0470752",
    "tt2066051",
    "tt0120363",
    "tt30523942"
   ]
  },
  {
   "id": "identity",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.6672627586698947,
    "diversity": 0.8645558762225426
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt3110958",
    "tt1798709",
    "tt0470752",
    "tt0133093",
    "tt12299608",
    "tt1856101",
    "tt0083658",
    "tt1727824",
    "tt10752004",
    "tt2395427"
   ]
  },
  {
   "id": "growing",
   "lang": "pt",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.0761433407173835,
    "diversity": 0.8061299811299812
   },
   "hybrid": {
    "precision": 0.5,
    "recall": 0.625,
    "ndcg": 0.647160196001462,
    "diversity": 0.7502267485600819
   },
   "baselineTop": [
    "tt0098635",
    "tt0120737",
    "tt0111161",
    "tt3799694",
    "tt0335266",
    "tt0268380",
    "tt1638002",
    "tt11813216",
    "tt7476236",
    "tt0075148"
   ],
   "hybridTop": [
    "tt7476236",
    "tt2854926",
    "tt0468795",
    "tt0337563",
    "tt0095765",
    "tt0088847",
    "tt1638002",
    "tt1659337",
    "tt21914684",
    "tt13238346"
   ]
  },
  {
   "id": "growing",
   "lang": "en",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.0761433407173835,
    "diversity": 0.8061299811299812
   },
   "hybrid": {
    "precision": 0.5,
    "recall": 0.625,
    "ndcg": 0.647160196001462,
    "diversity": 0.7502267485600821
   },
   "baselineTop": [
    "tt0098635",
    "tt0120737",
    "tt0111161",
    "tt3799694",
    "tt0335266",
    "tt0268380",
    "tt1638002",
    "tt11813216",
    "tt7476236",
    "tt0075148"
   ],
   "hybridTop": [
    "tt7476236",
    "tt2854926",
    "tt0468795",
    "tt0337563",
    "tt0095765",
    "tt0088847",
    "tt1638002",
    "tt1659337",
    "tt13238346",
    "tt21914684"
   ]
  },
  {
   "id": "time",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.2974397844628989,
    "diversity": 0.8556066156066153
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0120363",
    "tt0114746",
    "tt0421715",
    "tt2543164",
    "tt0056119",
    "tt13238346",
    "tt0435761",
    "tt1074638",
    "tt0088763",
    "tt2194499"
   ]
  },
  {
   "id": "time",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.3332594386367449,
    "diversity": 0.8617819217819215
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0120363",
    "tt0114746",
    "tt0421715",
    "tt0056119",
    "tt19770238",
    "tt2543164",
    "tt0435761",
    "tt1074638",
    "tt13238346",
    "tt0088763"
   ]
  },
  {
   "id": "faith",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.6,
    "recall": 0.75,
    "ndcg": 0.6811464195909026,
    "diversity": 0.8612514029180697
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0050976",
    "tt5873150",
    "tt6412452",
    "tt0070047",
    "tt0454876",
    "tt20215234",
    "tt14364480",
    "tt0019254",
    "tt0197139",
    "tt22477180"
   ]
  },
  {
   "id": "faith",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.4,
    "recall": 0.5,
    "ndcg": 0.5614673852131515,
    "diversity": 0.8758177008177008
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt0050976",
    "tt22477180",
    "tt0454876",
    "tt14364480",
    "tt6412452",
    "tt5873150",
    "tt0033467",
    "tt0070047",
    "tt0320661",
    "tt0197139"
   ]
  },
  {
   "id": "artmemory",
   "lang": "pt",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.4,
    "recall": 0.5,
    "ndcg": 0.5865267152450975,
    "diversity": 0.8820197086863755
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt8465676",
    "tt0095765",
    "tt5873150",
    "tt0166924",
    "tt14039582",
    "tt7131622",
    "tt0266697",
    "tt1034415",
    "tt0134402",
    "tt0468795"
   ]
  },
  {
   "id": "artmemory",
   "lang": "en",
   "baseline": {
    "precision": 0,
    "recall": 0,
    "ndcg": 0,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.5,
    "recall": 0.625,
    "ndcg": 0.6332035280664778,
    "diversity": 0.8771848521848522
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt8465676",
    "tt5873150",
    "tt0095765",
    "tt1034415",
    "tt14039582",
    "tt0266697",
    "tt7131622",
    "tt0134402",
    "tt0056801",
    "tt0166924"
   ]
  },
  {
   "id": "family",
   "lang": "pt",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.07979453856244817,
    "diversity": 0.9391746525079859
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.48835054676924156,
    "diversity": 0.9010902677569343
   },
   "baselineTop": [
    "tt0098635",
    "tt0816692",
    "tt0414387",
    "tt0096895",
    "tt0097564",
    "tt35538033",
    "tt9484998",
    "tt2380307",
    "tt0112471",
    "tt0114369"
   ],
   "hybridTop": [
    "tt27714581",
    "tt4123430",
    "tt0265666",
    "tt0087884",
    "tt0267913",
    "tt0859163",
    "tt35301431",
    "tt5052448",
    "tt8946378",
    "tt13238346"
   ]
  },
  {
   "id": "family",
   "lang": "en",
   "baseline": {
    "precision": 0.1,
    "recall": 0.125,
    "ndcg": 0.07311683844390994,
    "diversity": 0.8176469209802542
   },
   "hybrid": {
    "precision": 0.3,
    "recall": 0.375,
    "ndcg": 0.4351085316587032,
    "diversity": 0.7977024827024828
   },
   "baselineTop": [
    "tt0816692",
    "tt2883512",
    "tt0101414",
    "tt19770238",
    "tt3742378",
    "tt0317705",
    "tt0926084",
    "tt0382932",
    "tt26218316",
    "tt0087884"
   ],
   "hybridTop": [
    "tt0087884",
    "tt0267913",
    "tt4123430",
    "tt6710474",
    "tt2380307",
    "tt0816692",
    "tt0046438",
    "tt0114924",
    "tt0317705",
    "tt0449059"
   ]
  }
 ]
};
