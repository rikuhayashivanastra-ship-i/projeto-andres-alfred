
<?php

// Receber somente requisições POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

// Receber e limpar os dados do formulário
$name = trim($_POST["name"] ?? "");
$phone = trim($_POST["phone"] ?? "");
$service = trim($_POST["service"] ?? "");
$message = trim($_POST["message"] ?? "");

// Validar os campos
if (
    $name === "" ||
    $phone === "" ||
    $service === "" ||
    $message === ""
) {
    exit("Por favor, preencha todos os campos.");
}

// Limitar o tamanho dos dados
if (
    mb_strlen($name) > 100 ||
    mb_strlen($phone) > 30 ||
    mb_strlen($service) > 100 ||
    mb_strlen($message) > 2000
) {
    exit("Um ou mais campos ultrapassaram o limite permitido.");
}

// Número do WhatsApp da oficina
// Substitua pelo número real, com código do país e DDD.
$whatsappNumber = "5541999999999";

// Montar a mensagem
$whatsappMessage =
    "Olá! Meu nome é " . $name . ".\n" .
    "Telefone: " . $phone . "\n" .
    "Serviço desejado: " . $service . "\n" .
    "Mensagem: " . $message;

// Criar o link do WhatsApp
$whatsappURL = "https://wa.me/" . $whatsappNumber .
    "?text=" . urlencode($whatsappMessage);

// Redirecionar para o WhatsApp
header("Location: " . $whatsappURL);
exit;

?>
