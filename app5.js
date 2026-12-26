"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

// ---------- 筋トレ種目図鑑 ----------
let training = [
  { id:1, name:"ベンチプレス", part:"胸", howto:"ベンチに仰向けになり，バーを胸まで下ろして押し上げる", caution:"腰を反らしすぎない", count:0 },
  { id:2, name:"スクワット", part:"脚", howto:"足を肩幅に開き，太ももが床と平行になるまでしゃがむ", caution:"膝がつま先より前に出ないようにする", count:0 },
  { id:3, name:"懸垂", part:"背中", howto:"バーにぶら下がり，あごがバーを越えるまで体を引き上げる", caution:"反動を使わない", count:0 },
  { id:4, name:"腕立て伏せ", part:"胸", howto:"手を肩幅より少し広くつき，胸が床に近づくまで体を下ろして押し上げる", caution:"頭からかかとまでをまっすぐに保つ", count:0 },
  { id:5, name:"デッドリフト", part:"背中", howto:"床に置いたバーを握り，背筋を伸ばしたまま立ち上がる", caution:"背中を丸めない", count:0 },
  { id:6, name:"ショルダープレス", part:"肩", howto:"ダンベルを耳の高さで構え，頭の上まで押し上げる", caution:"腰を反らさない", count:0 },
  { id:7, name:"アームカール", part:"腕", howto:"ダンベルを持ち，肘を曲げて肩の近くまで持ち上げる", caution:"肘の位置を動かさない", count:0 },
  { id:8, name:"プランク", part:"腹", howto:"肘とつま先で体を支え，そのままの姿勢を保つ", caution:"お尻を上げたり下げたりしない", count:0 },
];

app.get("/training", (req, res) => {
  // ?part=胸 のように部位が送られたら，その部位の種目だけを表示する
  let part = '';
  if( req.query.part ) part = req.query.part;
  res.render('training', {data: training, part: part} );
});

app.get("/training/create", (req, res) => {
  res.redirect('/public/training_new.html');
});

// 今日のメニューガチャ：ランダムに1件選んで詳細ページで表示する（/training/:number より上に書く）
app.get("/training/random", (req, res) => {
  if( training.length == 0 ) {
    // 1件もないときは一覧に戻す
    res.redirect('/training');
  } else {
    const number = Math.floor( Math.random() * training.length );
    res.render('training_detail', {id: number, data: training[ number ], gacha: true} );
  }
});

app.get("/training/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !training[ number ] ) return res.status(404).render('notfound', {system: 'training'} );
  const detail = training[ number ];
  res.render('training_detail', {id: number, data: detail, gacha: false} );
});

app.get("/training/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !training[ number ] ) return res.status(404).render('notfound', {system: 'training'} );
  const detail = training[ number ];
  res.render('training_edit', {id: number, data: detail} );
});

// 削除の確認画面を表示する（まだ削除しない）
app.get("/training/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !training[ number ] ) return res.status(404).render('notfound', {system: 'training'} );
  res.render('delete', {system: 'training', id: number, name: training[ number ].name} );
});

// 確認画面で「削除する」が押されたら，ここで削除する
app.post("/training/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !training[ number ] ) return res.status(404).render('notfound', {system: 'training'} );
  training.splice( number, 1 );
  res.redirect('/training' );
});

app.post("/training", (req, res) => {
  const id = training.length + 1;
  const name = req.body.name;
  const part = req.body.part;
  const howto = req.body.howto;
  const caution = req.body.caution;
  training.push( { id: id, name: name, part: part, howto: howto, caution: caution, count: 0 } );
  console.log( training );
  res.render('training', {data: training, part: ''} );
});

app.post("/training/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !training[ number ] ) return res.status(404).render('notfound', {system: 'training'} );
  training[ number ].name = req.body.name;
  training[ number ].part = req.body.part;
  training[ number ].howto = req.body.howto;
  training[ number ].caution = req.body.caution;
  console.log( training );
  res.redirect('/training' );
});

// 「今日やった」が押されたら，その種目の回数を1増やす
app.post("/training/done/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !training[ number ] ) return res.status(404).render('notfound', {system: 'training'} );
  training[ number ].count += 1;
  res.redirect('/training' );
});

// ---------- 買いたいものリスト ----------
let wishlist = [
  { id:1, name:"ワイヤレスイヤホン", price:8000, bought:"未", category:"ガジェット" },
  { id:2, name:"冬用のコート", price:12000, bought:"未", category:"服" },
  { id:3, name:"プログラミングの本", price:3000, bought:"済", category:"本" },
  { id:4, name:"モバイルバッテリー", price:4000, bought:"未", category:"ガジェット" },
  { id:5, name:"リュック", price:7000, bought:"未", category:"バッグ" },
  { id:6, name:"プロテイン", price:4500, bought:"済", category:"食品" },
  { id:7, name:"デスクライト", price:3500, bought:"未", category:"家具" },
  { id:8, name:"トレーニングウェア", price:5000, bought:"未", category:"服" },
];

