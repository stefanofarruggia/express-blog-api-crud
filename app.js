const express = require('express')

const app = express()

const port = 3000

app.use(express.json())

const postRouter = require("./routers/posts")
const notFound = require("./middleware/notFound")
const errorHandler = require("./middleware/errorHandler")

app.use("/posts", postRouter);
app.use(express.static('public'))

app.get('/health', (req, res) => {
    res.json({ status: "Applicazione in funzione." })
})

app.use(notFound)
app.use(errorHandler)


app.listen(port, () => {
    console.log(`app lanciata sulla porta, ${port}`)
})