
const posts = require("../data/posts")


function index(req, res) {
    res.json(posts)
}

function show(req, res) {
    const post = posts.find(p => p.id === parseInt(req.params.id))
    res.json(post)
}

function create(req, res) {
    const newPost = {
        id: posts[posts.length - 1].id + 1,
        ...req.body
    }
    posts.push(newPost)
    console.log(posts)
    res.status(201)
    res.json(newPost)
}

function update(req, res) {
    const elemento = posts.find(post => {
        return post.id == parseInt(req.params.id)
    })
    if (elemento) {
        elemento.image = req.body.image;
        elemento.title = req.body.title;
        elemento.content = req.body.content;
        elemento.tags = req.body.tags;

        res.status(200)
        res.json(elemento)
    } else {
        res.status(404)
        res.json({
            success: false,
            message: "nessun elemento trovato"

        })
    }
}

function destroy(req, res) {
    const deletedPost = posts.findIndex(p => p.id === parseInt(req.params.id))
    posts.splice(index, 1)
    console.log(posts)
    res.sendStatus(204)
}

module.exports = { index, show, create, update, destroy }