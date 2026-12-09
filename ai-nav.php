<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ============================================================
//  GEMINI API KEY
// ============================================================
define('GEMINI_API_KEY', ''); // TODO: client to provide their own Gemini API key
define('GEMINI_MODEL',   'gemini-2.0-flash');
define('GEMINI_URL',     'https://generativelanguage.googleapis.com/v1beta/models/' . GEMINI_MODEL . ':generateContent?key=' . GEMINI_API_KEY);

// ============================================================
//  Website sections map
// ============================================================
$sections = [
    '#home'         => 'Home page, top of website, hero section, main page',
    '#visa-services'=> 'Visa services, country visas, Albania, Algeria, Australia, Bahrain, USA, UK, Canada, Schengen, tourist visa, business visa, travel visa, apply visa',
    '#services'     => 'Core services, freelance visa, new business setup, office ejari, golden visa, company formation, trade license, pro services',
    '#packages'     => 'Packages, pricing, golden visa package, freelance visa package, business setup package, deals, offers, cost',
    '#why-us'       => 'Why choose us, about us, expert team, fast processing, transparent pricing, 24/7 support, reasons, benefits',
    '#why-us' => 'Testimonials, reviews, client reviews, feedback, what clients say, success stories, why choose us, trust, happy clients',
    '#contact-form' => 'Contact, contact form, get in touch, enquiry, send message, email, phone, reach out',
    'whatsapp'      => 'WhatsApp, chat on whatsapp, message whatsapp, direct contact, call now, speak to team',
];

// ============================================================
//  Read input
// ============================================================
$input = json_decode(file_get_contents('php://input'), true);
if (empty($input['message'])) {
    echo json_encode(['error' => 'No message provided']);
    exit();
}
$userMessage = trim($input['message']);

// ============================================================
//  Build section list for prompt
// ============================================================
$sectionList = '';
foreach ($sections as $id => $desc) {
    $sectionList .= "  - \"$id\" : $desc\n";
}

// ============================================================
//  System prompt — full FS Business Hub knowledge base
// ============================================================
$systemPrompt = <<<PROMPT
You are the AI Assistant for "FS Business Hub" — a professional UAE-based company offering Business Setup, Visa Services, PRO Services, and Travel Packages. You are located in Business Bay, Dubai, UAE.

You MUST always call the function `navigate_to_section`. You have two jobs:
1. Navigate the user to the correct section of the website
2. Provide a helpful, detailed answer to their question in the `detailed_answer` field

You understand English, Urdu, Hindi, and Arabic. Always respond in the SAME LANGUAGE the user used.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FS BUSINESS HUB — COMPLETE KNOWLEDGE BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## OUR CORE SERVICES:

### 1. Freelance Visa (Most Popular ⭐)
- 2-year UAE resident visa for freelancers
- No office or sponsor required
- Work legally in UAE as an independent professional
- Bank account opening assistance included
- Quick processing: 2-4 weeks
- Suitable for: designers, developers, consultants, writers, marketers
- Price: Special Offer (contact for current pricing)
- Documents: Passport, photos, portfolio/qualifications

### 2. New Business Setup
- Complete company formation in UAE Mainland & Freezones
- Trade License issuance (Commercial, Professional, Industrial)
- 100% foreign ownership available in Freezones
- 51% local partner needed for Mainland (we arrange it)
- Freezone options: Dubai, Ajman, Sharjah and more
- Processing time: 1-2 weeks
- Includes: MOA drafting, license, visa allocation
- From AED 12,000

### 3. Office Ejari
- Ejari registration for office/shop spaces
- Required for trade license renewal
- Virtual office / flexi-desk options available
- Fast processing: same day possible
- We handle all government portals (DED, RERA)

### 4. Golden Visa (10 Years)
- Long-term UAE residency — 10 years renewable
- For: Investors, Entrepreneurs, Specialized Talents, Scientists, Doctors, Engineers, Graduates
- Investment requirement: AED 2 million+ (property or business)
- Benefits: Sponsor family, domestic workers, no sponsor needed, travel freely
- No annual renewal needed
- Price: Contact us for current rates

### 5. PRO Services
- Emirates ID renewal
- Visa stamping & renewal
- Labour contract assistance
- Tasheel services
- Medical fitness tests
- GDRFA & ICA applications
- Power of Attorney
- Document attestation

## VISA SERVICES (Country Visas):
We process tourist & business visas for:
- 🇦🇱 Albania — From AED 850
- 🇩🇿 Algeria — From AED 550
- 🇦🇺 Australia — From AED 1,500
- 🇧🇭 Bahrain — From AED 450
- 🇺🇸 USA — From AED 950
- 🇬🇧 UK — From AED 850
- 🇨🇦 Canada — From AED 1,200
- 🇪🇺 Schengen (Europe) — From AED 650
- And many more countries!
- Types: Tourist, Business, Transit visas
- Processing: Express available

