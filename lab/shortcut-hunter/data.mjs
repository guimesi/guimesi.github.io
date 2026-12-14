// Aggregate metrics from the archived FEI dissertation tables. See the pinned source CSVs in each view.
export default {
 "hash": "96774e844dd2b11033e9a1959d315328c2cf996c",
 "files": [
  "31_direct_fakebr_ens2_baseline",
  "17_cross_dataset_ood",
  "17_cross_dataset_delta",
  "23_shortcut_probes_metadata_decomposed",
  "27_temporal_masking",
  "25_version_leakage_overlap",
  "29_extrativa_clean_eval",
  "24_xai_triangulation_summary"
 ],
 "models": [
  "TF-IDF + LogReg",
  "CNN + LSTM",
  "BERTimbau FT"
 ],
 "transfer": [
  [
   0.9321,
   0.6799
  ],
  [
   0.9601,
   0.6873
  ],
  [
   0.9602,
   0.6522913163326158
  ]
 ],
 "masking": [
  [
   0.9321,
   0.932,
   0.9322
  ],
  [
   0.9601,
   0.9558,
   0.9572
  ],
  [
   0.9602,
   0.9575,
   0.961
  ]
 ],
 "meta": [
  0.5165,
  0.9611,
  0.9611,
  0.9612
 ],
 "overlap": [
  52285,
  36570,
  26273,
  10516
 ],
 "clean": [
  [
   0.9321,
   0.9359
  ],
  [
   0.9601,
   0.9594
  ],
  [
   0.9602,
   0.96
  ]
 ],
 "means": [
  0.4596,
  0.4221,
  0.5149
 ],
 "stats": [
  [
   0.1111,
   0.4596,
   1
  ],
  [
   0,
   0.4221,
   1
  ],
  [
   0.1429,
   0.5149,
   1
  ]
 ]
};
