import dotenv from 'dotenv';
import { DBMessage } from './db';

dotenv.config();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || 'google/gemini-2.5-flash';
const APP_URL = process.env.APP_URL || 'http://localhost:3000';

interface AIChatContext {
  childName: string;
  ageInMonths: number;
  overallStatus: string;
  screeningSummary?: string;
}

export async function askOpenRouter(
  messages: DBMessage[],
  context: AIChatContext
): Promise<{ text: string; redFlagDetected: boolean }> {
  // Check if API key is present. If not, use mock response.
  if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === 'YOUR_OPENROUTER_API_KEY') {
    console.warn('OPENROUTER_API_KEY is not set. Using local mock AI responder.');
    return generateMockResponse(messages, context);
  }

  const systemPrompt = `Anda adalah TumbuhKata AI Parenting Assistant, ahli pendampingan perkembangan bicara anak usia 0-7 tahun.
Anda berkomunikasi dengan orang tua anak bernama ${context.childName} yang berusia ${context.ageInMonths} bulan.
Status perkembangan ${context.childName} saat ini berdasarkan screening terakhir adalah: "${context.overallStatus}".

TUGAS & BATASAN ANDA:
1. Jawab pertanyaan orang tua secara hangat, empati, dan menggunakan bahasa Indonesia yang mudah dipahami (hindari jargon klinis berlebihan).
2. Berikan tips aktivitas stimulasi harian yang konkret, praktis, dan sesuai dengan usia anak (${context.ageInMonths} bulan).
3. PENTING (GUARDRAIL UTAMA): Anda BUKAN dokter medis atau terapis wicara berlisensi. JANGAN PERNAH memberikan diagnosis medis (misalnya: "Anak Anda autisme", "Anak Anda terkena ADHD", atau "Anak Anda pasti speech delay"). Gunakan kalimat seperti "Hal ini bisa dipantau...", "Ini adalah indikasi awal...", dll.
4. DETEKSI RED FLAG: Jika orang tua menceritakan gejala serius (misalnya: anak mengalami kemunduran bicara/regresi dari yang sebelumnya bisa bicara menjadi diam, tidak ada kontak mata sama sekali, tidak merespons suara, atau tidak bisa menunjuk benda pada usia 18 bulan+), Anda HARUS merekomendasikan rujukan ke dokter spesialis anak (Sp.A(K) Tumbuh Kembang) atau terapis wicara dengan tegas.
5. Bila Anda mendeteksi kondisi berbahaya/red flag, harap sertakan rekomendasi konsultasi profesional di akhir jawaban Anda.

Informasi tambahan tentang anak:
${context.screeningSummary || 'Belum ada data screening detail.'}`;

  // Format messages for OpenAI/OpenRouter format
  const formattedMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map(msg => ({
      role: msg.sender === 'assistant' ? 'assistant' : 'user',
      content: msg.content
    }))
  ];

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': APP_URL,
        'X-Title': 'TumbuhKata',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: formattedMessages,
        temperature: 0.7,
        max_tokens: 800
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const replyText = data.choices?.[0]?.message?.content || 'Maaf, saya tidak bisa memproses jawaban saat ini.';

    // Check if red flags were detected in user prompt or response text
    const redFlagKeywords = [
      'regresi', 'kemunduran', 'hilang kemampuan', 'tidak ada kontak mata', 
      'tidak menatap', 'tidak merespon', 'tidak dipanggil', 'tidak menunjuk',
      'cadel parah', 'rujuk', 'terapis wicara', 'dokter tumbuh kembang', 'sp.a'
    ];
    
    const lastUserMessage = messages[messages.length - 1]?.content.toLowerCase() || '';
    const containsRedFlag = redFlagKeywords.some(kw => 
      lastUserMessage.includes(kw) || replyText.toLowerCase().includes(kw)
    );

    return {
      text: replyText,
      redFlagDetected: containsRedFlag
    };
  } catch (error) {
    console.error('Error calling OpenRouter, falling back to mock:', error);
    return generateMockResponse(messages, context);
  }
}

