<?php
$ADMIN_EMAIL = "gilanggmaulana2@gmail.com";
$FROM_EMAIL  = "no-reply@yourdomain.com";
$SUBJECT_PREFIX = "[SeGaPa Booking] ";

header('Content-Type: application/json; charset=utf-8');
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if(!$data){
  echo json_encode(['ok'=>false,'error'=>'Invalid JSON']);
  exit;
}

$name = htmlspecialchars($data['name'] ?? '');
$phone = htmlspecialchars($data['phone'] ?? '');
$email = htmlspecialchars($data['email'] ?? '');
$trip = htmlspecialchars($data['trip'] ?? '');
$date = htmlspecialchars($data['date'] ?? '');
$pax = htmlspecialchars($data['pax'] ?? '');
$notes = htmlspecialchars($data['notes'] ?? '');

$subject = $SUBJECT_PREFIX . $trip . " - " . $name;
$body = "Booking baru dari SeGaPa Travel:\n\n".
        "Nama: $name\n".
        "WA: $phone\n".
        "Email: $email\n".
        "Trip: $trip\n".
        "Tanggal: $date\n".
        "Peserta: $pax\n".
        "Catatan: $notes\n\n".
        "— Email otomatis dari website SeGaPa";

$headers = "From: SeGaPa Travel <".$FROM_EMAIL.">\r\n".
           "Reply-To: ".$email."\r\n".
           "X-Mailer: PHP/" . phpversion();

$sent = @mail($ADMIN_EMAIL, $subject, $body, $headers);

if($sent){
  echo json_encode(['ok'=>true]);
} else {
  echo json_encode(['ok'=>false, 'error'=>'mail() gagal. Hosting mungkin tidak mengizinkan mail()']);
}
?>