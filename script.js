// HTML上の要素の取得
const btn = document.getElementById('fortune-btn');
const resultDiv = document.getElementById('result');

// 結果を格納する配列
const fortunes = ['大吉', '吉', '中吉', '小吉'];

// ボタンがクリックされたときの処理
btn.addEventListener('click', () => {
    // 0以上1未満の乱数を生成
    const randomZeroToOne = Math.random();
    // 乱数を配列の要素数で掛けて、切り捨てて整数に変換
    const randomIndex = Math.floor(randomZeroToOne * fortunes.length);
    // 結果を表示
    resultDiv.textContent = fortunes[randomIndex];
});
