// 設定起始的倒數秒數為 10 秒
var timeLeft = 10;

// 設定一個定時器，每 1000 毫秒（也就是 1 秒）執行一次大括號裡面的程式碼
var timer = setInterval(function() {
    // 每次執行就把時間減 1
    timeLeft = timeLeft - 1;
    
    // 找到網頁上 id 是 time 的元素，把裡面的數字替換成新的秒數
    document.getElementById("time").innerText = timeLeft;
    
    // 如果時間倒數到 0 或是小於 0
    if (timeLeft <= 0) {
        // 停止這個定時器，不要再繼續倒數了
        clearInterval(timer);
        
        // 找到網頁上 id 是 wait-message 的元素，把整段文字改成提示訊息
        document.getElementById("wait-message").innerText = "正在為您跳轉至購票畫面，請稍候...";
        document.getElementById("wait-message").style.color = "#cc0000"; // 變成紅色提醒可以買票了
    }
}, 1000);
