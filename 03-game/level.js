/* Generated from 02-input/level-map.json; no requests, modules or build step. */
globalThis.TIDE_MAP = {
  "name":"潮汐灯塔","edition":"01","world":{"width":2800,"height":540},
  "physics":{"step":0.016666666666666666,"speed":245,"acceleration":1750,"gravity":1850,"jump":680,"coyote":0.10,"buffer":0.12,"waterPeriod":12,"waterCenter":469,"waterAmplitude":42,"playerWidth":22,"playerHeight":33},
  "platforms":[
   {"id":"P00","x":0,"y":399,"w":248,"kind":"rock"},
   {"id":"P01","x":297,"y":374,"w":102,"kind":"pier"},
   {"id":"P02","x":464,"y":349,"w":111,"kind":"rock"},
   {"id":"P03","x":634,"y":393,"w":119,"kind":"lift","axis":"x","amp":23,"period":4.7},
   {"id":"P04","x":825,"y":362,"w":205,"kind":"rock","station":1},
   {"id":"P05","x":1092,"y":406,"w":90,"kind":"pier"},
   {"id":"P06","x":1232,"y":442,"w":127,"kind":"tidal"},
   {"id":"P07","x":1412,"y":393,"w":104,"kind":"lift","axis":"y","amp":25,"period":5.2},
   {"id":"P08","x":1580,"y":362,"w":189,"kind":"rock","station":2},
   {"id":"P09","x":1830,"y":337,"w":101,"kind":"pier"},
   {"id":"P10","x":1981,"y":375,"w":107,"kind":"lift","axis":"x","amp":35,"period":4.2},
   {"id":"P11","x":2171,"y":411,"w":88,"kind":"pier"},
   {"id":"P12","x":2311,"y":440,"w":111,"kind":"tidal"},
   {"id":"P13","x":2464,"y":379,"w":112,"kind":"lift","axis":"y","amp":25,"period":4.8},
   {"id":"P14","x":2632,"y":351,"w":168,"kind":"rock","station":3}
  ],
  "stations":[{"id":1,"name":"观测哨","platform":"P04"},{"id":2,"name":"潮汐闸","platform":"P08"},{"id":3,"name":"远望灯","platform":"P14"}]
}
;
