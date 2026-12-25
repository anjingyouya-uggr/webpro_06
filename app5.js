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
  { id:1, name:"ベンチプレス", part:"胸", howto:"ベンチに仰向けになり，バーを胸まで下ろして押し上げる", caution:"腰を反らしすぎない" },
  { id:2, name:"スクワット", part:"脚", howto:"足を肩幅に開き，太ももが床と平行になるまでしゃがむ", caution:"膝がつま先より前に出ないようにする" },
  { id:3, name:"懸垂", part:"背中", howto:"バーにぶら下がり，あごがバーを越えるまで体を引き上げる", caution:"反動を使わない" },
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
  const number = req.params.number;
  const detail = training[ number ];
  res.render('training_detail', {id: number, data: detail, gacha: false} );
});

app.get("/training/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = training[ number ];
  res.render('training_edit', {id: number, data: detail} );
});

app.get("/training/delete/:number", (req, res) => {
  training.splice( req.params.number, 1 );
  res.redirect('/training' );
});

app.post("/training", (req, res) => {
  const id = training.length + 1;
  const name = req.body.name;
  const part = req.body.part;
  const howto = req.body.howto;
  const caution = req.body.caution;
  training.push( { id: id, name: name, part: part, howto: howto, caution: caution } );
  console.log( training );
  res.render('training', {data: training, part: ''} );
});

app.post("/training/update/:number", (req, res) => {
  training[req.params.number].name = req.body.name;
  training[req.params.number].part = req.body.part;
  training[req.params.number].howto = req.body.howto;
  training[req.params.number].caution = req.body.caution;
  console.log( training );
  res.redirect('/training' );
});

// ---------- 買いたいものリスト ----------
let wishlist = [
  { id:1, name:"ワイヤレスイヤホン", price:8000, bought:"未", category:"ガジェット" },
  { id:2, name:"冬用のコート", price:12000, bought:"未", category:"服" },
  { id:3, name:"プログラミングの本", price:3000, bought:"済", category:"本" },
];

app.get("/wishlist", (req, res) => {
  res.render('wishlist', {data: wishlist} );
});

app.get("/wishlist/create", (req, res) => {
  res.redirect('/public/wishlist_new.html');
});

app.get("/wishlist/:number", (req, res) => {
  const number = req.params.number;
  const detail = wishlist[ number ];
  res.render('wishlist_detail', {id: number, data: detail} );
});

app.get("/wishlist/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = wishlist[ number ];
  res.render('wishlist_edit', {id: number, data: detail} );
});

app.get("/wishlist/delete/:number", (req, res) => {
  wishlist.splice( req.params.number, 1 );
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
  res.render('wishlist', {data: wishlist} );
});

app.post("/wishlist/update/:number", (req, res) => {
  wishlist[req.params.number].name = req.body.name;
  wishlist[req.params.number].price = Number(req.body.price);
  wishlist[req.params.number].bought = req.body.bought;
  wishlist[req.params.number].category = req.body.category;
  console.log( wishlist );
  res.redirect('/wishlist' );
});

// ---------- 音楽の擬似プレイリスト ----------
let playlist = [
  { id:1, title:"Week End", artist:"星野源", genre:"J-POP", year:2019, like:5 },
  { id:2, title:"冥冥", artist:"Chevon", genre:"ロック", year:2026, like:5 },
  { id:3, title:"色水", artist:"おいしくるメロンパン", genre:"ロック", year:2016, like:5 },
];

app.get("/playlist", (req, res) => {
  res.render('playlist', {data: playlist} );
});

app.get("/playlist/create", (req, res) => {
  res.redirect('/public/playlist_new.html');
});

// 今日聴く曲ガチャ：ランダムに1件選んで詳細ページで表示する（/playlist/:number より上に書く）
app.get("/playlist/random", (req, res) => {
  if( playlist.length == 0 ) {
    // 1件もないときは一覧に戻す
    res.redirect('/playlist');
  } else {
    const number = Math.floor( Math.random() * playlist.length );
    res.render('playlist_detail', {id: number, data: playlist[ number ], gacha: true} );
  }
});

app.get("/playlist/:number", (req, res) => {
  const number = req.params.number;
  const detail = playlist[ number ];
  res.render('playlist_detail', {id: number, data: detail, gacha: false} );
});

app.get("/playlist/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = playlist[ number ];
  res.render('playlist_edit', {id: number, data: detail} );
});

app.get("/playlist/delete/:number", (req, res) => {
  playlist.splice( req.params.number, 1 );
  res.redirect('/playlist' );
});

app.post("/playlist", (req, res) => {
  const id = playlist.length + 1;
  const title = req.body.title;
  const artist = req.body.artist;
  const genre = req.body.genre;
  const year = Number(req.body.year);
  const like = Number(req.body.like);
  playlist.push( { id: id, title: title, artist: artist, genre: genre, year: year, like: like } );
  console.log( playlist );
  res.render('playlist', {data: playlist} );
});

app.post("/playlist/update/:number", (req, res) => {
  playlist[req.params.number].title = req.body.title;
  playlist[req.params.number].artist = req.body.artist;
  playlist[req.params.number].genre = req.body.genre;
  playlist[req.params.number].year = Number(req.body.year);
  playlist[req.params.number].like = Number(req.body.like);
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