app.get("/wishlist", (req, res) => {
  // ?budget=15000 のように予算が送られたら，合計金額と比べる
  let budget = 0;
  if( req.query.budget > 0 ) budget = Number( req.query.budget );
  // ?bought=未 のように送られたら，その商品だけを表示する
  let bought = '';
  if( req.query.bought ) bought = req.query.bought;
  res.render('wishlist', {data: wishlist, budget: budget, bought: bought} );
});

app.get("/wishlist/create", (req, res) => {
  res.redirect('/public/wishlist_new.html');
});

app.get("/wishlist/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !wishlist[ number ] ) return res.status(404).render('notfound', {system: 'wishlist'} );
  const detail = wishlist[ number ];
  res.render('wishlist_detail', {id: number, data: detail} );
});

app.get("/wishlist/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !wishlist[ number ] ) return res.status(404).render('notfound', {system: 'wishlist'} );
  const detail = wishlist[ number ];
  res.render('wishlist_edit', {id: number, data: detail} );
});

// 削除の確認画面を表示する（まだ削除しない）
app.get("/wishlist/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !wishlist[ number ] ) return res.status(404).render('notfound', {system: 'wishlist'} );
  res.render('delete', {system: 'wishlist', id: number, name: wishlist[ number ].name} );
});

// 確認画面で「削除する」が押されたら，ここで削除する
app.post("/wishlist/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !wishlist[ number ] ) return res.status(404).render('notfound', {system: 'wishlist'} );
  wishlist.splice( number, 1 );
  res.redirect('/wishlist' );
});

app.post("/wishlist", (req, res) => {
  const id = wishlist.length + 1;
  const name = req.body.name;
  const price = Number(req.body.price);
  const bought = req.body.bought;
  const category = req.body.category;
  wishlist.push( { id: id, name: name, price: price, bought: bought, category: category } );
  console.log( wishlist );
  res.render('wishlist', {data: wishlist, budget: 0, bought: ''} );
});

app.post("/wishlist/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !wishlist[ number ] ) return res.status(404).render('notfound', {system: 'wishlist'} );
  wishlist[ number ].name = req.body.name;
  wishlist[ number ].price = Number(req.body.price);
  wishlist[ number ].bought = req.body.bought;
  wishlist[ number ].category = req.body.category;
  console.log( wishlist );
  res.redirect('/wishlist' );
});

// ---------- 音楽の擬似プレイリスト ----------
let playlist = [
  { id:1, title:"Week End", artist:"星野源", genre:"J-POP", year:2019, like:5, bpm:133, dance:"まだ", mv:"https://www.youtube.com/watch?v=F4kUnm4nOpI" },
  { id:2, title:"冥冥", artist:"Chevon", genre:"ロック", year:2026, like:5, bpm:134, dance:"まだ", mv:"https://www.youtube.com/watch?v=cJSttNbgqJI" },
  { id:3, title:"色水", artist:"おいしくるメロンパン", genre:"ロック", year:2016, like:5, bpm:106, dance:"まだ", mv:"https://www.youtube.com/watch?v=RXKsBPv9BMk" },
  { id:4, title:"恋", artist:"星野源", genre:"J-POP", year:2016, like:4, bpm:158, dance:"踊れる", mv:"https://www.youtube.com/watch?v=jhOVibLEDhA" },
  { id:5, title:"SUN", artist:"星野源", genre:"J-POP", year:2015, like:3, bpm:108, dance:"まだ", mv:"https://www.youtube.com/watch?v=7gcCRAl58u4" },
  { id:6, title:"不思議", artist:"星野源", genre:"J-POP", year:2021, like:4, bpm:89, dance:"まだ", mv:"https://www.youtube.com/watch?v=ilnLczvLGAY" },
  { id:7, title:"光ってろ正義", artist:"Chevon", genre:"ロック", year:2023, like:3, bpm:140, dance:"まだ", mv:"https://www.youtube.com/watch?v=iUOsnAfYoHc" },
  { id:8, title:"ダンス・デカダンス", artist:"Chevon", genre:"ロック", year:2024, like:4, bpm:154, dance:"まだ", mv:"https://www.youtube.com/watch?v=nJ_jkiYmDR0" },
  { id:9, title:"引退公演 1曲目", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:130, dance:"練習中", mv:"" },
  { id:10, title:"引退公演 2曲目", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:103, dance:"練習中", mv:"" },
  { id:11, title:"引退公演 3曲目", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:132, dance:"練習中", mv:"" },
  { id:12, title:"引退ナンバー", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:127, dance:"練習中", mv:"" },
  { id:13, title:"フェス2026", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:123, dance:"練習中", mv:"" },
  { id:14, title:"ヅマ", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:115, dance:"練習中", mv:"" },
  { id:15, title:"ユ×ト×ソ ナンバー", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:94, dance:"練習中", mv:"" },
  { id:16, title:"は…ナンバー", artist:"ダンス用の音源", genre:"ダンスナンバー", year:2026, like:5, bpm:154, dance:"練習中", mv:"" },
];