// Fallback Mock AI Assistant logic when API key is missing or calls fail
function generateMockResponse(
  messages: DBMessage[],
  context: AIChatContext
): { text: string; redFlagDetected: boolean } {
  const lastUserMessage = messages[messages.length - 1]?.content.toLowerCase() || '';
  let reply = '';
  let redFlagDetected = false;

  // Simple rule-based chatbot for mock fallback
  const isAskingForTips = lastUserMessage.includes('tips') || lastUserMessage.includes('stimulasi') || lastUserMessage.includes('cara') || lastUserMessage.includes('bagaimana');
  const isAskingForScreening = lastUserMessage.includes('hasil') || lastUserMessage.includes('screening') || lastUserMessage.includes('status');
  const mentionsRedFlag = lastUserMessage.includes('regresi') || lastUserMessage.includes('mundur') || lastUserMessage.includes('kontak mata') || lastUserMessage.includes('menunjuk') || lastUserMessage.includes('diam saja') || lastUserMessage.includes('tidak bersuara');

  if (mentionsRedFlag) {
    redFlagDetected = true;
    reply = `Halo, saya memahami kekhawatiran Anda mengenai kondisi ${context.childName}. 

Berdasarkan apa yang Anda ceritakan, adanya gejala seperti kurangnya kontak mata, tidak menunjuk benda pada usia ${context.ageInMonths} bulan, atau hilangnya kemampuan bicara yang sebelumnya sudah dimiliki (regresi) merupakan indikator penting (*Red Flag*) yang memerlukan perhatian medis segera.

**Rekomendasi Penting:**
Kami sangat menyarankan Anda untuk segera menjadwalkan konsultasi dengan **Dokter Spesialis Anak Konsultan Tumbuh Kembang (Sp.A(K))** atau **Terapis Wicara**. Diagnosis dini oleh ahli bersertifikat akan sangat membantu menentukan langkah intervensi terbaik untuk ${context.childName}.

Sementara itu, Anda tetap dapat melakukan stimulasi sederhana di rumah dengan berbicara tatap muka sesering mungkin dan menghindari penggunaan gadget (*screen time*) sepenuhnya.`;
  } else if (isAskingForTips) {
    if (context.ageInMonths <= 12) {
      reply = `Untuk ${context.childName} yang berusia ${context.ageInMonths} bulan, berikut beberapa tips stimulasi bicara yang bisa Anda lakukan di rumah:
1. **Narasi Kegiatan**: Ceritakan apa yang sedang Anda lakukan bersama anak (misal: "Ibu sedang memakaikan baju ${context.childName}, bajunya warna kuning").
2. **Tiru Suaranya**: Jika ${context.childName} mengoceh seperti "ba-ba" atau "da-da", tirulah ocehannya dengan senyuman dan kontak mata.
3. **Bermain Cilukba**: Latihan ini sangat bagus untuk melatih interaksi sosial-pragmatik (*turn-taking*).

Coba lakukan minimal 5-10 menit sehari ya, Ayah/Ibu!`;
    } else if (context.ageInMonths <= 24) {
      reply = `Untuk ${context.childName} yang berusia ${context.ageInMonths} bulan, berikut beberapa tips stimulasi:
1. **Pilihan Dua Benda**: Berikan pilihan secara verbal sambil menunjukkan benda, misalnya: "Adek mau minum susu atau air putih?" Ini merangsang kosakata ekspresifnya.
2. **Membaca Buku Bersama**: Tunjuk gambar hewan atau mobil, lalu ajak anak menyebutkan suaranya ("Ini sapi, suaranya Mooo. Bagaimana suara sapi?").
3. **Kurangi Screen Time**: Batasi penggunaan HP/TV karena komunikasi searah dapat menghambat perkembangan bicara anak.

Lakukan stimulasi ini secara alami saat makan, mandi, atau bermain bersama!`;
    } else {
      reply = `Untuk ${context.childName} yang berusia ${context.ageInMonths} bulan, Anda dapat melatih kemampuan bicaranya dengan:
1. **Pertanyaan Terbuka**: Ajukan pertanyaan yang membutuhkan jawaban lebih panjang daripada sekadar "ya" atau "tidak" (misal: "Tadi Adek main apa saja di rumah nenek?").
2. **Bermain Peran (Pretend Play)**: Bermain pasar-pasaran atau dokter-dokteran. Ini melatih komunikasi sosial-pragmatik dan kosakata baru.
3. **Membaca Cerita & Bertanya**: Bacakan cerita lalu tanyakan perasaan karakter di dalamnya (misal: "Kenapa kelincinya sedih ya?").

Tetap semangat mendampingi tumbuh kembang ${context.childName}!`;
    }
  } else if (isAskingForScreening) {
    reply = `Hasil screening terakhir ${context.childName} adalah **${context.overallStatus}**. 
    
${context.overallStatus === 'Red Flag' 
  ? 'Kami menyarankan Anda untuk melakukan ekspor laporan hasil screening ini dan berkonsultasi dengan profesional (Dokter Anak Sp.A(K) atau Terapis Wicara) untuk pemeriksaan lebih mendalam.' 
  : context.overallStatus === 'Perlu Dipantau' 
  ? 'Kami menyarankan Anda untuk terus aktif melakukan program stimulasi harian kami dan melakukan screening ulang dalam waktu 4 minggu untuk memantau perkembangannya.'
  : 'Perkembangan bicara anak Anda saat ini sesuai dengan milestone usianya. Tetap lakukan stimulasi harian untuk menjaga dan mengembangkan kemampuannya.'}`;
  } else {
    reply = `Halo Ayah/Ibu! Saya adalah Asisten TumbuhKata. Saya siap membantu memberikan tips stimulasi bicara untuk ${context.childName} yang berusia ${context.ageInMonths} bulan.

Saat ini status perkembangan ${context.childName} adalah **${context.overallStatus}**.

Ada yang bisa saya bantu? Anda bisa menanyakan hal seperti:
- *"Bagaimana cara melatih anak agar mau menatap mata saat diajak bicara?"*
- *"Tips stimulasi bicara untuk anak usia ${context.ageInMonths} bulan"*
- *"Apa yang harus saya lakukan jika anak saya belum bisa mengucapkan kata pertama?"*`;
  }

  return {
    text: reply,
    redFlagDetected
  };
}
