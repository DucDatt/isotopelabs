---
title: "Enhancing Financial Time Series Forecasting Through Anomaly Detection and Repair"
authors: ["@nguyen-tuan-kiet", "@duong-tuan-anh", "@vo-minh-tri"]
venue: International Conference on Computational Intelligence in Engineering Science
type: conference
date: 2025-07-12
topics: [Time Series, Finance, Deep Learning]
doi: 10.1007/978-3-031-98170-8_3
links:
  paper: https://doi.org/10.1007/978-3-031-98170-8_3
bibtex: |
  @inproceedings{isotopelabs2025financialanomalyrepair,
    title = {{Enhancing Financial Time Series Forecasting Through Anomaly Detection and Repair}},
    author = {Kiet Nguyen Tuan and Duong Tuan Anh and Vo Minh Tri},
    booktitle = {International Conference on Computational Intelligence in Engineering Science},
    pages = {27--37},
    year = {2025},
    publisher = {Springer Nature Switzerland},
    doi = {10.1007/978-3-031-98170-8_3}
  }
abstract: >-
  Financial time series are inherently chaotic, posing significant challenges for accurate forecasting. Recently, one effective method for financial time series forecasting is combining Phase Space Reconstruction method with a deep neural network, such as Long-Short-Term-Memory (LSTM). However, most of time series forecasting methods, even the deep learning models, are sensitive to anomalies or outliers in the time series. Anomalies (discords) bring about negative effects on the performance of time series forecasting. There have been some research works which suggested a novel framework to improve time series prediction through anomaly detection-and-repair in a preprocessing step before forecasting. In this study, we attempt to apply this framework to enhance the accuracy of financial time series forecasting. Our proposed method consists of two stages: first, anomaly detection-and-repair is used as a preprocessing step and then Phase Space Reconstruction method combined with Bi-directional LSTM model is used as time series predictor. Our proposed method is called AD_PSR_BiLSTM. Results of experiments on six financial time series datasets reveal that the proposed approach AD_PSR_BiLSTM can improve the prediction accuracy of the simpler forecasting method: Phase-Space Reconstruction combined with BiLSTM (called PSR_BiLSTM).
references:
  - text: "Takens, F.: Detecting strange attractors in turbulence. In: Rand, D., Young, LS. (eds.) Dynamical Systems and Turbulence, Warwick 1980, London, Springer, pp. 366–381 (1981)."
    doi: "10.1007/BFb0091924"
  - text: "Zhao, H.: A chaotic time series prediction based on neural network: evidence from the Shanghai composite index in China. In: Proceedings of International Conference on Test and Measurement (ICTM), pp. 382–385 (2009)."
    doi: "10.1109/ICTM.2009.5413024"
  - text: "Jiang. C., Song, F.: Forecasting chaotic time series of exchange rate based on nonlinear autoregressive model. In: Proceedings of 2nd International Conference on Advanced Computer Control, 27–29 March, Shenyang, China (2010)."
  - text: "Zhang, H., Liang, J., Chai, Z.: Stock prediction based on phase space reconstruction and echo state networks. J. Algorithms Comput. Theory 7(1), 87–100 (2012)."
    doi: "10.1260/1748-3018.7.1.87"
  - text: "Ravi, V., Pradeepkumar, D., Deb, K.: Financial time series prediction using hybrids of chaos theory, multi-layer perceptron and multi-objective evolutionary algorithms. Swarm Evol. Comput. 36, 136–149 (2017)."
    doi: "10.1016/j.swevo.2017.05.003"
  - text: "Yu, P., Yan, X.: Stock price prediction based on deep neural networks. Neural Comput. Appl. 32, 1609–1628 (2020)."
    doi: "10.1007/s00521-019-04212-x"
  - text: "Keogh, E., Lin, J., Fu, A.: HOT SAX: efficiently finding the most unusual time series subsequence. In: Proceedings of 5th IEEE International Conference on Data Mining (ICDM), pp. 226–233 (2005)."
    doi: "10.1109/ICDM.2005.79"
  - text: "Thuy, H.T.T., Anh, D.T., Chau, V.T.N.: Anomaly repair-based approach to improve time series forecasting. Intell. Data Anal. 26(2), 277–294 (2022)."
    doi: "10.3233/IDA-215811"
  - text: "Kennel, M.B., Brown, R., Abarbanel, H.D.I.: Determining embedding dimension for phase-space reconstruction using a geometrical construction. Phys. Rev. A 45(6), 3403–3411 (1992)."
    doi: "10.1103/PhysRevA.45.3403"
  - text: "Fraser, A.M., Swinney, H.L.: Independent coordinates for strange attractors from mutual information. Physia D 33, 1134 (1986)."
  - text: "Rossenstein, M.T., Colins, J.J., de Luca, C.J.: Reconstruction expansion as a geometry-based framework for choosing proper delay times. Physica D 73(1), 82–98 (1994)."
    doi: "10.1016/0167-2789(94)90226-7"
  - text: "Hochreiter, S., Schmidhuber, J.: Long short-term memory. Neural Comput. 9(8), 1735–1780 (1997)."
    doi: "10.1162/neco.1997.9.8.1735"
  - text: "Schuster, M., Paliwal, K.K.: Bidirectional recurrent neural networks. IEEE Trans. Signal Process. 1997(45), 2673–2681 (1997)."
    doi: "10.1109/78.650093"
  - text: "Siami-Namini, S., Tavakoli, N., Namin, A.S.: The performance of LSTM and BiLSTM in forecasting time series. In: 2019 IEEE International Conference on Big Data, Los Angeles, CA, USA, 24 February (2020)."
    doi: "10.1109/BigData47090.2019.9005997"
  - text: "Thuy, H.T.T., Anh, D.T.: Some novel improvements for disk-aware discord discovery of large time series. J. Sci. Technol. Vietnam Acad. Sci. Technol. 52(4A), 240–249 (2014)."
  - text: "Pattanayak, S.: Pro deep learning with tensorflow 2.0: A mathematical approach to advanced artificial intelligence in Python, Springer (2023)."
    doi: "10.1007/978-1-4842-8931-0"
  - text: "Murray, K., Rossi, A., Carraro, D., Visentin, A.: On Forecasting cryptocurrency prices: a comparison of machine learning, deep learning, and ensembles. Forecasting 5, 196–209 (2023)."
    doi: "10.3390/forecast5010010"
  - text: "Markova, M.: Convolutional neural networks for forex time series forecasting. In: AIP Conference Proceedings, vol. 2459, pp. 030024 (2022)."
    doi: "10.1063/5.0083533"
  - text: "Phien, N. N., Platos, J.: The PSR-Transformer nexus: a deep dive into stock time series forecasting. Int. J. Adv. Comput. Sci. Appl. 14(12) (2023)."
    doi: "10.14569/IJACSA.2023.0141292"
---
