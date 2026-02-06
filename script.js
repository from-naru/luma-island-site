const btn = document.getElementById('moveButton');
const msg = document.getElementById('messageArea');

// 出したいメッセージをリストにする
const messages = [
    { text: "☀️ 今日は最高の冒険日和だ！！", color: "#ff8c00" },
    { text: "☁️ 曇り空だけど、作業にはちょうどいいね。", color: "#708090" },
    { text: "☔ 雨だ！農作物が喜んでるよ。釣りもいいかも？", color: "#4682b4" }
];

btn.addEventListener('click', () => {
    // リストの中からランダムに1つ選ぶ
    const randomNum = Math.floor(Math.random() * messages.length);
    const result = messages[randomNum];

    // 画面に表示する
    msg.innerHTML = `<h3>${result.text}</h3>`;
    msg.style.color = result.color;

    console.log("おみくじ結果：" + result.text);
});

// 職業ごとのヒント
const hints = {
    '料理人': '🍲 ヒント: たくさんの野菜を作ることができる畑を作ろう！！',
    '醸造家': '🍷 ヒント: 果物が必要だからたくさん果物の木を植えよう！！',
    '漁師': '🐠 ヒント: 島によって釣れる魚が違うかも！いろんな場所で釣りをしよう！！'
};

function showHint(job) {
    const hintArea = document.getElementById('hintArea');

    //職業のヒントをセット
    hintArea.innerHTML = `<p>${hints[job]}</p>`;

    //アニメーションで出す
    hintArea.classList.remove('hidden');
    hintArea.style.display = 'block';
}