app.get("/playlist", (req, res) => {
  // ?sort=like なら好き度の高い順，bpm なら速い順に並べる
  let sort = '';
  if( req.query.sort ) sort = req.query.sort;
  const list = playlist.slice();   // 元の配列の順番を変えないように，コピーを並べ替える
  if( sort == 'like' ) list.sort( (a, b) => b.like - a.like );
  if( sort == 'bpm' ) list.sort( (a, b) => b.bpm - a.bpm );
  // ?dance=練習中 のように送られたら，その曲だけを表示する
  let dance = '';
  if( req.query.dance ) dance = req.query.dance;
  res.render('playlist', {data: list, playlist: playlist, sort: sort, dance: dance} );
});

app.get("/playlist/create", (req, res) => {
  res.redirect('/public/playlist_new.html');
});

// 今日踊る曲ガチャ：「踊れる」か「練習中」の曲からランダムに1件選ぶ（/playlist/:number より上に書く）
app.get("/playlist/random", (req, res) => {
  const list = [];
  for( let row of playlist ) {
    if( row.dance == '踊れる' || row.dance == '練習中' ) list.push( row );
  }
  if( list.length == 0 ) {
    // 踊る曲がないときは一覧に戻す
    res.redirect('/playlist');
  } else {
    const song = list[ Math.floor( Math.random() * list.length ) ];
    res.render('playlist_detail', {id: playlist.indexOf( song ), data: song, gacha: true} );
  }
});

app.get("/playlist/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !playlist[ number ] ) return res.status(404).render('notfound', {system: 'playlist'} );
  const detail = playlist[ number ];
  res.render('playlist_detail', {id: number, data: detail, gacha: false} );
});

app.get("/playlist/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !playlist[ number ] ) return res.status(404).render('notfound', {system: 'playlist'} );
  const detail = playlist[ number ];
  res.render('playlist_edit', {id: number, data: detail} );
});

// 削除の確認画面を表示する（まだ削除しない）
app.get("/playlist/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !playlist[ number ] ) return res.status(404).render('notfound', {system: 'playlist'} );
  res.render('delete', {system: 'playlist', id: number, name: playlist[ number ].title} );
});

// 確認画面で「削除する」が押されたら，ここで削除する
app.post("/playlist/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !playlist[ number ] ) return res.status(404).render('notfound', {system: 'playlist'} );
  playlist.splice( number, 1 );
  res.redirect('/playlist' );
});

app.post("/playlist", (req, res) => {
  const id = playlist.length + 1;
  const title = req.body.title;
  const artist = req.body.artist;
  const genre = req.body.genre;
  const year = Number(req.body.year);
  const like = Number(req.body.like);
  const bpm = Number(req.body.bpm);
  const dance = req.body.dance;
  const mv = req.body.mv;
  playlist.push( { id: id, title: title, artist: artist, genre: genre, year: year, like: like, bpm: bpm, dance: dance, mv: mv } );
  console.log( playlist );
  res.render('playlist', {data: playlist, playlist: playlist, sort: '', dance: ''} );
});

app.post("/playlist/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !playlist[ number ] ) return res.status(404).render('notfound', {system: 'playlist'} );
  playlist[ number ].title = req.body.title;
  playlist[ number ].artist = req.body.artist;
  playlist[ number ].genre = req.body.genre;
  playlist[ number ].year = Number(req.body.year);
  playlist[ number ].like = Number(req.body.like);
  playlist[ number ].bpm = Number(req.body.bpm);
  playlist[ number ].dance = req.body.dance;
  playlist[ number ].mv = req.body.mv;
  console.log( playlist );
  res.redirect('/playlist' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

let anime = [
  { id:1, title:"進撃の巨人", genre:"ダークファンタジー", year:2013 },
  { id:2, title:"鬼滅の刃", genre:"アクション", year:2019 },
  { id:3, title:"呪術廻戦", genre:"アクション", year:2020 },
  { id:4, title:"SPY×FAMILY", genre:"コメディ", year:2022 },
  { id:5, title:"ぼっち・ざ・ろっく！", genre:"音楽", year:2022 },
  { id:6, title:"葬送のフリーレン", genre:"ファンタジー", year:2023 },
];

app.get("/anime", (req, res) => {
  res.render('anime', { data: anime });
});

app.get("/anime_add", (req, res) => {
  let id = Number( req.query.id );
  let title = req.query.title;
  let genre = req.query.genre;
  let year = Number( req.query.year );
  let newdata = { id: id, title: title, genre: genre, year: year };
  anime.push( newdata );
  res.render('anime', { data: anime });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
