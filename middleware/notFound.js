function notFound(req, res) {
    res.status(404).json({
        succes: false,
        message: "endpoint non trovato"
    })
}
module.exports = notFound