// 登录函数，点击按钮时触发
function login() {
    // 获取输入框的值
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // 用Trae发送POST请求到后端登录接口
    trae.post('http://localhost:3000/api/login', {
        username: username,
        password: password
    })
    .then(response => {
        // 请求成功：显示后端返回的消息（如“登录成功”）
        document.getElementById('result').style.color = 'green';
        document.getElementById('result').innerText = response.data.message;
    })
    .catch(error => {
        // 请求失败：显示错误信息
        document.getElementById('result').innerText = '请求失败，请检查服务是否启动';
    });
}