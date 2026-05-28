const express = require('express')
const router = express.Router()

const users = require('../data/users')

router.get('/', (req, res) => {
    res.json(users)
})

router.get('/:id', (req, res) => {

    const id = Number(req.params.id)

    const user = users.find(u => u.id === id)

    res.json(user)
})

module.exports = router