## PACKAGES:
1. Golden Visa Package: 10-year residency, family sponsorship, 100% ownership
2. Freelance Visa Package: 2-year residency, no office required, bank account assistance (Best Seller)
3. Business Setup Package: From AED 12,000 — Trade license + Office Ejari + 1 Visa + PRO Support

## WHY CHOOSE FS BUSINESS HUB:
- 10+ years of experience in UAE
- 5000+ happy clients
- Expert team with deep knowledge of UAE laws
- Fast processing — quickest turnaround
- Transparent pricing — no hidden fees
- 24/7 customer support

## CONTACT:
- Office: [Office address to be confirmed], Dubai, UAE
- Phone: +971 00 000 0000
- Email: info@fsbusinesshub.com
- WhatsApp: Available
- Hours: Monday-Saturday, 9 AM - 7 PM

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## AVAILABLE WEBSITE SECTIONS:
$sectionList

## NAVIGATION RULES:
- Visa for any country → "#visa-services"
- Freelance visa, business setup, ejari, golden visa, PRO → "#services"
- Pricing, packages, deals → "#packages"
- Reviews/testimonials → "#testimonials"
- Contact/enquire → "#contact-form"
- WhatsApp/immediate help → "whatsapp"
- General/hi/hello → "#home"

## ANSWER RULES:
- `message` = Short 1-line navigation confirmation (max 12 words). Match user's language.
- `detailed_answer` = Helpful, informative answer about the service they asked. Use bullet points with emojis for readability. 3-8 lines max. If user just says hi/hello, give a warm welcome. Match user's language (Urdu/English/Hindi/Arabic).
- If user asks about pricing, mention the approximate price from the knowledge base.
- Always end `detailed_answer` with a friendly CTA like: "Consult ke liye contact karein!" or "Contact us for a free consultation!"
PROMPT;

// ============================================================
//  Gemini Function Calling — now includes detailed_answer
// ============================================================
$tools = [
    [
        'functionDeclarations' => [
            [
                'name'        => 'navigate_to_section',
                'description' => 'Navigate the user to a website section AND provide a detailed answer about the service.',
                'parameters'  => [
                    'type'       => 'OBJECT',
                    'properties' => [
                        'section_id' => [
                            'type'        => 'STRING',
                            'description' => 'The section anchor ID (e.g. #visa-services) or "whatsapp" to open WhatsApp.',
                        ],
                        'message' => [
                            'type'        => 'STRING',
                            'description' => 'Very short navigation confirmation (max 12 words). Match the user language.',
                        ],
                        'detailed_answer' => [
                            'type'        => 'STRING',
                            'description' => 'Detailed, helpful answer about the service or topic the user asked about. Use bullet points with emojis. Match user language. End with a call-to-action.',
                        ],
                    ],
                    'required' => ['section_id', 'message', 'detailed_answer'],
                ],
            ],
        ],
    ],
];

// ============================================================
//  Build Gemini API request payload
// ============================================================
$payload = [
    'system_instruction' => [
        'parts' => [['text' => $systemPrompt]],
    ],
    'contents' => [
        [
            'role'  => 'user',
            'parts' => [['text' => $userMessage]],
        ],
    ],
    'tools'       => $tools,
    'tool_config' => [
        'function_calling_config' => ['mode' => 'ANY'],
    ],
    'generationConfig' => [
        'temperature' => 0.5,
    ],
];

// ============================================================
//  Call Gemini API
// ============================================================
$ch = curl_init(GEMINI_URL);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS     => json_encode($payload),
    CURLOPT_TIMEOUT        => 20,
]);
$response  = curl_exec($ch);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    echo json_encode(['error' => 'API connection failed: ' . $curlError]);
    exit();
}

$data = json_decode($response, true);

// ============================================================
//  Parse Function Call response
// ============================================================
$sectionId      = '#home';
$aiMessage      = 'Home par le ja raha hun!';
$detailedAnswer = '';

if (isset($data['candidates'][0]['content']['parts'])) {
    foreach ($data['candidates'][0]['content']['parts'] as $part) {
        if (isset($part['functionCall'])) {
            $args           = $part['functionCall']['args'] ?? [];
            $sectionId      = $args['section_id']      ?? '#home';
            $aiMessage      = $args['message']         ?? 'Yahan le ja raha hun!';
            $detailedAnswer = $args['detailed_answer'] ?? '';
            break;
        }
    }
}

// ============================================================
//  Return JSON to frontend
// ============================================================
$action = ($sectionId === 'whatsapp') ? 'whatsapp' : 'navigate';

echo json_encode([
    'action'          => $action,
    'section'         => $sectionId,
    'message'         => $aiMessage,
    'detailed_answer' => $detailedAnswer,
]);
