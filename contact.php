<?php
/**
 * Contact Form Email Handler
 * Hostinger SMTP — sends submissions to Shanawargondal53@gmail.com
 */

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Sanitize inputs
$name    = htmlspecialchars(strip_tags(trim($_POST['name']    ?? '')));
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone   = htmlspecialchars(strip_tags(trim($_POST['phone']   ?? '')));
$service = htmlspecialchars(strip_tags(trim($_POST['service'] ?? '')));
$message = htmlspecialchars(strip_tags(trim($_POST['message'] ?? '')));

// Validation
if (empty($name) || empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please provide a valid name and email address.']);
    exit;
}

// ─── Hostinger SMTP Configuration ────────────────────────────────
$smtp_host  = 'smtp.hostinger.com';
$smtp_port  = 587;           // STARTTLS — use 465 for SSL if needed
$smtp_user  = 'Shanawargondal53@gmail.com';
$smtp_pass  = ''; // TODO: client to provide their email password
$from_email = 'Shanawargondal53@gmail.com';
$from_name  = 'FS Business Hub Website';
$to_email   = 'Shanawargondal53@gmail.com';
$to_name    = 'FS Business Hub';
// ─────────────────────────────────────────────────────────────────

$sent = sendViaSMTP(
    $smtp_host, $smtp_port, $smtp_user, $smtp_pass,
    $from_email, $from_name,
    $to_email, $to_name,
    $email, $name,
    $name, $email, $phone, $service, $message
);

if ($sent === true) {
    echo json_encode(['success' => true,  'message' => 'Your message has been sent! We will contact you shortly.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to send. Please try again or WhatsApp us directly.']);
    // Optional: log the real error server-side only
    error_log("Contact form SMTP error: $sent");
}


/* ================================================================
 * Build branded HTML email
 * ================================================================ */
function buildEmailBody($name, $email, $phone, $service, $message) {
    return "
    <html><body style='font-family:Arial,sans-serif;background:#f4f4f4;padding:20px;margin:0;'>
    <div style='max-width:600px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.12)'>
      <div style='background:linear-gradient(135deg,#0047ab,#002d6b);color:#fff;padding:28px 30px;'>
        <h2 style='margin:0;font-size:22px;'>📬 New Contact Form Submission</h2>
        <p style='margin:6px 0 0;opacity:0.75;font-size:14px;'>FS Business Hub — Website</p>
      </div>
      <div style='padding:30px;'>
        <table style='width:100%;border-collapse:collapse;border-radius:8px;overflow:hidden;'>
          <tr><td style='padding:12px 14px;background:#f0f4ff;font-weight:700;width:38%;color:#333;'>👤 Full Name</td><td style='padding:12px 14px;'>$name</td></tr>
          <tr><td style='padding:12px 14px;font-weight:700;color:#333;'>📧 Email</td><td style='padding:12px 14px;'><a href='mailto:$email' style='color:#0047ab;'>$email</a></td></tr>
          <tr><td style='padding:12px 14px;background:#f0f4ff;font-weight:700;color:#333;'>📞 Phone</td><td style='padding:12px 14px;'>$phone</td></tr>
          <tr><td style='padding:12px 14px;font-weight:700;color:#333;'>🛎 Service</td><td style='padding:12px 14px;'>$service</td></tr>
        </table>
        <div style='margin-top:20px;background:#f9f9f9;border-left:4px solid #0047ab;padding:16px;border-radius:6px;'>
          <strong style='color:#333;'>💬 Message:</strong><br><br>
          <span style='color:#555;line-height:1.6;'>$message</span>
        </div>
      </div>
      <div style='background:#f0f0f0;padding:14px 30px;text-align:center;font-size:12px;color:#999;'>
        Sent via FS Business Hub contact form &bull; fsbusinesshub.com
      </div>
    </div>
    </body></html>";
}


/* ================================================================
 * Raw SMTP socket sender — works without Composer/PHPMailer
 * ================================================================ */
function sendViaSMTP($host, $port, $user, $pass, $fromEmail, $fromName,
                     $toEmail, $toName, $replyTo, $replyName,
                     $name, $email, $phone, $service, $message) {

    // Try TLS (STARTTLS on 587) first, then SSL (465)
    $socket = @fsockopen("tls://$host", $port, $errno, $errstr, 20);
    if (!$socket && $port !== 465) {
        $socket = @fsockopen("ssl://$host", 465, $errno, $errstr, 20);
    }
    if (!$socket) {
        return "Cannot connect to $host:$port — $errstr ($errno)";
    }

    $read = function () use ($socket) { return fgets($socket, 515); };
    $send = function ($cmd) use ($socket) { fputs($socket, $cmd . "\r\n"); };

    $read(); // Server greeting
    $send("EHLO " . (gethostname() ?: 'localhost'));
    do { $line = $read(); } while (isset($line[3]) && $line[3] === '-');

    $send("AUTH LOGIN");
    $read();
    $send(base64_encode($user));
    $read();
    $send(base64_encode($pass));
    $authResp = $read();

    if (strpos($authResp, '235') === false) {
        fclose($socket);
        return "SMTP authentication failed: $authResp";
    }

    $send("MAIL FROM:<$fromEmail>");  $read();
    $send("RCPT TO:<$toEmail>");      $read();
    $send("DATA");                    $read();

    $subject  = "New Contact Enquiry from $name — FS Business Hub";
    $headers  = "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    $headers .= "From: $fromName <$fromEmail>\r\n";
    $headers .= "Reply-To: $replyName <$replyTo>\r\n";
    $headers .= "To: $toName <$toEmail>\r\n";
    $headers .= "Subject: $subject\r\n";

    $body = buildEmailBody($name, $email, $phone, $service, $message);
    $send($headers . "\r\n" . $body . "\r\n.");
    $resp = $read();

    $send("QUIT");
    fclose($socket);

    if (strpos($resp, '250') !== false) return true;
    return "Server rejected message: $resp";
}
