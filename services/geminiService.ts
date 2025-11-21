import { GoogleGenAI } from "@google/genai";
import { ExcuseCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateExcuse = async (category: ExcuseCategory): Promise<string> => {
  try {
    const prompt = `
      Sen profesyonel bir bahane üreticisisin. Kullanıcı zor bir durumda ve acilen bir bahaneye ihtiyacı var.
      
      KATEGORİ: ${category}
      
      GÖREV:
      Bu kategoriye uygun, son derece inandırıcı ama aynı zamanda hafif "dramatik" ve "acil" bir bahane cümlesi yaz. 
      Sanki dünyanın sonu gelmiş gibi ciddi bir ton olsun ama bahane günlük hayattan olsun (örneğin su borusu, evcil hayvan, ani hastalık, komşu kavgası vb.).
      
      KURALLAR:
      1. Sadece Türkçe yaz.
      2. Kısa ve öz olsun (maksimum 2-3 cümle).
      3. Bahane dışında hiçbir giriş/gelişme metni yazma. Sadece bahaneyi tırnak işareti olmadan ver.
      4. Biraz şaşırtıcı detaylar ekle (örn: "Kedim hastalandı" yerine "Kedim yanlışlıkla balkondan yan komşunun terasına atladı, itfaiye bekliyoruz").
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.9, // High creativity
      }
    });

    return response.text?.trim() || "Şu an aklıma bir şey gelmiyor, sanırım dürüst olmalısın...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "İnternetim kesildi... Bekle, bu iyi bir bahane aslında!";
  }
};