import express from 'express'
import cors from 'cors'
import { createClient } from '@supabase/supabase-js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// Supabase client
const supabaseUrl = 'https://YOUR-PROJECT-NAME.supabase.co'   // Өөрийн Supabase URL
const supabaseKey = 'sb_publishable_Ufc-dgLK-5a0745KO_ocKg_gGjwNZ-z'  // Таны publishable key
const supabase = createClient(supabaseUrl, supabaseKey)

// API Routes
app.get('/api/news', async (req, res) => {
    const { data, error } = await supabase.from('news').select('*')
    if (error) return res.status(500).json({ error: error.message })
    res.json(data)
})

app.get('/api/highlights', async (req, res) => {
    const { data, error } = await supabase.from('highlights').select('*')
    if (error) return res.status(500).json({ error: error.message })
    res.json(data)
})

// Frontend static folder
app.use(express.static('front'))

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})