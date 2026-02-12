<?php
// index.php - 主入口文件
header('Content-Type: text/html; charset=utf-8');

// 先进行访问统计（不输出）
$counter_file = 'visit_counter.txt';
$ip_file = 'visit_ips.txt';

// 确保文件存在
if (!file_exists($counter_file)) {
    file_put_contents($counter_file, '0');
}
if (!file_exists($ip_file)) {
    file_put_contents($ip_file, '');
}

// 获取IP
function getClientIP() {
    $ip = $_SERVER['REMOTE_ADDR'];
    if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
        $ip = $_SERVER['HTTP_CLIENT_IP'];
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
    }
    $ip_array = explode(',', $ip);
    return trim($ip_array[0]);
}

$ip = getClientIP();
$today = date('Y-m-d');

// 读取数据
$count = intval(file_get_contents($counter_file));
$ip_array = [];
$ip_data = file_get_contents($ip_file);
if (!empty(trim($ip_data))) {
    $ip_array = json_decode($ip_data, true) ?: [];
}

// 检查是否已统计
$already_counted = false;
if (isset($ip_array[$today])) {
    $already_counted = in_array($ip, $ip_array[$today]);
}

// 更新统计
if (!$already_counted) {
    $count++;
    file_put_contents($counter_file, $count);
    
    if (!isset($ip_array[$today])) {
        $ip_array[$today] = [];
    }
    $ip_array[$today][] = $ip;
    file_put_contents($ip_file, json_encode($ip_array));
}

// 计算今日访问量
$today_visits = isset($ip_array[$today]) ? count($ip_array[$today]) : 0;

// 将统计数据嵌入到HTML中
$stat_data = [
    'total_visits' => $count,
    'today_visits' => $today_visits,
    'user_ip' => $ip
];

// 读取并输出HTML文件
$html_content = file_get_contents('index.html');

// 在输出前可以修改HTML内容
// 例如，我们可以直接嵌入统计数据显示，避免异步加载的延迟

// 输出HTML
echo $html_content;
?>