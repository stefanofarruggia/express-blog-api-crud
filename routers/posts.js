const express = require('express')

const router = express.Router()

const { index, show, create, update, destroy } = require("../controllers/postsController")

//index
router.get("/", index)

//show
router.get("/:id", show)

//create
router.post("/", create)

//update
router.put("/:id", update)

//update
router.patch("/:id", update)

//delete
router.delete("/:id", destroy)

module.exports = router;