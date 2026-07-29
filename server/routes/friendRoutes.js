const { acceptFriendRequests, deleteFriendRequests, friendRequests, getAllFriendRequests, getAllFriends, getAllSentFriendRequests } = require('../controllers/friendController')

const express = require('express')
const router = express.Router()

router.post('/addFriend', friendRequests)
router.post('/acceptFriendRequest', acceptFriendRequests)
router.post('/deleteFriendRequest', deleteFriendRequests)

router.get('/getFriends', getAllFriends)
router.get('/getFriendRequest', getAllFriendRequests)

router.get('/getSentRequests', getAllSentFriendRequests)


module.exports = router

