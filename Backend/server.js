//IMPORTS
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit')
require('dotenv').config()

//settings
const app = express();//express app
app.use(cors({
  origin: 'https://visuallog.vercel.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());
app.set('trust proxy', 1);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    error: 'IP limit reached.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});


const PORT = 3000;//PORT FOR SERVER (3000 - default)
//groq API KEY (create it in a .env file)
const groqAPI = process.env.GROQ_API_KEY

//AI groq ANALYZE ENDPOINT
app.post('/api/analyzeAI', apiLimiter, async (req, res) => {
    const prompt = req.body.prompt;//prompt from user
    const language = req.body.lang || 'en';//app language
    
    //content language settings
    let contentLang = 'English Language';
    if (language === 'pl') {
        contentLang = 'Języku Polskim';
    }

    try {
        //fetching to groq
        const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${groqAPI}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'openai/gpt-oss-20b',
                messages: [
                    {
                        role: 'system',
                        content: `You are a logs analyze expert. Analyze the user's logs lines, extract key insights, explain the logs lines for user and format the response STRICTLY in ${contentLang}. / Jesteś ekspertem od analizy logów. Analizuj linie logów użytkownika, wypisz najwazniejsze rzeczy, wytłumacz te linie i sformatuj odpowiedź w DOKŁADNIE języku ${contentLang}.`
                    },
                    {
                        role: 'user',
                        content: `${contentLang === 'en' ? 'Explain these lines: ' : 'Wytłumacz te linie: '} ${prompt}`
                    }
                ],
                temperature: 0.3
            })
        });
        const data = await groqResponse.json();
        
        console.log(JSON.stringify(data, null, 2));

        if (data && data.choices && data.choices[0] && data.choices[0].message) {
            const AIAnswer = data.choices[0].message.content;
            res.json({ answer: AIAnswer });
        }
    }
    catch (err) {
        console.error(language === 'en' ? 'Groq answer error!: ' : 'Błąd odpowiedzi AI!: ' + err),
        res.status(500).json({ error: language === 'en' ? 'The AI answer error has occured.' : 'Wystąpił błąd odpowiedzi AI.'})
    }
})

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server works on a ${PORT} port.`)
})
