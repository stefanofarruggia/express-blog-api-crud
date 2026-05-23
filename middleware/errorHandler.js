function errorHandler(err, req, res, next) {
    res.status(500).json({
        succes: false,
        message: err.message
    })
}
module.exports = errorHandler