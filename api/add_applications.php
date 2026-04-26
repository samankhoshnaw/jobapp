<?php
require_once "../config/database.php";

$input = json_decode(file_get_contents("php://input"), true);

if (!isset($input['name']) || !isset($input['email']) || !isset($input['phone']) || 
    !isset($input['skills']) || !isset($input['position'])) {
    echo json_encode([
        "success" => false,
        "message" => "Missing required fields"
    ]);
    exit;
}

$name = $conn->real_escape_string($input['name']);
$email = $conn->real_escape_string($input['email']);
$phone = $conn->real_escape_string($input['phone']);
$skills = $conn->real_escape_string($input['skills']);
$position = $conn->real_escape_string($input['position']);

$sql = "INSERT INTO applications (name, email, phone, skills, position) 
        VALUES ('$name', '$email', '$phone', '$skills', '$position')";

if ($conn->query($sql) === TRUE) {
    echo json_encode([
        "success" => true,
        "message" => "Application submitted successfully",
        "application_id" => $conn->insert_id
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Database error"
    ]);
}

$conn->close();
?>