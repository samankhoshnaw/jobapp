<?php
require_once "../config/database.php";

$sql = "SELECT id, name, email, phone, skills, position, applied_at FROM applications ORDER BY applied_at DESC";
$result = $conn->query($sql);
$applications = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $applications[] = $row;
    }
}

echo json_encode([
    "success" => true,
    "count" => count($applications),
    "data" => $applications
]);

$conn->close();
?>