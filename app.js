const express = require('express')

const app = express()

const port = 3000

app.use(express.json())

const postRouter = require("./routers/posts")

app.use("/posts", postRouter);
app.use(express.static('public'))

app.get('/health', (req, res) => {
    res.json({ status: "Applicazione in funzione." })
})

app.listen(port, () => {
    console.log(`app lanciata sulla porta, ${port}`)
})