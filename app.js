// 1. ページを開いたときに昔懐かしのアラートを出す（不要ならこの2行を消してください）
window.onload = function() {
    // 訪問回数をブラウザに保存してカウンターを増やす処理
    let count = localStorage.getItem('visitCount');
    if (count === null) {
        count = 1;
    } else {
        count = parseInt(count) + 1;
    }
    localStorage.setItem('visitCount', count);

    // 6桁のゼロ埋め（例: 000001）にして画面に表示
    const formattedCount = String(count).padStart(6, '0');
    document.getElementById('counter').textContent = formattedCount;
};

// 2. おみくじボタンの処理
const omikujiBtn = document.getElementById('omikuji-btn');
const omikujiResult = document.getElementById('omikuji-result');

omikujiBtn.addEventListener('click', function() {
    const results = [
        "【超大吉】今日は最高の一日になる予感！！",
        "【大吉】いいことがあるかも！ラッキーアイテムはカレーパン！",
        "【中吉】そこそこ良い日。安全運転でいこう。",
        "【小吉】マイペースに過ごすのが吉。",
        "【末吉】忘れ物に注意しよう！"
    ];
    
    // ランダムに1つ選ぶ
    const randomIndex = Math.floor(Math.random() * results.length);
    omikujiResult.textContent = "結果： " + results[randomIndex];
});
