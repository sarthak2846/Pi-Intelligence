import "dotenv/config";

const getGeminiAPIResponse = async (message) => {
    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`;

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [
                {
                    role: "user",
                    parts: [{ text: String(message) }]
                }
            ]
        })
    };

   try {
        const response = await fetch(url, options);
        const data = await response.json();
        
       console.log(data);

        const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!aiResponse) {
            throw new Error("No response text generated from Gemini.");
        }
        
        return aiResponse; 
      
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error; 
    }
}

export default getGeminiAPIResponse;